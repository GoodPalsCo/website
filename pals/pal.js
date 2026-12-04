/* =========================================================
   Good Pals & Co. — pal profile pages
   Builds a profile page from window.PAL, which the site fills
   in from each profile in Pages CMS (_pals/<name>.md).
   You never need to edit this file to add or change a person.
   Page order: intro + order card (side by side on desktop)
   → their work → the story (tabs).
   ========================================================= */
(function () {
  var P = window.PAL;
  var root = document.getElementById("pal");
  if (!P || !root) return;

  /* ---------- helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  // Text starting with ✏️ is a note to Ellen: highlighted so it's easy to spot before launch
  function txt(s) {
    s = String(s == null ? "" : s);
    if (s.trim().indexOf("✏️") === 0) return '<mark class="todo">' + esc(s) + "</mark>";
    return esc(s);
  }
  function paras(list) {
    if (!list) return "";
    if (typeof list === "string") list = list.split(/\n\s*\n/);
    return list.filter(function (p) { return String(p || "").trim(); })
      .map(function (p) { return "<p>" + txt(p) + "</p>"; }).join("");
  }
  function filled(s) { return s && String(s.text || "").trim(); }
  function money(n) { return "$" + Math.round(n); }
  function money2(n) { return "$" + (Math.round(n * 100) % 100 ? (Math.round(n * 100) / 100).toFixed(2) : Math.round(n)); }
  var FRAME =
    '<svg class="frame" viewBox="0 0 100 125" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M4 6 C30 3 70 5 96 4 C97 40 95 85 96 121 C70 123 30 120 5 122 C3 85 5 40 4 6 Z"/>' +
    '<path d="M7 3 C35 6 65 2 94 7 C93 45 98 80 93 118 C65 121 35 124 3 119 C6 80 2 45 7 3"/></svg>';
  // Ellen's crayon frames (images/pals/frame-*.png). Her rule:
  //   arch = featured pets (main photo) · rect = wonky rectangle, artist galleries · oval = loose oval, smaller pet photos
  // Each photo is clipped to the frame's opening (traced along the crayon line) and the frame drawn on top.
  var FRAMES = {"c1": {"src": "/images/pals/frame-cloud1.png", "w": 640, "h": 585, "path": "M588.4 287.5 L593.0 296.9 L593.3 306.3 L592.5 315.6 L591.4 324.9 L589.3 334.1 L586.0 343.0 L581.5 351.5 L575.5 359.3 L567.9 366.4 L560.7 373.3 L554.2 380.1 L548.3 386.9 L543.4 394.0 L539.6 401.6 L536.1 409.4 L532.6 417.2 L529.1 425.2 L525.3 433.0 L521.2 440.8 L516.2 447.9 L510.8 454.8 L504.5 460.9 L497.6 466.2 L490.1 470.9 L482.4 475.0 L474.2 478.5 L466.2 481.8 L458.4 485.3 L450.7 488.7 L443.1 492.1 L435.2 494.8 L427.1 496.9 L419.1 498.9 L411.2 500.8 L403.2 502.3 L395.5 504.3 L387.8 506.7 L380.3 509.3 L372.9 512.7 L365.3 516.0 L357.6 519.6 L349.8 523.2 L341.7 525.9 L333.4 527.4 L325.0 528.3 L316.6 528.4 L308.2 527.9 L299.9 526.8 L291.7 524.8 L283.7 521.7 L275.9 518.3 L268.3 514.7 L260.8 511.3 L253.3 508.1 L245.7 505.5 L237.9 503.0 L229.5 502.0 L220.4 502.0 L210.7 502.4 L200.4 503.3 L189.7 504.1 L179.8 502.7 L170.8 499.8 L162.3 495.7 L154.7 490.5 L147.7 484.4 L144.0 475.0 L141.6 464.6 L139.8 454.2 L138.5 444.0 L137.8 433.8 L133.9 426.3 L129.3 419.5 L124.7 412.7 L116.1 408.1 L105.9 404.0 L94.0 400.2 L82.2 395.6 L70.6 390.3 L63.6 382.7 L58.7 374.0 L55.8 364.7 L54.1 355.0 L54.1 345.1 L56.0 334.9 L60.0 324.7 L64.4 314.9 L68.4 305.4 L71.4 296.4 L73.0 287.5 L73.2 278.7 L72.0 269.8 L70.2 260.7 L67.3 251.3 L64.0 241.5 L61.1 231.4 L60.1 221.5 L60.5 211.6 L62.5 202.2 L65.6 193.1 L69.7 184.3 L74.5 176.0 L80.9 168.4 L88.4 161.7 L97.6 156.2 L107.7 151.7 L117.4 147.5 L126.0 142.9 L133.8 138.1 L140.4 132.6 L145.9 126.2 L151.1 119.5 L156.1 112.6 L161.2 105.6 L166.4 98.4 L171.8 91.4 L178.1 85.2 L184.9 79.7 L192.0 74.6 L199.5 70.1 L207.4 66.2 L215.5 63.0 L223.8 60.2 L232.5 58.7 L241.5 58.0 L250.3 57.7 L259.3 58.3 L268.2 59.9 L276.8 60.8 L285.1 61.4 L293.3 61.9 L301.3 61.7 L309.2 61.1 L317.1 60.4 L325.0 59.1 L333.0 57.0 L341.3 54.7 L349.8 51.8 L358.5 49.0 L367.3 47.6 L376.0 47.5 L384.7 48.2 L393.1 50.1 L401.3 52.6 L409.3 55.8 L417.0 59.8 L424.2 64.8 L430.7 70.7 L436.9 77.0 L442.3 84.3 L447.1 92.1 L451.6 99.8 L456.0 107.3 L460.1 114.6 L464.7 121.0 L469.8 126.7 L475.0 132.1 L480.4 137.5 L490.1 138.8 L501.0 139.8 L512.7 140.8 L525.2 142.1 L537.9 143.9 L545.5 149.7 L551.7 156.6 L557.0 164.1 L561.4 172.2 L565.3 180.5 L568.3 189.2 L570.1 198.3 L569.6 208.0 L568.8 217.6 L567.6 227.0 L566.6 236.1 L566.3 245.0 L567.6 253.4 L572.6 261.5 L578.2 269.8 L583.4 278.5 Z", "box": [54.1, 47.5, 593.3, 528.4]}, "c2": {"src": "/images/pals/frame-cloud2.png", "w": 640, "h": 585, "path": "M562.3 291.0 L574.1 300.1 L584.2 309.9 L591.8 320.2 L596.7 330.8 L595.2 340.7 L592.3 350.3 L587.9 359.4 L581.9 368.0 L575.6 376.2 L569.1 384.0 L562.9 391.8 L556.1 399.0 L550.4 406.6 L544.1 413.6 L536.4 419.7 L528.7 425.5 L521.6 431.4 L513.3 436.2 L505.3 440.9 L498.3 446.0 L491.3 451.1 L484.7 456.3 L479.7 463.1 L474.9 470.2 L469.8 477.3 L464.5 484.2 L458.8 491.0 L452.2 496.6 L445.2 501.8 L438.1 506.8 L430.8 511.6 L423.3 516.1 L415.6 520.3 L407.5 523.7 L399.5 527.2 L391.5 531.0 L383.5 535.0 L375.2 538.6 L366.9 542.0 L358.2 544.7 L349.4 546.5 L340.5 547.6 L331.5 548.4 L322.5 548.6 L313.5 548.0 L304.6 546.4 L295.8 544.0 L287.3 540.4 L279.0 536.8 L270.7 533.5 L262.6 530.5 L254.5 527.8 L246.3 525.4 L238.3 522.5 L230.4 519.3 L222.6 515.9 L215.0 512.3 L207.4 508.5 L200.0 504.5 L192.8 500.1 L185.8 495.4 L179.0 490.5 L172.3 485.3 L165.7 480.1 L159.1 475.0 L152.5 469.8 L145.1 465.4 L136.7 461.7 L126.7 459.2 L116.8 456.1 L107.0 452.3 L98.5 447.2 L91.3 440.9 L86.2 433.0 L81.6 424.9 L78.8 415.8 L76.4 406.6 L74.3 397.5 L72.6 388.3 L71.1 379.2 L68.1 370.7 L64.3 362.4 L59.9 354.2 L54.7 346.0 L49.8 337.5 L45.1 328.7 L42.0 319.5 L40.2 310.1 L39.7 300.6 L39.5 291.0 L40.5 281.5 L42.6 272.1 L46.2 262.9 L51.5 254.2 L58.4 246.0 L66.6 238.5 L74.2 231.3 L80.9 224.3 L86.4 217.2 L90.8 209.9 L93.8 202.2 L96.1 194.2 L97.6 185.7 L98.8 176.8 L99.8 167.6 L100.8 158.1 L102.8 148.9 L105.9 140.2 L109.9 131.9 L114.6 124.1 L120.0 116.8 L125.9 109.8 L132.2 103.3 L138.9 97.0 L146.0 91.4 L153.7 86.4 L162.0 82.4 L170.8 79.4 L180.2 77.6 L189.5 76.2 L198.5 74.7 L207.1 72.8 L215.3 70.5 L223.2 67.5 L231.1 64.5 L238.7 60.8 L246.3 56.6 L253.9 52.1 L261.7 47.4 L269.7 42.4 L278.0 38.7 L286.7 36.0 L295.5 34.2 L304.5 33.2 L313.5 33.0 L322.5 33.4 L331.4 34.6 L340.2 36.8 L348.8 40.1 L357.0 44.4 L364.8 49.6 L372.1 55.8 L378.9 63.0 L385.4 69.6 L391.9 75.6 L398.3 81.1 L405.0 85.5 L412.1 88.8 L419.2 92.2 L427.0 94.4 L435.3 96.1 L444.1 97.3 L453.6 98.1 L463.5 99.0 L472.4 101.6 L480.6 105.4 L488.1 110.2 L494.8 115.9 L500.8 122.4 L506.2 129.3 L511.1 136.6 L514.9 144.6 L518.1 153.0 L520.9 161.4 L523.8 169.6 L526.3 177.9 L528.7 186.1 L530.2 194.5 L531.2 203.0 L530.9 211.9 L530.7 220.4 L531.3 228.5 L532.6 236.4 L533.8 244.2 L535.7 251.8 L537.3 259.5 L539.7 267.2 L543.9 274.9 L550.2 282.7 Z", "box": [39.5, 33.0, 596.7, 548.6]}, "c3": {"src": "/images/pals/frame-cloud3.png", "w": 640, "h": 640, "path": "M607.4 315.0 L608.6 325.1 L608.3 335.2 L607.4 345.2 L605.2 355.1 L601.7 364.7 L596.4 373.8 L590.9 382.5 L583.8 390.6 L577.0 398.5 L570.9 406.3 L565.1 414.0 L558.8 421.3 L553.3 428.8 L548.0 436.2 L542.4 443.4 L537.3 450.8 L527.3 454.8 L517.4 458.4 L507.5 461.5 L497.7 464.1 L488.0 466.2 L482.6 472.0 L479.8 480.4 L476.6 488.9 L473.0 497.3 L469.0 505.7 L464.6 514.0 L457.6 518.9 L449.8 522.8 L442.0 526.3 L434.1 529.6 L426.1 532.5 L418.0 535.2 L410.3 538.5 L402.7 542.2 L395.3 546.7 L387.8 551.5 L380.2 556.4 L372.4 561.7 L364.3 566.1 L355.8 569.5 L347.0 572.0 L338.1 573.8 L329.1 574.6 L320.0 575.0 L310.9 574.8 L301.9 574.2 L292.9 572.8 L284.1 570.7 L275.4 567.7 L267.1 563.6 L259.0 559.5 L251.0 555.5 L243.1 551.6 L235.2 548.0 L227.1 544.9 L219.1 541.6 L210.2 540.1 L201.3 538.2 L192.4 536.0 L183.4 533.6 L174.4 530.9 L166.7 526.0 L159.1 521.0 L151.6 515.7 L144.4 510.0 L137.4 504.0 L130.8 497.7 L124.1 491.4 L117.0 485.3 L110.1 479.0 L103.3 472.4 L96.3 465.9 L89.7 458.9 L83.2 451.7 L76.3 444.6 L69.6 437.1 L63.7 429.1 L58.3 420.7 L52.6 412.3 L47.8 403.4 L43.3 394.3 L39.2 385.0 L35.4 375.5 L33.4 365.5 L32.4 355.4 L33.2 345.1 L35.7 334.9 L40.8 324.8 L46.2 315.0 L51.4 305.6 L55.4 296.5 L58.4 287.5 L59.6 278.4 L59.8 269.1 L59.0 259.5 L57.8 249.6 L56.6 239.5 L55.8 229.2 L56.5 219.1 L58.9 209.5 L62.4 200.3 L66.5 191.4 L77.4 186.0 L88.3 181.2 L99.3 177.1 L110.6 173.7 L121.8 171.0 L127.4 164.5 L133.2 158.3 L139.1 152.1 L145.1 146.1 L151.2 140.2 L157.4 134.4 L163.7 128.7 L170.1 123.2 L176.8 117.9 L183.7 112.9 L190.7 108.1 L198.0 103.7 L206.6 101.7 L215.1 100.0 L223.7 98.7 L232.2 97.7 L240.7 97.0 L248.3 94.4 L255.9 91.4 L263.3 87.8 L270.8 83.6 L278.4 78.8 L286.1 74.0 L294.2 69.4 L302.6 66.0 L311.2 63.8 L320.0 62.6 L328.8 62.2 L337.6 62.6 L346.4 63.6 L355.1 65.3 L363.6 67.8 L371.7 71.6 L379.5 76.5 L387.0 81.4 L394.3 86.2 L401.7 90.6 L409.2 94.3 L416.8 97.6 L425.0 99.6 L433.8 101.0 L442.6 102.7 L451.4 104.7 L460.2 107.1 L468.1 111.1 L475.6 115.8 L483.1 120.6 L490.5 125.6 L497.7 131.0 L504.7 136.6 L511.1 142.9 L517.2 149.5 L524.1 155.5 L530.8 161.8 L537.4 168.4 L543.5 175.3 L549.5 182.5 L554.0 190.6 L557.6 199.1 L560.1 208.1 L562.2 217.2 L563.9 226.2 L565.4 235.3 L567.0 244.2 L569.4 252.8 L572.9 261.2 L578.2 269.5 L584.6 277.8 L591.9 286.4 L599.1 295.5 L604.4 305.1 Z", "box": [32.4, 62.2, 608.6, 575.0]}, "c4": {"src": "/images/pals/frame-cloud4.png", "w": 640, "h": 585, "path": "M536.4 292.5 L537.5 299.8 L538.5 307.3 L539.2 314.8 L540.1 322.5 L541.5 330.3 L542.8 338.4 L543.6 346.5 L544.1 354.7 L543.8 363.0 L542.2 370.8 L540.8 378.9 L539.9 387.3 L539.5 396.1 L539.3 405.4 L538.7 414.7 L536.3 423.3 L532.9 431.4 L528.4 438.9 L523.2 445.8 L516.1 451.1 L507.4 455.0 L497.9 457.6 L488.4 459.7 L479.0 461.3 L471.1 464.2 L464.3 468.2 L458.0 472.7 L451.5 477.0 L445.0 481.3 L438.6 485.8 L432.3 490.6 L426.0 495.4 L419.7 500.8 L413.3 506.1 L406.6 511.1 L399.6 516.0 L392.7 521.5 L385.4 526.5 L377.8 531.4 L369.9 535.6 L361.6 538.7 L353.1 540.7 L344.4 541.9 L335.7 542.3 L327.0 541.9 L318.3 540.3 L309.9 537.3 L301.6 534.0 L293.6 530.4 L285.6 527.1 L277.7 524.3 L269.7 522.5 L261.5 521.1 L252.8 520.8 L243.9 520.8 L234.6 521.1 L225.2 521.1 L216.1 519.9 L207.6 517.1 L199.5 513.3 L191.9 508.8 L184.6 503.6 L177.6 498.2 L170.7 492.5 L164.1 486.6 L157.7 480.5 L151.5 474.2 L146.6 466.7 L142.4 458.7 L138.6 450.6 L133.1 444.0 L127.7 437.3 L120.6 431.7 L113.3 426.0 L107.4 419.3 L103.8 411.2 L101.6 402.4 L100.4 393.4 L98.4 384.9 L95.3 376.8 L92.1 368.8 L88.0 361.0 L83.3 353.3 L79.9 345.0 L76.5 336.7 L72.7 328.2 L68.2 319.7 L64.8 310.8 L61.8 301.8 L59.4 292.5 L58.4 283.1 L58.7 273.7 L59.5 264.4 L61.2 255.1 L64.1 246.1 L68.2 237.5 L74.1 229.5 L84.4 222.9 L94.2 216.9 L103.4 211.1 L111.7 205.5 L118.7 199.8 L122.1 192.6 L125.5 185.4 L129.0 178.2 L132.5 170.9 L135.7 163.4 L138.2 155.3 L139.5 146.0 L140.9 136.3 L143.0 126.8 L146.0 117.7 L150.3 109.5 L156.4 103.0 L163.1 97.2 L170.0 91.6 L177.5 86.7 L185.4 82.6 L194.0 79.6 L203.0 77.7 L212.5 77.2 L222.3 77.9 L231.7 78.4 L240.5 78.3 L248.9 77.9 L256.9 76.6 L264.4 74.3 L271.9 71.5 L279.3 67.9 L286.7 63.8 L294.2 59.2 L302.0 54.4 L310.1 50.7 L318.5 48.2 L327.0 46.9 L335.6 46.6 L344.2 47.1 L352.7 48.0 L361.1 50.1 L369.2 53.4 L376.8 58.1 L384.2 63.1 L391.3 68.1 L398.4 72.6 L405.7 76.4 L413.2 79.2 L420.5 82.4 L428.3 84.9 L436.1 87.3 L443.9 90.0 L451.6 93.0 L459.3 96.3 L466.3 100.8 L472.9 105.7 L479.2 111.1 L484.9 117.1 L489.8 123.9 L493.9 131.3 L497.0 139.4 L500.0 147.4 L503.0 155.0 L506.4 162.1 L510.2 168.9 L514.4 175.4 L519.6 181.3 L525.7 186.9 L532.5 192.3 L539.1 198.1 L545.6 204.2 L550.6 211.1 L554.3 218.6 L556.7 226.6 L557.7 235.0 L554.9 244.1 L550.9 253.0 L546.2 261.7 L541.2 270.0 L537.1 277.8 L536.3 285.2 Z", "box": [58.4, 46.6, 557.7, 542.3]}, "c5": {"src": "/images/pals/frame-cloud5.png", "w": 640, "h": 585, "path": "M579.5 288.0 L578.5 297.0 L576.3 306.0 L572.3 314.6 L566.3 322.7 L558.6 330.2 L551.5 337.3 L545.2 344.3 L540.0 351.2 L536.3 358.5 L533.7 366.0 L531.8 373.8 L530.2 381.8 L528.2 389.8 L525.9 397.8 L523.4 405.7 L519.8 413.2 L516.3 420.8 L512.5 428.2 L508.5 435.6 L504.1 442.9 L499.3 449.9 L493.6 456.1 L486.6 461.1 L479.6 465.8 L472.4 470.2 L465.0 474.3 L457.4 477.8 L450.5 482.2 L443.4 486.3 L436.2 490.1 L428.9 493.7 L421.6 497.4 L414.3 500.9 L406.8 504.0 L399.2 506.9 L391.5 509.6 L383.7 512.0 L375.7 513.3 L367.4 513.2 L359.0 511.9 L350.6 509.4 L342.5 506.6 L334.6 504.3 L327.0 502.9 L319.5 502.0 L312.0 501.9 L304.6 501.5 L297.0 501.6 L289.4 502.3 L281.3 504.7 L272.7 508.1 L263.9 511.2 L254.9 513.1 L246.1 514.0 L237.3 513.7 L228.7 512.7 L219.7 512.2 L210.4 511.6 L201.1 510.7 L192.3 508.3 L185.4 502.6 L180.7 493.8 L175.1 486.7 L168.8 480.9 L162.3 475.4 L154.2 471.6 L144.4 469.3 L136.5 464.7 L130.0 458.6 L124.2 451.9 L118.6 445.0 L113.2 437.9 L108.1 430.6 L103.2 423.1 L98.1 415.8 L93.3 408.3 L88.7 400.6 L84.4 392.7 L80.3 384.6 L77.1 376.2 L72.2 368.3 L66.5 360.5 L61.0 352.4 L55.8 344.1 L50.8 335.4 L48.2 326.1 L47.0 316.6 L46.4 307.1 L47.1 297.5 L49.5 288.0 L54.1 278.7 L60.7 269.9 L67.5 261.5 L73.5 253.4 L78.4 245.5 L81.8 237.5 L83.7 229.2 L84.0 220.5 L83.3 211.2 L82.9 201.9 L82.9 192.4 L83.3 182.8 L85.8 174.0 L89.9 165.9 L94.3 158.0 L99.9 150.8 L113.1 148.8 L126.3 147.6 L139.4 147.3 L152.2 147.6 L164.0 148.0 L169.2 142.8 L174.2 137.5 L178.3 131.2 L182.5 124.7 L186.6 117.9 L191.1 111.3 L196.0 104.9 L202.1 100.1 L208.6 95.9 L215.6 92.5 L222.8 89.7 L230.1 87.2 L237.7 85.5 L245.6 84.8 L253.7 85.4 L261.9 87.1 L269.9 89.1 L277.6 90.8 L284.9 91.8 L291.9 91.9 L298.8 91.1 L305.7 90.5 L312.5 88.7 L319.5 85.6 L326.7 81.5 L334.3 76.7 L342.2 71.6 L350.4 68.2 L358.5 66.6 L366.6 66.5 L374.4 67.7 L382.1 69.8 L389.5 72.5 L396.5 76.4 L403.1 81.1 L409.5 85.9 L415.6 91.0 L421.7 95.9 L428.0 100.1 L434.5 104.0 L441.7 106.8 L450.5 107.8 L460.5 107.5 L471.7 106.6 L483.2 106.2 L493.7 107.6 L502.5 111.3 L509.7 116.7 L515.6 123.4 L521.1 130.5 L525.2 138.6 L527.1 148.0 L527.1 158.3 L526.7 168.4 L525.9 178.2 L526.0 187.3 L527.8 195.3 L530.9 202.6 L535.3 209.5 L540.7 216.1 L547.1 222.7 L554.1 229.5 L561.5 236.6 L567.9 244.2 L572.6 252.4 L575.9 261.1 L578.1 269.9 L579.3 278.9 Z", "box": [46.4, 66.5, 579.5, 514.0]}, "c6": {"src": "/images/pals/frame-cloud6.png", "w": 640, "h": 585, "path": "M619.5 292.5 L618.3 302.9 L615.2 313.2 L609.1 322.9 L600.9 332.1 L591.9 340.5 L583.6 348.6 L576.6 356.6 L571.9 364.9 L568.7 373.5 L565.1 381.9 L560.9 390.0 L556.5 398.0 L551.7 405.8 L546.8 413.3 L540.7 420.2 L534.7 427.0 L528.6 433.5 L522.2 439.8 L515.7 445.8 L510.2 452.6 L504.5 459.1 L499.8 466.6 L496.1 475.4 L492.0 484.1 L487.5 492.7 L482.7 501.3 L476.4 508.5 L468.8 513.9 L460.4 517.9 L451.0 520.3 L441.0 521.0 L430.5 520.1 L419.7 517.6 L409.3 514.8 L399.8 513.1 L390.9 512.4 L382.6 512.6 L374.7 513.7 L366.9 515.3 L359.0 516.6 L351.1 517.7 L343.2 518.5 L335.3 518.9 L327.4 519.4 L319.5 519.1 L311.6 518.6 L303.7 517.7 L295.9 516.7 L288.2 515.3 L280.4 514.1 L272.6 513.2 L264.6 512.8 L256.1 513.6 L246.9 516.0 L236.7 519.9 L225.8 524.3 L214.6 528.2 L203.6 530.1 L193.3 529.8 L183.9 527.4 L175.4 523.2 L167.4 518.0 L162.2 509.0 L157.6 499.7 L153.4 490.4 L149.7 481.1 L146.4 471.8 L140.4 465.5 L134.5 459.1 L128.6 452.7 L122.8 446.2 L116.6 439.9 L109.6 434.1 L101.2 428.9 L93.1 423.2 L85.3 417.0 L78.4 410.1 L72.8 402.3 L69.2 393.6 L67.1 384.4 L66.1 374.8 L65.5 365.3 L65.3 355.9 L65.4 346.5 L64.4 337.5 L63.0 328.5 L59.1 319.9 L52.8 311.2 L45.9 302.1 L39.3 292.5 L33.1 282.5 L30.0 272.3 L30.1 262.1 L31.3 252.0 L33.9 242.1 L38.0 232.7 L44.1 223.8 L51.7 215.7 L59.5 208.0 L66.5 200.4 L73.1 192.9 L78.5 185.2 L83.5 177.4 L88.9 169.9 L94.7 162.7 L100.9 155.9 L107.3 149.3 L113.8 143.1 L120.9 137.4 L128.9 132.6 L136.5 127.8 L144.0 123.0 L152.1 119.1 L159.8 115.2 L166.9 110.6 L173.5 105.6 L180.2 100.8 L186.4 95.2 L192.8 89.8 L199.1 84.0 L205.6 78.3 L212.4 72.8 L219.4 67.6 L226.6 62.6 L234.3 58.5 L242.6 55.7 L251.1 53.9 L259.9 53.4 L268.9 54.6 L278.0 57.1 L286.8 60.2 L295.4 62.8 L303.6 65.1 L311.6 66.2 L319.5 66.7 L327.4 67.2 L335.2 68.0 L343.1 68.3 L350.9 68.9 L359.0 68.6 L367.4 67.1 L376.3 64.7 L385.7 61.6 L395.8 57.6 L405.9 55.1 L415.7 54.4 L425.1 55.3 L433.9 57.9 L442.0 62.1 L450.0 66.5 L457.8 71.2 L465.4 76.1 L472.9 81.3 L479.8 87.3 L486.0 94.1 L491.5 101.5 L496.6 109.1 L501.5 116.8 L506.5 124.1 L511.8 131.2 L517.3 138.0 L522.6 145.0 L527.6 152.1 L532.4 159.5 L536.9 167.0 L541.6 174.4 L547.4 181.3 L553.0 188.5 L558.9 195.8 L564.8 203.2 L571.0 210.8 L577.5 218.5 L585.6 226.2 L594.2 234.1 L602.9 242.5 L610.2 251.6 L615.3 261.4 L618.2 271.6 L619.3 282.0 Z", "box": [30.0, 53.4, 619.5, 530.1]}};
  var CLOUDS = ["c1", "c2", "c3", "c4", "c5", "c6"];
  var frameN = 0;
  function framed(kind, src, alt, cls) {
    var f = FRAMES[kind];
    if (!src || !f) return "";
    var id = "fr" + (++frameN), b = f.box;
    return '<figure class="pet-photo f-cloud f-' + kind + " " + (cls || "") + '"><svg class="pp-frame" viewBox="0 0 ' + f.w + " " + f.h + '" role="img" aria-label="' + esc(alt || "") + '">' +
      '<clipPath id="' + id + '"><path d="' + f.path + '"/></clipPath>' +
      '<path d="' + f.path + '" fill="#fff"/>' +
      '<image href="' + esc(src) + '" x="' + b[0] + '" y="' + b[1] + '" width="' + (b[2] - b[0]) + '" height="' + (b[3] - b[1]) +
      '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>' +
      '<image href="' + f.src + '" x="0" y="0" width="' + f.w + '" height="' + f.h + '"/>' +
      "</svg></figure>";
  }
  var SPARKS = '<svg class="sparks" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 16 L13 3"/><path d="M17 23 L30 11"/><path d="M21 34 L36 31"/></svg>';
  function photo(src, alt, cls) {
    if (!src) return "";
    return '<figure class="slide-photo ' + (cls || "") + '"><img src="' + esc(src) + '" alt="' + esc(alt || "") + '" loading="lazy">' + FRAME + "</figure>";
  }

  /* ---------- data ---------- */
  var pet = P.pet || "";
  var S = P.slider || {};
  var start = +S.start || 0;
  var max = Math.max(+S.max || start * 2, start + 1);
  var step = +S.step || 5;
  var miles = (S.milestones || []).filter(function (m) { return m && +m.amount > start; })
    .map(function (m) { return { at: +m.amount, covers: m.covers }; })
    .sort(function (a, b) { return a.at - b.at; });
  var levels = [{ at: start, covers: S.start_covers }].concat(miles);
  var tiers = [
    { name: "Pal", from: start },
    { name: "Top pal", from: +S.top_pal_from || 0 },
    { name: "VIP", from: +S.vip_from || 0, full: "Very Important Pal" }
  ].filter(function (t) { return t.from > 0; });
  // Good Pals fee: a % added on top of the slider amount (covers payments, card fees, marketing, the page).
  // Site-wide default comes from _config.yml (pal_platform_fee); a profile can override it (Nala's pilot = 0).
  var feePct = (S.platform_fee === 0 || +S.platform_fee > 0) ? +S.platform_fee : (+P.defaultFee || 0);
  // Delivery: mailing cost (on top) and/or free local pickup
  var mailCost = +S.fee || 0;
  var canMail = mailCost > 0;
  var canPickup = !!S.pickup;
  var pickupArea = String(S.pickup_area || "").trim();
  var steps = (P.steps || []).filter(function (s) { return String(s || "").trim(); });
  var gallery = (P.gallery || []).map(function (g) {
    if (typeof g === "string") g = { image: g };
    return g && g.image ? { src: g.image, caption: g.caption || "" } : null;
  }).filter(Boolean);

  var html = "";

  /* ---------- top bar ---------- */
  html += '<a href="/" class="logo-link"><img class="logo" src="/logo.png" alt="Good Pals &amp; Co."></a>';

  html += '<div class="pal-top">';

  /* ---------- intro (no card, keeps it light) ---------- */
  html += '<section class="pal-intro">';
  html += framed("c2", P.photo, P.photoAlt || pet || P.name, "main");
  html += '<div class="intro-text">';
  if (P.note) html += '<p class="note">' + esc(P.note) + "</p>";
  var big = pet || P.name;
  html += '<h1><span class="nowrap"><span class="swash">' + esc(big) + "</span>" + SPARKS + "</span>" +
    (pet ? ' <span class="amp-human">&amp; ' + esc(P.name) + "</span>" : "") + "</h1>";
  if (P.offer) html += '<p class="offer">' + txt(P.offer) + (P.where ? ' <span class="where">' + esc(P.where) + "</span>" : "") + "</p>";
  html += "</div>";
  // the intro paragraph and links now open the story card (one content box instead of two)
  var leadHtml = String(P.intro || "").trim() ? '<div class="story-lead">' + paras(P.intro) + "</div>" : "";
  var ig = String(P.instagram || "").replace(/^@/, "").trim();
  var web = String(P.website || "").trim();
  var linksHtml = "";
  if (ig || web) {
    linksHtml += '<p class="intro-links">';
    if (ig) linksHtml += '<a href="https://www.instagram.com/' + esc(ig) + '/" target="_blank" rel="noopener">@' + esc(ig) + "</a>";
    if (web) linksHtml += '<a href="' + esc(/^https?:\/\//.test(web) ? web : "https://" + web) + '" target="_blank" rel="noopener">Website</a>';
    linksHtml += "</p>";
  }
  html += "</section>";

  /* ---------- order card ---------- */
  if (start) {
    // money-raised box (progress.raised + progress.bills in the CMS): a green sticker on top of the order card.
    // Hidden until "raised" has a number above 0.
    var PR = P.progress || {};
    var raised = parseFloat(PR.raised), bills = parseFloat(PR.bills);
    html += '<div class="order-col">';
    if (raised > 0) {
      var fmtMoney = function (n) { return "$" + Math.round(n).toLocaleString("en-CA"); };
      html += '<div class="raised-box"><p class="raised-amt"><b>' + fmtMoney(raised) + "</b> raised for " + esc(pet || P.name) + " so far</p>" +
        (bills > 0 ? '<p class="raised-of">of ' + fmtMoney(bills) + " in vet bills" + (String(PR.updated || "").trim() ? " \u00b7 updated " + esc(PR.updated) : "") + "</p>" : "") +
        "</div>";
    }
    html += '<section class="card order" id="order">';
    html += "<h2>" + esc(S.title || (pet ? "Order for " + pet : "Order")) + "</h2>";
    // what the buyer gets, as a small line under the heading (the slider already shows the starting price)
    if (String(S.you_get || "").trim()) html += '<p class="starts">' + txt(S.you_get) + "</p>";
    html += '<div class="amount-row"><span class="amount" id="amt">' + money(start) + '</span><span class="tier" id="tier"></span></div>';
    html += '<input type="range" id="slider" min="' + start + '" max="' + max + '" step="' + step + '" value="' + start + '" aria-label="Your amount in dollars">';
    html += '<div class="ends" aria-hidden="true"><span>' + money(start) + "</span><span>" + money(max) + "</span></div>";
    html += '<div class="covers" id="covers" aria-live="polite"></div>';
    if (canMail && canPickup) {
      html += '<fieldset class="delivery"><legend>How do you want it?</legend>' +
        '<label><input type="radio" name="delivery" value="mail" checked><span>Mail it <em>+' + money2(mailCost) + "</em></span></label>" +
        '<label><input type="radio" name="delivery" value="pickup"><span>Pick it up <em>free' + (pickupArea ? " · " + esc(pickupArea) : "") + "</em></span></label>" +
        "</fieldset>";
    }
    // optional gift switch (slider.gift: true). Adds &gift=yes to the order link and shows a short note.
    if (S.gift) {
      html += '<label class="gift"><input type="checkbox" id="giftBox"><span>\uD83C\uDF81 It\u2019s a gift</span></label>';
      html += '<p class="gift-note" id="giftNote" hidden>' + txt(S.gift_note || "We\u2019ll email you a printable gift note to give on the day.") + "</p>";
    }
    html += '<div class="breakdown" id="total" aria-live="polite"></div>';
    if (S.order_link) html += '<a class="order-btn" id="orderBtn" href="#">' + esc(S.button || "Order now") + "</a>";
    else html += '<span class="order-btn soon" aria-disabled="true">Orders open soon</span><p class="soon-note"><a href="/">Get updates</a> to hear the moment they open.</p>';
    if (steps.length) {
      html += '<ol class="steps">' + steps.map(function (s) { return "<li>" + txt(s) + "</li>"; }).join("") + "</ol>";
    }
    html += "</section>";
    html += "</div>"; // .order-col
  }
  /* ---------- the story, in tabs ---------- */
  var about = P.about || {}, ps = P.petStory || {}, cause = P.cause || {}, why = P.why || {};
  var tabs = [];
  if (filled(ps)) {
    var pp = (ps.photos || []).slice(0, 3).map(function (s, k) { return framed(["c3", "c4", "c5"][k % 3], s, pet ? "Photo of " + pet : "", "small"); }).join("");
    tabs.push({ id: "pet", label: ps.title || (pet ? "Meet " + pet : "Their pet"), body: paras(ps.text) + (pp ? '<div class="pet-row">' + pp + "</div>" : "") });
  }
  if (filled(about)) tabs.push({ id: "about", label: about.title || "About " + P.name, body: paras(about.text) });
  if (filled(cause)) tabs.push({ id: "cause", label: cause.title || "What it's for", body: paras(cause.text) });
  if (filled(why)) tabs.push({ id: "why", label: why.title || "Why I do this",
    body: '<blockquote>' + paras(why.text) + "</blockquote>" + (why.signoff ? '<p class="signoff"><span>' + esc(why.signoff) + "</span></p>" : "") });
  if (tabs.length || leadHtml || linksHtml) {
    html += '<section class="card story">' + leadHtml + (tabs.length ? '<div class="tabs" role="tablist">' : "");
    tabs.forEach(function (t, i) {
      html += '<button type="button" role="tab" id="tab-' + t.id + '" aria-controls="panel-' + t.id + '" aria-selected="' + (i === 0) + '"' + (i ? ' tabindex="-1"' : "") + ">" + esc(t.label) + "</button>";
    });
    if (tabs.length) html += "</div>";
    tabs.forEach(function (t, i) {
      html += '<div class="panel" role="tabpanel" id="panel-' + t.id + '" aria-labelledby="tab-' + t.id + '"' + (i ? " hidden" : "") + ">" + t.body + "</div>";
    });
    html += linksHtml + "</section>";
  }

  html += "</div>"; // .pal-top

  /* ---------- their work (hidden when empty) ---------- */
  if (gallery.length) {
    html += '<section class="pal-work"><h2>' + esc(P.galleryTitle || "Past work") + "</h2>";
    html += '<div class="work-strip" tabindex="0" aria-label="Past work, scroll sideways">';
    gallery.forEach(function (g, i) {
      html += '<button type="button" class="w-item" data-i="' + i + '" aria-label="View larger: ' + esc(g.caption || "work by " + P.name) + '">' +
        framed(CLOUDS[i % 6], g.src, g.caption ? g.caption + ", by " + P.name : "Work by " + P.name) +
        (g.caption ? '<span class="w-cap">' + esc(g.caption) + "</span>" : "") + "</button>";
    });
    html += "</div></section>";
  }

  html += '<p class="page-links"><a href="/pals/">Meet the pals</a> · <a href="/about.html">About us</a> · <a href="/faq.html">FAQ</a> · <a href="https://www.instagram.com/goodpals.ca/" target="_blank" rel="noopener">@goodpals.ca</a></p>';
  html += '<p class="small-print">Good Pals isn\'t a registered charity, so we can\'t issue tax receipts.</p>';

  root.innerHTML = html;

  /* ---------- slider ---------- */
  var slider = document.getElementById("slider");
  if (slider) {
    var amtEl = document.getElementById("amt"), tierEl = document.getElementById("tier");
    var coversEl = document.getElementById("covers"), totalEl = document.getElementById("total");
    var btn = document.getElementById("orderBtn");
    var update = function () {
      var v = +slider.value;
      slider.style.setProperty("--pct", ((v - start) / (max - start) * 100) + "%");
      amtEl.textContent = money(v);
      slider.setAttribute("aria-valuetext", money(v));

      var t = null;
      tiers.forEach(function (x) { if (v >= x.from) t = x; });
      tierEl.innerHTML = t ? esc(t.name) + (t.full ? "<small>" + esc(t.full) + "</small>" : "") : "";
      tierEl.className = "tier" + (t ? " t" + tiers.indexOf(t) : "");

      // What the WHOLE amount covers for the pet (what the buyer gets sits under the heading).
      var reached = levels.filter(function (l) { return v >= l.at && String(l.covers || "").trim(); });
      var next = null;
      for (var i = 0; i < levels.length; i++) if (levels[i].at > v) { next = levels[i]; break; }
      var lower = function (x) { x = String(x); return x.trim().indexOf("\u270F\uFE0F") === 0 ? x : x.charAt(0).toLowerCase() + x.slice(1); };
      var who = pet ? " to " + pet : "";
      var c = "";
      if (reached.length) {
        var cur = reached[reached.length - 1];
        c += '<p class="c-now"><span class="chk">\u2713</span><span>Your ' + money(v) + esc(who) + " covers " + txt(lower(cur.covers)) + "</span></p>";
      }
      if (next && String(next.covers || "").trim()) c += '<p class="c-next"><b>At ' + money(next.at) + "</b>, it would cover " + txt(lower(next.covers)) + "</p>";
      if (String(S.covers_note || "").trim()) c += '<p class="c-plus">' + txt(S.covers_note) + "</p>";
      coversEl.innerHTML = c;

      var giftBox = document.getElementById("giftBox"), isGift = !!(giftBox && giftBox.checked);
      var giftNote = document.getElementById("giftNote");
      if (giftNote) giftNote.hidden = !isGift;
      var picked = document.querySelector('input[name="delivery"]:checked');
      var delivery = canMail && canPickup ? (picked ? picked.value : "mail") : (canMail ? "mail" : (canPickup ? "pickup" : "none"));
      var gpFee = Math.round(v * feePct) / 100;
      var ship = delivery === "mail" ? mailCost : 0;
      var total = v + gpFee + ship;
      var rows = '<div class="b-row main"><span>' + (S.goes_to ? txt(S.goes_to) : "Your amount") + "</span><span>" + money2(v) + "</span></div>";
      if (feePct > 0) rows += '<div class="b-row"><span>Good Pals fee (' + feePct + '%) <em>payments, card fees &amp; this page</em></span><span>' + money2(gpFee) + "</span></div>";
      if (delivery === "mail") rows += '<div class="b-row"><span>Mailing' + (S.fee_note ? " <em>" + esc(S.fee_note) + "</em>" : "") + "</span><span>" + money2(ship) + "</span></div>";
      if (delivery === "pickup") rows += '<div class="b-row"><span>Pickup' + (pickupArea ? " <em>" + esc(pickupArea) + "</em>" : "") + "</span><span>free</span></div>";
      if (total !== v || canMail || canPickup) rows += '<div class="b-row sum"><span>Total</span><span>' + money2(total) + "</span></div>";
      totalEl.innerHTML = rows;

      if (btn) btn.href = S.order_link + (S.order_link.indexOf("?") > -1 ? "&" : "?") + "amount=" + v + "&delivery=" + delivery +
        "&total=" + total.toFixed(2) + "&pal=" + encodeURIComponent(P.slug || P.name) + (isGift ? "&gift=yes" : "");
    };
    slider.addEventListener("input", update);
    [].forEach.call(document.querySelectorAll('input[name="delivery"]'), function (r) { r.addEventListener("change", update); });
    if (document.getElementById("giftBox")) document.getElementById("giftBox").addEventListener("change", update);
    update();
  }

  /* ---------- tabs ---------- */
  var tabBtns = [].slice.call(document.querySelectorAll('.tabs [role="tab"]'));
  function pick(b, focus) {
    tabBtns.forEach(function (x) {
      var on = x === b;
      x.setAttribute("aria-selected", on);
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) b.focus();
  }
  tabBtns.forEach(function (b, i) {
    b.addEventListener("click", function () { pick(b); });
    b.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") pick(tabBtns[(i + 1) % tabBtns.length], true);
      if (e.key === "ArrowLeft") pick(tabBtns[(i - 1 + tabBtns.length) % tabBtns.length], true);
    });
  });

  /* ---------- gallery lightbox ---------- */
  if (gallery.length) {
    var box = document.createElement("dialog");
    box.className = "lightbox";
    box.innerHTML = '<button type="button" class="lb-close" aria-label="Close">×</button>' +
      '<button type="button" class="lb-nav prev" aria-label="Previous">‹</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="lb-nav next" aria-label="Next">›</button>';
    document.body.appendChild(box);
    var img = box.querySelector("img"), cap = box.querySelector("figcaption"), idx = 0;
    var show = function (i) {
      idx = (i + gallery.length) % gallery.length;
      img.src = gallery[idx].src;
      img.alt = gallery[idx].caption || "Work by " + P.name;
      cap.textContent = gallery[idx].caption || "";
    };
    [].forEach.call(document.querySelectorAll(".w-item"), function (b) {
      b.addEventListener("click", function () { show(+b.getAttribute("data-i")); box.showModal(); });
    });
    box.querySelector(".lb-close").onclick = function () { box.close(); };
    box.querySelector(".prev").onclick = function () { show(idx - 1); };
    box.querySelector(".next").onclick = function () { show(idx + 1); };
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
    box.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    if (gallery.length < 2) [].forEach.call(box.querySelectorAll(".lb-nav"), function (n) { n.hidden = true; });
  }
})();
