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
WALL_Q = "Want a spot on the Pal Wall?"
WALL_NAME_Q = "What name should we put on the Pal Wall?"
WALL_NOTE_Q = "A note for the Pal Wall"          # optional question; used if the form has it
SURPRISE_Q = "Is it a surprise?"
PHOTO_Q = "Pet photo"
INSTA_Q = "Can we share your pal's portrait on Instagram?"   # photo goes on the wall only if they said yes here
PHOTO_DIR = os.path.join("images", "palwall")
WALL_FILE = os.path.join("_data", "palwall.json")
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

def answer_text(r):
    a = r.get("answer")
    if a in (None, "", []):
        a = r.get("formattedAnswer")
    if isinstance(a, list):
        return ", ".join(str(x.get("name") if isinstance(x, dict) else x) for x in a)
    if isinstance(a, dict):
        return str(a.get("name") or a.get("text") or "")
    return "" if a is None else str(a)

def file_url(r):
    a = r.get("answer") or r.get("formattedAnswer")
    if isinstance(a, list) and a and isinstance(a[0], dict):
        return a[0].get("url") or ""
    return ""

def save_photo(url, key, sub_id):
    """Small round-cropped-ready square thumbnail, saved once per order. Returns the site path or ''."""
    out = os.path.join(PHOTO_DIR, re.sub(r"[^A-Za-z0-9_-]", "", sub_id) + ".jpg")
    if os.path.exists(out):
        return "/" + out.replace(os.sep, "/")
    if not url:
        return ""
    try:
        from PIL import Image, ImageOps
        try:
            import pillow_heif; pillow_heif.register_heif_opener()
        except Exception:
            pass
        import io
        req = urllib.request.Request(url, headers={"Authorization": "Bearer " + key, "User-Agent": "goodpals-raised-bot"})
        with urllib.request.urlopen(req, timeout=60) as r:
            img = Image.open(io.BytesIO(r.read()))
        img = ImageOps.exif_transpose(img).convert("RGB")
        img = ImageOps.fit(img, (240, 240), Image.LANCZOS, centering=(0.5, 0.4))
        os.makedirs(PHOTO_DIR, exist_ok=True)
        img.save(out, "JPEG", quality=82, optimize=True, progressive=True)
        return "/" + out.replace(os.sep, "/")
    except Exception as ex:
        print(f"  couldn't save photo for {sub_id}: {ex}")
        return ""

def read_orders(form_id, key, top_from, vip_from):
    """Returns (total contributions, number of orders, Pal Wall entries newest first)."""
    questions, subs = fetch_all(form_id, key)
    def label(q):
        t = q.get("title") or q.get("label") or ""
        return re.sub(r"<[^>]+>", "", t).replace("\u2019", "'").strip()
    ids = {label(q): q["id"] for q in questions if q.get("id")}
    qid = ids.get(AMOUNT_LABEL)
    print(f"  form {form_id}: {len(subs)} paid orders, {len(ids)} questions, " + ", ".join(f"{q}: {'found' if ids.get(q) else 'MISSING'}" for q in (AMOUNT_LABEL, WALL_Q, WALL_NAME_Q, SURPRISE_Q, PHOTO_Q, INSTA_Q)))
    if not qid:
        if not subs:
            return 0, 0, []          # no orders yet
        sys.exit(f"Couldn't find the question '{AMOUNT_LABEL}' on form {form_id}. Questions seen: {list(ids)[:30]}")
    total, n, wall = 0.0, 0, []
    for s in subs:
        if not s.get("isCompleted"):
            continue
        by = {r.get("questionId"): r for r in s.get("responses", [])}
        amt = to_number(answer_text(by[qid])) if qid in by else 0.0
        if qid in by:
            total += amt; n += 1
        want = answer_text(by.get(ids.get(WALL_Q), {})) if ids.get(WALL_Q) else ""
        name = answer_text(by.get(ids.get(WALL_NAME_Q), {})).strip() if ids.get(WALL_NAME_Q) else ""
        surprise = answer_text(by.get(ids.get(SURPRISE_Q), {})) if ids.get(SURPRISE_Q) else ""
        # only people who said yes and gave a name; surprise gifts stay off until the gift is opened
        if want.strip().lower().startswith("yes") and name and not surprise.strip():
            # keep the tier the buyer actually got when they ordered (Tally's "tier" calculated field),
            # so changing the tier amounts later never demotes earlier supporters on the wall
            tier = ""
            for r in s.get("responses", []):
                a = r.get("answer")
                if isinstance(a, dict) and isinstance(a.get("tier"), str):
                    tier = re.sub(r"\s*\(.*\)$", "", a["tier"]).strip()
            if tier not in ("Pal", "Top pal", "VIP"):
                tier = "VIP" if vip_from and amt >= vip_from else ("Top pal" if top_from and amt >= top_from else "Pal")
            e = {"name": name[:40], "tier": tier, "gift": "gift" in want.lower(), "date": (s.get("submittedAt") or "")[:10]}
            insta = answer_text(by.get(ids.get(INSTA_Q), {})) if ids.get(INSTA_Q) else ""
            if insta.strip().lower().startswith("yes") and ids.get(PHOTO_Q):
                photo = save_photo(file_url(by.get(ids.get(PHOTO_Q), {})), key, s.get("id") or "")
                if photo:
                    e["photo"] = photo
            note = answer_text(by.get(ids.get(WALL_NOTE_Q), {})).strip() if ids.get(WALL_NOTE_Q) else ""
            if note:
                e["note"] = note[:200]
            wall.append(e)
    wall.sort(key=lambda e: e["date"], reverse=True)
    return round(total), n, wall

def main():
    key = os.environ.get("TALLY_API_KEY", "").strip()
    if not key:
        print("TALLY_API_KEY isn't set yet, nothing to do."); return
    today = datetime.datetime.now(ZoneInfo("America/Vancouver"))
    stamp = today.strftime("%b ") + str(today.day)          # e.g. "Dec 8"
    changed = False
    try:
        walls = json.load(open(WALL_FILE, encoding="utf-8"))
    except Exception:
        walls = {}
    new_walls = dict(walls)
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
        slug_m = re.search(r"^slug:\s*(\S+)", text, re.M)
        slug = slug_m.group(1) if slug_m else fname[:-3]
        tf = re.search(r"^\s+top_pal_from:\s*([\d.]+)", text, re.M)
        vf = re.search(r"^\s+vip_from:\s*([\d.]+)", text, re.M)
        orders, n, wall = read_orders(form_id, key, float(tf.group(1)) if tf else 0, float(vf.group(1)) if vf else 0)
        new_walls[slug] = wall
        print(f"{fname}: {len(wall)} on the Pal Wall")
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
    if new_walls != walls:
        os.makedirs("_data", exist_ok=True)
        with open(WALL_FILE, "w", encoding="utf-8") as f:
            json.dump(new_walls, f, ensure_ascii=False, indent=1)
        changed = True
    print("changed" if changed else "no change")

if __name__ == "__main__":
    main()
