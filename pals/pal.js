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
  var FRAMES = {"d1": {"src": "/images/pals/frame-doodle1.png", "w": 480, "h": 606, "path": "M390.2 315.9 L390.1 321.9 L390.8 327.9 L391.2 334.0 L391.5 340.2 L390.5 346.2 L391.3 352.5 L390.9 358.8 L391.3 365.3 L391.3 371.9 L391.2 378.5 L391.6 385.6 L391.8 392.8 L391.8 400.1 L392.2 408.0 L392.4 415.9 L393.9 425.1 L394.1 433.9 L393.9 442.9 L394.1 452.6 L393.8 462.5 L395.3 474.5 L396.1 486.8 L394.9 497.9 L393.8 509.9 L391.5 521.2 L387.3 531.1 L382.0 540.0 L375.2 547.2 L367.6 553.4 L359.2 558.4 L349.7 561.4 L340.2 564.0 L330.6 566.3 L321.1 568.1 L310.9 567.8 L301.1 568.0 L291.4 567.8 L282.1 568.2 L272.6 567.3 L263.5 567.1 L254.5 567.5 L245.4 565.6 L236.7 566.3 L227.9 565.8 L219.2 564.9 L210.5 564.8 L201.8 565.3 L193.1 564.6 L183.8 567.5 L174.9 567.1 L165.5 568.3 L156.3 568.2 L147.0 567.8 L137.6 567.0 L128.6 565.0 L118.4 565.4 L110.2 560.8 L109.6 540.6 L104.6 531.4 L98.7 524.7 L96.2 512.7 L86.1 513.3 L76.9 511.7 L70.8 505.9 L64.9 499.8 L53.2 500.2 L46.9 494.3 L45.1 484.0 L43.8 473.9 L42.2 464.4 L41.1 455.1 L41.2 445.3 L40.9 436.2 L41.9 426.7 L41.7 418.4 L41.7 410.3 L42.1 402.3 L42.9 394.4 L44.0 386.7 L44.4 379.6 L45.1 372.5 L45.2 365.8 L45.5 359.2 L47.0 352.5 L47.8 346.2 L48.9 339.9 L50.1 333.7 L49.6 327.8 L51.3 321.8 L51.2 315.9 L52.3 310.1 L51.6 304.2 L53.1 298.5 L52.8 292.6 L53.7 286.8 L53.9 280.8 L54.2 274.8 L53.9 268.5 L53.7 262.2 L53.8 255.7 L54.2 249.3 L53.8 242.3 L53.8 235.3 L54.1 228.1 L52.9 219.9 L53.0 212.1 L51.7 203.0 L51.7 194.3 L50.6 184.2 L50.7 174.5 L49.8 163.4 L48.7 151.3 L47.6 138.3 L48.6 126.4 L50.1 114.5 L53.0 103.2 L57.0 92.7 L62.6 83.8 L69.2 75.9 L76.7 69.1 L85.4 64.3 L94.3 59.8 L103.3 55.6 L113.9 55.4 L123.8 53.8 L134.2 54.4 L143.9 53.5 L154.1 54.9 L164.1 56.7 L173.7 57.9 L183.3 60.5 L192.5 62.3 L201.5 63.6 L210.4 65.1 L219.2 64.9 L227.9 65.1 L236.8 64.6 L245.5 65.3 L254.5 64.4 L264.0 61.9 L273.9 58.7 L284.0 55.9 L293.9 55.4 L304.5 53.4 L315.3 51.9 L314.3 80.4 L314.4 102.2 L318.3 112.8 L322.5 121.7 L326.7 129.7 L331.5 136.2 L337.7 140.2 L347.3 139.6 L356.5 140.2 L388.9 113.7 L395.2 120.5 L396.3 132.5 L396.1 145.1 L396.8 156.0 L396.9 166.8 L394.9 178.6 L394.7 188.4 L393.3 198.5 L392.2 207.8 L392.4 215.9 L391.4 224.4 L390.9 232.2 L390.0 239.9 L389.8 247.0 L389.3 254.0 L389.4 260.6 L389.3 267.2 L389.0 273.6 L389.4 279.8 L389.6 285.9 L389.5 292.0 L390.2 298.0 L389.8 304.0 L390.1 310.0 Z", "box": [40.9, 51.9, 396.9, 568.3]}, "d2": {"src": "/images/pals/frame-doodle2.png", "w": 480, "h": 632, "path": "M420.2 310.3 L420.1 316.8 L419.8 323.3 L420.2 329.9 L420.4 336.5 L420.4 343.2 L420.1 349.8 L419.6 356.6 L418.8 363.3 L418.7 370.3 L419.4 377.7 L418.8 384.9 L418.8 392.5 L419.4 400.6 L419.7 408.9 L420.4 417.8 L420.8 426.9 L420.8 436.2 L421.1 446.1 L421.0 456.3 L421.2 467.2 L422.3 479.6 L422.0 491.6 L421.1 503.8 L414.2 510.2 L407.2 516.4 L398.6 520.7 L391.2 526.4 L383.0 530.9 L375.7 536.8 L368.2 542.4 L360.1 547.0 L352.2 552.1 L344.5 557.9 L336.5 563.5 L327.6 566.9 L317.7 567.1 L307.8 567.0 L298.4 567.5 L288.7 566.6 L279.7 568.4 L270.4 567.8 L261.3 567.9 L252.2 567.7 L243.2 568.2 L234.2 568.3 L225.2 568.2 L216.2 568.7 L207.1 568.9 L197.8 569.8 L188.4 570.3 L179.1 569.6 L169.2 571.4 L159.5 570.8 L149.3 571.9 L139.2 571.6 L128.6 571.8 L120.8 565.2 L126.8 530.5 L126.3 513.4 L117.7 512.1 L108.1 512.2 L98.4 511.8 L84.9 515.8 L76.6 512.1 L66.5 510.3 L54.2 510.2 L44.6 506.7 L40.0 497.9 L39.5 485.7 L39.7 473.6 L41.2 461.2 L40.9 450.8 L41.1 440.6 L40.9 431.2 L41.1 421.8 L40.9 413.2 L41.0 404.6 L42.4 395.8 L42.3 387.9 L41.6 380.5 L42.1 372.8 L42.0 365.5 L41.2 358.5 L41.5 351.3 L42.2 344.2 L42.1 337.3 L42.3 330.5 L41.7 323.8 L42.4 317.0 L43.2 310.3 L43.4 303.7 L42.7 296.9 L43.3 290.3 L43.1 283.5 L43.2 276.7 L42.5 269.6 L43.1 262.7 L43.0 255.5 L43.1 248.2 L42.5 240.6 L43.2 233.2 L43.3 225.3 L41.9 216.5 L41.8 208.0 L42.0 199.3 L40.9 189.5 L41.1 180.1 L40.9 169.9 L42.0 160.1 L42.0 149.0 L42.5 137.7 L42.9 125.6 L42.5 111.8 L42.9 97.8 L44.6 84.4 L52.0 77.1 L60.8 71.7 L72.6 70.8 L83.2 68.6 L94.7 68.7 L105.1 67.5 L114.6 65.0 L124.8 64.6 L138.0 72.1 L154.9 92.3 L163.2 91.6 L171.4 91.2 L179.3 90.1 L186.8 87.3 L194.6 85.8 L202.5 84.6 L210.3 82.6 L218.3 81.9 L226.2 80.5 L234.2 78.3 L242.4 76.5 L250.8 73.9 L259.2 72.7 L267.9 70.7 L276.8 69.1 L287.1 61.9 L296.9 59.0 L306.2 59.5 L315.8 59.3 L325.9 58.5 L335.8 59.1 L345.7 60.0 L355.7 61.4 L366.2 62.2 L377.2 62.7 L387.4 65.3 L398.6 66.6 L408.8 70.1 L418.9 73.9 L426.4 81.3 L426.3 97.1 L427.4 110.4 L427.0 124.2 L427.5 136.4 L425.8 149.6 L425.7 160.7 L425.2 171.6 L424.1 182.3 L424.2 191.6 L423.0 201.3 L423.2 209.9 L422.1 218.7 L420.6 227.4 L420.6 235.0 L421.2 242.3 L420.6 249.8 L420.7 256.9 L420.5 263.9 L421.1 270.6 L421.4 277.3 L421.4 284.0 L421.2 290.7 L420.8 297.3 L421.1 303.8 Z", "box": [39.5, 58.5, 427.5, 571.9]}, "d3": {"src": "/images/pals/frame-doodle3.png", "w": 480, "h": 612, "path": "M414.0 312.9 L412.9 318.9 L412.6 324.9 L413.1 331.0 L413.3 337.1 L413.4 343.3 L415.1 349.9 L417.6 356.9 L422.7 365.0 L428.4 373.8 L433.7 383.0 L436.7 392.0 L439.3 401.2 L438.8 409.4 L437.0 417.1 L434.1 424.4 L430.1 431.1 L425.1 437.1 L419.8 442.8 L416.8 450.2 L414.9 458.8 L414.9 469.5 L415.1 481.0 L432.1 510.7 L438.4 532.1 L435.1 544.3 L429.4 554.0 L421.5 561.3 L412.7 567.4 L401.6 569.9 L389.0 569.3 L372.9 561.0 L358.1 552.9 L347.2 551.3 L337.3 551.2 L327.6 550.7 L319.5 554.5 L311.3 558.0 L303.7 564.2 L295.5 569.2 L286.7 571.9 L277.6 573.4 L268.4 573.5 L259.0 570.3 L249.8 564.8 L241.0 560.9 L232.5 555.8 L224.2 553.3 L215.9 551.6 L207.5 551.6 L198.8 552.2 L190.1 552.6 L180.1 557.4 L169.4 562.8 L157.6 569.7 L146.3 573.2 L153.7 528.9 L151.5 513.9 L148.5 502.6 L148.1 487.7 L140.0 487.8 L131.3 488.5 L123.0 487.8 L97.6 510.3 L82.8 515.4 L68.1 519.0 L61.0 512.8 L57.6 502.8 L53.3 494.2 L51.5 483.5 L55.6 468.5 L66.9 449.0 L71.1 436.3 L71.1 427.5 L70.6 419.4 L71.3 410.9 L68.9 404.5 L64.0 399.3 L60.1 393.4 L54.7 388.2 L50.3 382.3 L48.0 375.6 L46.9 368.6 L48.9 360.8 L51.3 353.2 L55.9 345.6 L62.8 338.0 L67.0 331.2 L69.4 324.9 L71.1 318.8 L71.0 312.9 L71.1 307.0 L71.4 301.1 L71.0 295.0 L69.7 288.8 L65.7 282.0 L61.0 274.7 L53.8 266.2 L47.8 257.5 L45.1 249.3 L43.7 241.1 L45.4 233.9 L47.4 226.7 L51.4 220.4 L54.7 213.9 L59.2 207.9 L62.9 201.6 L66.1 194.9 L68.7 187.7 L70.8 179.9 L71.0 170.2 L70.8 159.7 L66.9 144.8 L52.1 117.3 L47.0 97.4 L50.1 85.4 L55.1 74.9 L60.6 64.5 L68.8 57.6 L77.3 50.9 L88.5 48.8 L100.2 48.0 L113.9 52.3 L131.2 66.3 L143.6 71.8 L153.8 73.3 L163.2 73.2 L172.1 72.6 L180.8 71.3 L188.6 66.4 L196.4 59.8 L204.4 52.5 L213.2 48.4 L222.3 45.6 L231.7 47.1 L241.0 49.9 L250.0 55.1 L258.5 62.5 L266.7 68.3 L274.8 72.3 L283.6 71.6 L292.2 72.3 L301.0 72.3 L310.8 69.7 L322.0 63.7 L336.8 49.8 L348.5 46.8 L332.1 108.3 L339.7 110.7 L345.7 116.0 L350.0 124.1 L350.2 138.2 L358.5 138.8 L367.4 139.0 L388.2 124.6 L397.2 126.8 L408.3 127.1 L420.9 126.6 L432.4 128.1 L437.2 136.3 L418.0 164.4 L412.8 178.7 L413.3 187.7 L413.5 196.6 L414.0 204.8 L416.8 211.4 L420.3 217.6 L424.4 223.5 L430.1 228.7 L433.0 235.4 L436.5 241.8 L437.9 248.9 L439.0 256.1 L439.0 263.6 L436.7 271.3 L433.1 279.1 L430.2 286.3 L423.0 293.8 L419.6 300.4 L416.9 306.8 Z", "box": [43.7, 45.6, 439.3, 573.5]}, "d4": {"src": "/images/pals/frame-doodle4.png", "w": 480, "h": 592, "path": "M425.4 297.6 L425.3 304.1 L425.9 310.6 L426.3 317.2 L424.6 323.6 L424.5 330.2 L425.2 337.1 L424.7 343.8 L424.9 350.8 L424.8 357.9 L426.4 365.7 L425.7 372.9 L425.7 380.6 L426.3 388.8 L427.4 397.6 L427.3 406.1 L426.8 414.7 L426.7 424.0 L427.1 434.0 L427.7 444.7 L430.9 458.3 L428.9 468.2 L419.2 471.3 L411.0 475.3 L387.3 461.8 L377.6 462.3 L373.0 468.6 L368.1 474.8 L361.3 478.3 L352.3 478.2 L344.4 479.5 L344.1 494.5 L338.4 500.7 L334.1 510.5 L335.3 535.0 L327.6 540.0 L318.2 540.1 L308.8 539.8 L299.9 540.2 L290.9 540.2 L282.1 539.9 L273.3 539.2 L264.8 539.3 L256.3 539.0 L247.8 539.4 L239.4 538.6 L230.9 539.4 L222.4 540.0 L213.9 540.3 L205.3 540.2 L196.7 539.9 L187.8 540.2 L178.9 540.2 L169.9 539.8 L160.6 540.1 L151.1 540.0 L141.6 539.6 L131.6 539.7 L121.0 540.3 L111.2 538.6 L100.4 538.4 L89.9 536.7 L79.4 534.7 L69.5 531.4 L62.7 523.8 L56.8 515.2 L54.7 502.7 L53.9 489.7 L53.8 476.8 L53.6 464.9 L53.2 453.8 L52.6 443.5 L53.3 432.8 L52.0 424.0 L52.8 414.2 L53.2 405.1 L53.1 396.7 L53.3 388.3 L53.0 380.6 L53.9 372.5 L54.3 365.0 L53.9 357.9 L53.9 350.8 L54.1 343.8 L53.5 337.1 L54.2 330.2 L54.2 323.6 L54.4 317.0 L53.8 310.6 L54.5 304.1 L54.4 297.6 L54.5 291.1 L53.8 284.6 L54.4 278.2 L54.2 271.6 L54.2 265.0 L53.5 258.1 L54.1 251.4 L53.9 244.4 L53.9 237.3 L54.3 230.2 L53.9 222.7 L53.9 215.0 L53.3 206.9 L53.1 198.5 L54.0 190.6 L53.7 181.5 L54.5 172.9 L59.8 167.1 L69.2 164.6 L76.2 160.7 L81.1 155.1 L86.2 149.6 L90.7 143.7 L95.5 137.8 L99.2 130.6 L105.2 125.8 L114.8 126.1 L119.7 120.2 L123.9 112.7 L127.9 104.5 L133.3 98.1 L133.7 81.0 L130.0 51.9 L140.5 52.8 L150.5 53.3 L160.0 53.2 L169.6 54.4 L178.7 54.1 L187.6 54.0 L196.5 54.3 L205.1 54.0 L213.8 53.9 L222.4 54.2 L230.9 53.7 L239.4 53.6 L247.9 53.7 L256.4 54.2 L265.0 53.9 L273.8 53.0 L282.4 53.4 L291.4 53.1 L300.3 53.1 L309.4 53.4 L318.8 53.2 L328.3 53.3 L338.6 51.9 L349.2 50.9 L359.5 51.3 L369.9 52.1 L381.4 51.6 L392.5 52.5 L403.2 54.7 L411.6 60.6 L417.9 69.1 L421.9 80.0 L422.1 94.7 L422.1 108.4 L422.1 121.2 L422.9 132.3 L423.2 143.3 L423.0 154.1 L423.0 164.2 L424.3 172.9 L424.3 182.1 L423.8 191.1 L423.9 199.5 L423.6 207.7 L424.8 215.0 L424.8 222.7 L425.4 229.9 L424.8 237.3 L390.3 254.3 L389.8 260.1 L390.0 265.6 L390.1 271.0 L389.9 276.4 L389.6 281.8 L390.0 287.1 L419.3 291.3 Z", "box": [52.0, 50.9, 430.9, 540.3]}, "d5": {"src": "/images/pals/frame-doodle5.png", "w": 480, "h": 598, "path": "M440.9 297.3 L441.8 304.4 L444.4 311.6 L443.8 318.8 L444.9 326.1 L443.7 333.3 L443.3 340.6 L440.7 347.4 L437.9 354.1 L433.9 360.4 L430.6 366.8 L428.1 373.4 L428.1 381.1 L427.7 389.0 L428.8 397.8 L441.7 413.8 L446.8 426.6 L448.8 438.3 L447.8 448.4 L444.8 457.4 L439.8 465.1 L438.3 476.0 L438.4 489.1 L439.9 504.5 L437.9 517.3 L432.7 527.1 L425.2 534.5 L418.0 542.5 L408.2 546.9 L398.3 550.9 L387.4 552.8 L376.5 554.3 L365.3 554.4 L353.8 553.1 L342.5 551.4 L330.5 546.4 L319.0 540.8 L309.3 539.6 L300.4 539.9 L291.4 539.9 L283.5 544.5 L275.8 552.8 L267.4 558.9 L258.4 562.7 L249.3 567.2 L239.9 567.3 L230.5 567.2 L221.1 565.7 L212.0 562.9 L203.3 557.8 L194.9 552.4 L187.3 544.8 L178.9 541.8 L169.6 542.5 L160.5 541.8 L148.9 547.3 L137.2 551.4 L125.6 554.0 L114.1 555.3 L102.8 555.2 L91.9 553.7 L80.9 551.7 L71.6 546.9 L61.8 542.5 L54.0 535.3 L46.4 527.9 L41.1 518.0 L37.0 507.4 L37.0 493.2 L42.9 474.7 L44.5 461.2 L45.2 449.4 L41.7 441.3 L36.8 434.3 L33.0 426.6 L31.2 417.8 L30.6 408.6 L33.2 398.2 L38.0 387.2 L48.0 374.9 L48.2 367.1 L47.8 359.8 L47.6 352.5 L46.8 345.5 L42.3 339.3 L38.0 332.9 L35.9 326.0 L34.0 319.0 L34.4 311.7 L33.0 304.6 L34.9 297.3 L36.0 290.2 L39.4 283.3 L42.0 276.5 L45.8 270.1 L48.8 263.6 L49.1 256.8 L48.7 249.7 L48.6 242.5 L43.0 233.4 L37.8 223.8 L35.9 214.9 L35.2 206.2 L35.9 197.8 L37.7 189.8 L40.7 182.3 L44.0 174.9 L49.2 168.7 L54.6 162.7 L56.3 153.9 L56.0 143.1 L52.6 128.7 L47.1 111.2 L46.1 96.6 L48.5 84.8 L52.8 74.4 L58.3 64.9 L65.3 57.1 L72.7 49.5 L80.9 42.9 L89.9 37.5 L100.4 35.1 L111.0 33.1 L122.3 33.3 L133.5 34.0 L145.5 38.0 L157.7 44.4 L168.5 48.4 L177.7 48.0 L186.9 47.9 L195.4 45.2 L203.4 37.9 L212.2 33.8 L221.2 30.0 L230.5 28.5 L239.9 28.3 L249.3 28.5 L258.6 29.0 L267.9 30.8 L276.8 34.9 L285.4 39.3 L293.3 46.0 L301.8 48.9 L311.0 49.3 L320.5 49.1 L332.9 41.7 L345.5 35.9 L357.4 33.3 L369.2 32.2 L380.3 33.3 L390.9 35.8 L401.0 39.5 L409.9 45.3 L417.4 53.0 L424.6 60.9 L431.4 69.1 L435.3 80.3 L437.2 93.0 L434.8 109.1 L426.4 129.4 L426.0 141.1 L425.9 152.0 L430.0 159.2 L434.7 165.9 L439.2 172.8 L441.7 180.8 L443.8 188.9 L444.8 197.4 L445.4 205.8 L442.9 215.3 L440.0 224.5 L433.9 234.3 L427.3 243.6 L427.1 250.6 L426.7 257.6 L427.0 264.3 L427.0 271.0 L431.8 277.2 L435.4 283.7 L437.8 290.4 Z", "box": [30.6, 28.3, 448.8, 567.3]}};
  var DOODLES = ["d1", "d2", "d3", "d4", "d5"];
  var frameN = 0;
  function framed(kind, src, alt, cls) {
    var f = FRAMES[kind];
    if (!src || !f) return "";
    var id = "fr" + (++frameN), b = f.box;
    return '<figure class="pet-photo f-doodle f-' + kind + " " + (cls || "") + '"><svg class="pp-frame" viewBox="0 0 ' + f.w + " " + f.h + '" role="img" aria-label="' + esc(alt || "") + '">' +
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
  html += framed("d1", P.photo, P.photoAlt || pet || P.name, "main");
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
    var pp = (ps.photos || []).slice(0, 3).map(function (s, k) { return framed(["d3", "d2", "d5"][k % 3], s, pet ? "Photo of " + pet : "", "small"); }).join("");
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
        framed(DOODLES[i % 5], g.src, g.caption ? g.caption + ", by " + P.name : "Work by " + P.name) +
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
