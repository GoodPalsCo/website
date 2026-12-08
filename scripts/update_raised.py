#!/usr/bin/env python3
"""
Updates "raised so far" on each pal's page from their Tally order form.

raised = progress.offline (money raised outside the shop, set in Pages CMS)
       + every completed (paid) Tally order's "How much would you like to give?" amount

Runs every hour from .github/workflows/update-raised.yml. Needs the TALLY_API_KEY secret.
Only touches the `raised:` and `updated:` lines inside `progress:` of the pal's file,
so everything else Ellen sets in Pages CMS stays exactly as it is.
"""
import json, os, re, sys, urllib.request, urllib.parse, datetime
from zoneinfo import ZoneInfo

# pal file (in _pals/) -> Tally order form id. Add a line here when a new pal gets their own order form.
FORMS = {
    "ellen.md": "db9xqy",   # Nala · order.goodpals.ca/nala
}
AMOUNT_LABEL = "How much would you like to give?"
API = "https://api.tally.so/forms/{}/submissions"

def fetch_all(form_id, key):
    page, out, questions = 1, [], []
    while True:
        q = urllib.parse.urlencode({"filter": "completed", "page": page, "limit": 500})
        req = urllib.request.Request(API.format(form_id) + "?" + q, headers={"Authorization": "Bearer " + key, "User-Agent": "goodpals-raised-bot"})
        with urllib.request.urlopen(req, timeout=30) as r:
            data = json.load(r)
        questions = questions or data.get("questions", [])
        out += data.get("submissions", [])
        if not data.get("hasMore"):
            return questions, out
        page += 1

def to_number(v):
    if isinstance(v, (int, float)):
        return float(v)
    if isinstance(v, str):
        m = re.search(r"-?\d+(?:\.\d+)?", v.replace(",", ""))
        return float(m.group()) if m else 0.0
    if isinstance(v, list) and v:
        return to_number(v[0])
    return 0.0

def sum_orders(form_id, key, slug):
    questions, subs = fetch_all(form_id, key)
    qid = next((q["id"] for q in questions if (q.get("label") or "").strip() == AMOUNT_LABEL), None)
    if not qid:
        sys.exit(f"Couldn't find the question '{AMOUNT_LABEL}' on form {form_id}")
    total, n = 0.0, 0
    for s in subs:
        if not s.get("isCompleted"):
            continue
        for r in s.get("responses", []):
            if r.get("questionId") == qid:
                ans = r.get("answer")
                total += to_number(ans if ans not in (None, "") else r.get("formattedAnswer"))
                n += 1
    return round(total), n

def main():
    key = os.environ.get("TALLY_API_KEY", "").strip()
    if not key:
        print("TALLY_API_KEY isn't set yet, nothing to do."); return
    today = datetime.datetime.now(ZoneInfo("America/Vancouver"))
    stamp = today.strftime("%b ") + str(today.day)          # e.g. "Dec 8"
    changed = False
    for fname, form_id in FORMS.items():
        path = os.path.join("_pals", fname)
        text = open(path, encoding="utf-8").read()
        m = re.search(r"^progress:\n((?:[ \t]+.*\n)+)", text, re.M)
        if not m:
            print(f"{fname}: no progress block, skipped"); continue
        block = m.group(1)
        off = re.search(r"^\s+offline:\s*([\d.]+)", block, re.M)
        offline = float(off.group(1)) if off else 0.0
        cur = re.search(r"^(\s+)raised:\s*([\d.]*)", block, re.M)
        orders, n = sum_orders(form_id, key, fname)
        new_raised = int(round(offline + orders))
        old_raised = int(float(cur.group(2))) if cur and cur.group(2) else None
        print(f"{fname}: offline {offline:g} + {n} orders {orders} = {new_raised} (was {old_raised})")
        if new_raised == old_raised:
            continue
        ind = cur.group(1) if cur else "  "
        nb = block
        if cur:
            nb = re.sub(r"^(\s+)raised:.*$", rf"\g<1>raised: {new_raised}", nb, count=1, flags=re.M)
        else:
            nb = f"{ind}raised: {new_raised}\n" + nb
        if re.search(r"^\s+updated:", nb, re.M):
            nb = re.sub(r"^(\s+)updated:.*$", rf"\g<1>updated: {stamp}", nb, count=1, flags=re.M)
        else:
            nb += f"{ind}updated: {stamp}\n"
        text = text[:m.start(1)] + nb + text[m.end(1):]
        open(path, "w", encoding="utf-8").write(text)
        changed = True
    print("changed" if changed else "no change")

if __name__ == "__main__":
    main()
