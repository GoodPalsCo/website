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
  var FRAMES = {"d1p": {"src": "/images/pals/frame-doodle1-plain.png?v=1", "w": 480, "h": 606, "path": "M397.5 312.0 L397.8 318.2 L397.9 324.3 L398.0 330.6 L398.2 336.8 L398.2 343.2 L398.2 349.6 L398.5 356.2 L398.6 362.8 L398.8 369.6 L399.1 376.7 L399.3 383.9 L399.3 391.2 L399.5 398.9 L399.7 406.8 L399.6 414.9 L399.8 423.5 L400.2 432.7 L400.9 442.5 L401.6 452.9 L402.6 464.1 L402.9 475.5 L403.0 487.5 L402.2 499.3 L400.4 510.9 L397.3 521.7 L393.1 531.8 L387.7 540.9 L381.1 548.9 L373.6 555.7 L365.3 561.4 L356.4 566.1 L347.0 569.6 L337.2 572.2 L327.1 573.8 L317.0 574.9 L306.9 575.2 L296.8 575.2 L286.9 574.9 L277.2 574.7 L267.5 574.1 L258.1 574.0 L248.9 573.9 L239.6 573.5 L230.4 573.0 L221.3 573.0 L212.2 572.6 L203.1 572.8 L193.9 573.1 L184.5 573.8 L175.1 574.3 L165.4 575.1 L155.7 575.1 L146.0 574.6 L136.2 573.9 L126.2 573.2 L116.3 572.0 L106.4 570.2 L96.5 568.0 L87.1 564.5 L78.3 559.7 L70.2 553.9 L62.7 547.1 L56.2 539.3 L50.4 530.7 L45.5 521.6 L42.0 511.2 L39.5 500.3 L37.5 489.5 L36.1 478.7 L35.6 467.8 L34.7 457.8 L34.1 448.0 L34.0 438.4 L34.2 428.9 L34.3 420.0 L34.7 411.2 L35.3 402.7 L35.9 394.6 L36.3 386.8 L36.8 379.2 L37.4 371.8 L38.1 364.5 L38.9 357.5 L39.8 350.6 L40.7 343.8 L41.5 337.3 L42.3 330.8 L43.0 324.5 L43.6 318.2 L44.3 312.0 L45.0 305.8 L45.4 299.7 L45.9 293.5 L46.2 287.4 L46.4 281.1 L46.6 274.9 L47.1 268.5 L47.0 262.0 L46.9 255.3 L46.9 248.5 L46.8 241.5 L46.3 234.1 L46.1 226.5 L45.6 218.6 L45.2 210.3 L44.6 201.6 L44.2 192.5 L43.7 182.9 L43.1 172.7 L42.2 161.7 L41.5 150.1 L41.2 138.0 L41.8 126.1 L43.2 114.2 L46.1 103.2 L50.3 93.1 L55.6 83.8 L61.7 75.4 L69.1 68.4 L77.1 62.2 L85.7 57.0 L95.0 53.0 L104.8 50.2 L114.7 48.1 L124.9 47.2 L135.3 47.2 L145.5 47.6 L155.6 48.5 L165.6 49.6 L175.3 51.2 L184.9 52.7 L194.3 54.4 L203.4 56.0 L212.4 57.3 L221.3 58.0 L230.2 58.3 L239.1 57.8 L248.1 56.8 L257.4 55.1 L267.0 53.2 L276.8 50.8 L286.9 48.8 L297.3 47.1 L307.8 45.9 L318.4 45.3 L329.0 45.5 L339.6 46.3 L350.0 48.1 L359.9 51.3 L369.1 56.0 L377.7 61.8 L385.1 69.2 L391.1 78.3 L395.9 88.5 L399.8 99.3 L402.0 111.3 L403.3 123.5 L404.0 135.5 L404.4 147.1 L403.9 158.7 L403.5 169.6 L402.7 180.2 L401.7 190.3 L400.6 200.0 L399.9 208.9 L399.2 217.4 L398.6 225.5 L398.2 233.2 L397.7 240.7 L397.2 248.0 L396.9 254.9 L396.7 261.7 L396.4 268.3 L396.4 274.8 L396.4 281.1 L396.6 287.4 L396.8 293.5 L397.1 299.7 L397.2 305.8 Z", "box": [34.0, 45.3, 404.4, 575.2]}, "d1": {"src": "/images/pals/frame-doodle1.png", "w": 480, "h": 606, "path": "M395.4 315.5 L395.3 321.7 L396.0 327.9 L396.4 334.1 L395.7 340.3 L395.7 346.6 L396.5 353.2 L396.0 359.5 L396.3 366.2 L396.3 373.0 L396.1 379.8 L397.4 387.4 L396.6 394.4 L397.4 402.3 L396.9 409.9 L397.0 418.0 L399.2 427.9 L399.3 436.9 L399.0 446.0 L399.1 455.9 L400.2 467.2 L401.5 479.5 L401.4 491.3 L400.0 502.5 L398.1 513.9 L394.9 524.6 L391.2 535.4 L384.0 542.0 L377.1 549.3 L369.9 556.4 L361.4 561.5 L352.7 566.3 L342.6 568.1 L333.3 571.3 L323.2 572.3 L313.1 573.0 L303.2 573.3 L293.3 573.1 L283.5 572.6 L273.9 571.8 L264.6 571.6 L255.5 572.0 L246.3 571.1 L237.3 570.9 L228.4 571.4 L219.4 569.5 L210.5 570.4 L201.6 569.9 L192.7 570.1 L183.4 572.0 L174.3 571.6 L164.7 572.8 L155.3 572.6 L145.5 573.1 L136.0 572.3 L126.7 570.2 L116.4 570.5 L108.8 564.0 L104.6 551.0 L102.5 535.4 L96.9 527.7 L91.7 519.9 L83.0 517.8 L74.2 515.3 L68.0 509.4 L60.0 505.5 L50.8 502.8 L45.1 496.1 L39.6 489.2 L38.8 478.1 L37.1 468.5 L36.6 458.4 L35.8 448.9 L36.2 439.1 L36.2 430.0 L36.7 421.0 L36.6 412.7 L37.0 404.5 L36.7 396.9 L38.6 388.6 L39.0 381.2 L39.7 373.9 L39.7 367.1 L40.9 360.0 L42.4 353.2 L43.1 346.6 L44.1 340.2 L45.4 333.8 L44.8 327.7 L45.5 321.6 L46.4 315.5 L46.5 309.5 L46.8 303.5 L48.4 297.5 L48.1 291.4 L49.0 285.5 L49.2 279.3 L48.6 272.9 L49.3 266.7 L49.2 260.2 L49.3 253.6 L48.8 246.6 L48.6 239.5 L48.6 232.2 L48.1 224.4 L47.9 216.5 L48.1 208.5 L47.0 199.2 L47.1 190.3 L46.1 180.1 L45.5 169.6 L44.8 158.3 L43.9 146.0 L43.0 132.8 L44.1 120.8 L45.9 108.7 L50.1 98.8 L54.8 89.0 L60.6 80.1 L67.9 73.0 L75.4 66.1 L83.7 60.3 L92.7 55.8 L101.9 51.5 L112.3 50.3 L122.3 48.6 L132.9 49.2 L143.1 49.3 L153.1 49.7 L163.5 52.4 L173.1 52.6 L182.8 55.1 L192.2 56.9 L201.5 59.1 L210.5 59.7 L219.4 59.5 L228.4 59.7 L237.3 60.1 L246.3 59.9 L255.5 59.0 L265.1 56.5 L274.9 54.4 L285.5 50.6 L295.8 49.3 L306.3 48.3 L317.2 46.8 L325.4 53.1 L319.5 90.8 L320.2 108.8 L325.0 116.9 L329.4 125.0 L333.3 133.2 L341.3 134.8 L350.5 135.1 L374.6 116.9 L391.0 111.0 L397.4 117.8 L400.7 127.8 L401.4 139.8 L402.2 150.9 L401.7 162.5 L399.9 174.5 L399.8 184.4 L399.3 194.2 L398.4 203.7 L397.0 213.0 L396.0 221.6 L396.5 229.2 L394.8 237.4 L394.7 244.7 L394.2 251.9 L394.4 258.7 L394.4 265.4 L394.1 272.0 L393.5 278.5 L393.7 284.8 L394.7 290.9 L395.4 297.0 L395.0 303.2 L395.3 309.4 Z", "box": [35.8, 46.8, 402.2, 573.3]}, "d2": {"src": "/images/pals/frame-doodle2.png", "w": 480, "h": 632, "path": "M425.0 310.2 L424.9 316.9 L424.5 323.5 L425.0 330.3 L425.1 337.1 L425.1 343.9 L424.7 350.8 L425.2 357.9 L424.3 364.8 L424.2 372.0 L423.8 379.3 L424.1 387.0 L424.0 394.8 L423.6 402.7 L424.7 411.6 L425.4 420.7 L425.7 430.0 L426.3 440.0 L425.7 449.5 L426.3 460.4 L427.0 472.2 L427.2 484.2 L426.8 496.4 L422.9 505.9 L416.7 513.1 L409.5 519.4 L401.5 524.6 L393.9 530.3 L385.5 534.9 L377.6 540.0 L370.0 545.8 L362.2 551.3 L354.1 556.5 L346.3 562.4 L337.8 567.1 L329.4 572.4 L319.3 572.7 L309.0 571.7 L299.3 572.2 L289.7 572.4 L280.4 573.2 L270.9 572.6 L261.6 572.8 L252.3 572.6 L243.2 573.1 L234.0 573.2 L224.8 573.1 L215.6 573.6 L206.3 573.8 L196.8 574.6 L187.3 575.1 L177.5 576.3 L167.7 576.1 L157.4 577.5 L147.2 577.5 L136.9 577.1 L126.5 576.3 L118.9 568.8 L121.8 540.3 L121.8 521.2 L114.5 517.2 L104.7 517.1 L90.3 523.3 L81.8 519.8 L73.3 515.9 L62.4 514.8 L49.3 515.3 L41.6 509.5 L35.5 501.9 L34.8 489.5 L34.8 477.3 L36.2 464.8 L35.8 454.2 L35.9 443.9 L35.6 434.2 L35.7 424.7 L36.2 415.4 L36.3 406.7 L35.8 398.5 L36.5 390.0 L36.7 382.0 L37.1 374.2 L36.9 366.7 L37.0 359.3 L37.4 352.0 L37.0 345.0 L36.9 337.9 L37.1 330.9 L37.5 324.0 L37.1 317.1 L38.0 310.2 L38.1 303.4 L38.5 296.5 L38.1 289.6 L37.9 282.7 L38.0 275.7 L38.4 268.6 L38.0 261.4 L37.9 254.0 L38.1 246.6 L37.6 238.7 L38.4 231.2 L36.7 222.4 L37.2 214.2 L37.1 205.5 L36.5 196.2 L35.6 186.2 L35.9 176.6 L35.8 166.2 L37.0 156.3 L37.1 145.0 L37.8 133.6 L37.6 120.6 L38.1 107.4 L37.9 92.5 L41.8 81.2 L49.3 73.8 L57.7 67.5 L69.0 65.7 L80.9 65.1 L92.0 64.3 L102.6 63.0 L112.6 61.3 L122.6 59.9 L134.0 62.7 L152.6 86.6 L161.4 86.7 L169.8 86.2 L177.9 85.1 L185.8 83.3 L193.5 80.8 L201.7 80.5 L209.5 77.5 L217.7 76.8 L225.8 75.4 L234.0 73.2 L242.3 71.4 L250.9 68.8 L259.5 67.6 L268.4 65.6 L277.4 64.0 L288.1 55.9 L297.9 54.1 L307.6 53.6 L317.1 54.4 L327.4 53.7 L337.0 55.2 L347.5 55.3 L358.1 55.9 L368.7 56.8 L379.5 58.2 L390.3 60.0 L401.2 62.3 L411.5 65.9 L421.2 70.7 L428.8 78.1 L431.4 91.0 L432.0 105.2 L431.8 119.2 L432.4 131.6 L430.9 145.0 L431.0 156.3 L429.8 168.0 L430.5 177.7 L429.1 188.3 L428.9 197.7 L428.3 206.9 L427.2 216.0 L426.8 224.4 L425.9 232.7 L425.7 240.4 L426.1 247.8 L426.3 255.1 L426.1 262.3 L425.7 269.5 L426.0 276.4 L426.1 283.2 L425.9 290.0 L425.5 296.8 L425.9 303.5 Z", "box": [34.8, 53.6, 432.4, 577.5]}, "d3": {"src": "/images/pals/frame-doodle3.png", "w": 480, "h": 612, "path": "M418.8 313.3 L417.7 319.5 L418.4 325.7 L417.9 331.9 L418.1 338.2 L419.1 344.8 L420.8 351.6 L424.2 359.1 L429.2 367.4 L434.9 376.4 L440.1 385.8 L443.0 395.0 L443.6 403.6 L444.0 412.4 L441.3 419.9 L438.3 427.3 L433.3 433.6 L428.2 439.7 L423.7 446.2 L421.3 454.3 L420.1 463.7 L419.9 474.6 L420.0 486.3 L440.9 520.5 L442.2 537.0 L437.5 547.7 L431.1 556.8 L423.1 564.1 L414.2 570.3 L404.6 575.4 L391.8 574.9 L376.5 568.5 L361.4 560.5 L349.0 556.3 L339.0 556.2 L329.1 555.8 L320.3 557.7 L312.5 563.3 L304.5 568.5 L296.4 574.5 L287.4 577.3 L278.0 577.7 L268.6 577.9 L259.1 574.7 L249.8 570.2 L240.8 566.3 L232.2 561.2 L223.7 557.7 L215.2 557.0 L206.6 556.9 L197.9 556.6 L188.9 557.9 L178.7 562.7 L167.2 570.0 L155.9 574.9 L144.4 578.3 L133.3 579.4 L148.5 520.7 L144.8 510.2 L143.7 496.1 L136.8 493.5 L128.5 493.1 L109.4 508.2 L92.7 517.2 L78.3 521.4 L65.4 522.5 L58.8 515.5 L54.0 506.8 L50.2 497.4 L46.9 488.0 L48.6 474.7 L57.2 456.8 L65.3 440.9 L65.9 431.3 L66.1 422.5 L65.9 414.3 L65.1 406.8 L61.1 401.0 L56.3 395.5 L51.7 389.7 L46.3 384.1 L44.0 377.3 L41.9 370.4 L42.9 362.7 L46.2 354.7 L49.8 347.0 L56.6 339.2 L60.8 332.2 L64.3 325.7 L65.9 319.4 L65.8 313.3 L65.9 307.2 L66.3 301.1 L65.8 294.9 L64.6 288.6 L60.6 281.6 L56.0 274.0 L47.7 265.2 L41.9 256.3 L40.2 248.1 L38.8 239.8 L40.6 232.4 L42.6 225.1 L46.7 218.6 L50.1 211.9 L54.6 205.8 L58.5 199.4 L61.8 192.5 L65.3 185.8 L65.9 176.7 L66.2 166.8 L66.2 156.1 L58.1 136.9 L44.9 110.5 L42.8 93.4 L46.1 81.2 L51.2 70.6 L58.6 62.5 L66.4 54.7 L74.4 47.0 L85.3 44.0 L97.2 43.1 L109.8 44.6 L127.0 57.5 L140.8 65.8 L151.6 68.1 L161.1 68.0 L170.6 68.2 L179.4 66.9 L187.6 62.9 L195.5 56.3 L203.5 47.9 L212.4 42.8 L221.8 41.0 L231.4 42.5 L240.8 45.3 L250.0 50.5 L258.7 58.0 L267.2 62.7 L275.5 66.8 L284.3 67.1 L293.2 66.8 L302.3 66.9 L312.0 65.3 L324.6 55.6 L339.7 41.8 L350.2 42.6 L337.2 96.8 L341.7 106.6 L347.4 112.9 L353.3 118.5 L355.3 130.1 L361.6 134.3 L380.1 121.6 L391.1 121.1 L401.5 121.8 L413.5 121.6 L425.6 122.0 L435.1 125.8 L442.2 132.0 L427.8 156.5 L418.9 174.2 L418.0 184.6 L418.3 193.7 L418.1 202.6 L421.0 209.3 L424.5 215.7 L428.7 221.7 L433.6 227.5 L438.3 233.5 L440.1 240.8 L443.4 247.5 L443.7 255.2 L443.6 262.8 L442.3 270.5 L438.8 278.4 L434.9 286.0 L427.8 293.7 L425.4 300.4 L421.7 307.0 Z", "box": [38.8, 41.0, 444.0, 579.4]}, "d4": {"src": "/images/pals/frame-doodle4.png", "w": 480, "h": 592, "path": "M426.6 297.6 L427.5 304.2 L428.1 310.8 L427.5 317.4 L426.7 323.9 L426.7 330.6 L427.4 337.5 L426.8 344.3 L427.0 351.4 L426.9 358.5 L428.5 366.4 L427.8 373.7 L427.8 381.4 L428.3 389.7 L429.4 398.6 L429.2 407.1 L428.7 415.8 L429.4 425.7 L428.9 435.2 L430.3 446.6 L437.2 463.5 L429.8 468.9 L421.6 473.4 L411.9 476.0 L389.5 464.1 L379.1 463.9 L374.4 470.2 L369.5 476.4 L362.6 480.0 L353.5 480.0 L346.1 482.1 L345.2 496.3 L339.1 501.7 L336.4 515.1 L335.9 535.9 L328.5 542.0 L319.0 542.1 L309.6 541.8 L300.5 542.1 L291.6 542.2 L282.6 541.9 L274.0 542.2 L265.2 541.3 L256.6 541.0 L248.1 541.5 L239.6 540.6 L231.1 541.5 L222.5 542.0 L213.9 542.3 L205.2 542.2 L196.5 541.9 L187.6 542.2 L178.6 542.1 L169.6 541.8 L160.2 542.1 L150.7 542.0 L140.7 542.4 L130.6 542.5 L120.3 542.1 L110.0 541.3 L99.6 540.1 L88.6 539.3 L78.0 537.2 L69.1 532.2 L61.7 525.4 L55.7 516.7 L53.6 504.2 L52.0 491.9 L51.8 478.9 L51.6 466.9 L51.1 455.8 L51.2 444.8 L51.1 434.6 L49.7 425.7 L51.3 415.3 L50.8 406.6 L50.6 398.1 L50.8 389.7 L51.4 381.4 L52.3 373.3 L51.6 366.0 L52.2 358.5 L52.1 351.4 L52.3 344.3 L51.8 337.5 L52.5 330.6 L52.4 323.9 L51.6 317.4 L52.0 310.7 L51.7 304.2 L51.6 297.6 L51.7 291.1 L52.0 284.5 L51.6 277.9 L52.4 271.3 L52.5 264.6 L51.8 257.7 L52.3 250.9 L52.1 243.9 L52.2 236.8 L51.6 229.2 L52.3 222.0 L52.3 214.2 L50.8 205.6 L50.6 197.2 L51.7 189.1 L52.2 180.5 L53.0 171.8 L59.2 166.6 L67.0 162.8 L74.9 159.4 L79.8 153.8 L84.9 148.3 L89.5 142.3 L93.7 135.6 L98.8 129.9 L104.1 124.3 L113.2 123.7 L118.8 118.6 L123.0 111.1 L126.6 101.9 L131.6 94.6 L131.7 76.5 L129.8 51.0 L139.9 51.0 L150.0 51.4 L159.5 51.3 L169.0 51.5 L178.4 52.1 L187.4 52.1 L196.3 52.4 L205.1 52.0 L213.8 52.0 L222.4 52.2 L231.0 51.8 L239.6 51.6 L248.2 51.8 L256.7 52.2 L265.4 52.0 L274.2 51.1 L283.0 51.4 L292.0 51.1 L301.0 51.2 L310.4 50.6 L319.6 51.3 L329.2 51.4 L339.6 50.1 L350.2 49.1 L361.0 48.7 L371.5 49.5 L382.6 49.9 L393.8 50.8 L404.0 53.9 L412.4 59.8 L420.0 66.7 L423.4 78.5 L424.3 92.5 L424.4 106.3 L424.5 119.1 L425.4 130.3 L425.0 142.1 L424.8 152.9 L424.8 163.0 L426.1 171.8 L426.2 181.0 L425.8 190.1 L425.9 198.6 L425.6 206.9 L426.9 214.2 L426.9 222.0 L426.6 229.6 L426.9 236.8 L392.4 253.8 L391.9 259.6 L392.2 265.2 L392.2 270.7 L392.1 276.2 L391.7 281.6 L392.2 287.0 L421.5 291.3 Z", "box": [49.7, 48.7, 437.2, 542.5]}, "d5": {"src": "/images/pals/frame-doodle5.png", "w": 480, "h": 598, "path": "M443.9 297.3 L445.8 304.5 L447.4 311.9 L446.8 319.1 L446.9 326.4 L446.7 333.8 L446.3 341.2 L443.7 348.2 L440.8 355.0 L436.8 361.3 L433.5 367.8 L430.9 374.5 L430.8 382.4 L431.3 390.7 L435.9 401.6 L446.0 416.3 L450.2 428.8 L452.1 440.5 L450.2 450.2 L447.1 459.3 L441.4 466.4 L441.3 478.7 L441.3 491.9 L443.4 508.1 L440.0 519.5 L434.0 528.7 L426.4 536.1 L419.2 544.1 L409.9 549.4 L399.9 553.5 L389.4 556.3 L377.9 556.9 L366.6 557.1 L355.0 555.9 L343.7 554.2 L331.6 549.2 L320.2 544.6 L310.5 543.4 L301.1 542.8 L292.1 542.9 L284.2 548.5 L276.2 555.8 L267.6 560.9 L258.7 565.7 L249.4 570.2 L239.9 570.3 L230.4 570.2 L220.9 568.7 L211.7 565.9 L202.9 560.8 L194.4 555.4 L186.7 547.8 L178.2 544.8 L168.8 545.4 L159.6 544.6 L147.9 550.1 L136.1 554.2 L124.4 556.8 L112.8 558.0 L101.4 557.8 L89.9 557.2 L79.3 554.3 L69.9 549.4 L60.6 544.1 L52.7 536.9 L45.1 529.5 L39.2 520.3 L34.3 510.3 L34.2 496.0 L37.8 479.4 L42.3 463.2 L42.1 451.9 L40.9 441.9 L34.3 436.0 L30.4 428.2 L27.7 419.8 L28.0 410.0 L28.7 400.4 L34.3 388.9 L43.3 376.8 L45.4 368.1 L44.9 360.7 L44.8 353.3 L44.9 346.0 L39.4 340.0 L35.1 333.5 L32.9 326.4 L31.0 319.3 L31.4 311.9 L30.0 304.7 L31.9 297.3 L33.0 290.1 L36.4 283.1 L39.0 276.2 L42.8 269.7 L45.9 263.1 L46.2 256.2 L45.8 249.0 L45.7 241.7 L39.2 232.1 L34.1 222.4 L33.1 213.8 L31.6 204.6 L33.2 196.5 L35.1 188.4 L39.0 181.3 L42.3 173.9 L47.6 167.6 L53.0 161.6 L53.1 151.4 L53.0 140.5 L48.9 125.4 L43.5 107.7 L44.0 94.5 L46.5 82.6 L50.9 72.1 L57.0 63.3 L63.6 54.6 L71.6 47.8 L79.9 41.2 L88.9 35.8 L98.6 31.6 L109.3 29.5 L120.3 28.8 L132.0 30.3 L144.1 34.2 L156.2 39.6 L167.4 44.5 L177.0 45.1 L186.3 45.0 L194.9 42.3 L203.0 34.9 L211.9 30.8 L221.0 27.0 L230.4 24.5 L239.9 25.3 L249.4 24.5 L258.9 26.0 L268.2 27.8 L277.2 32.0 L285.7 37.4 L293.7 44.0 L302.6 46.0 L311.8 46.5 L321.5 46.3 L334.3 38.0 L346.7 33.1 L359.1 29.7 L371.0 28.6 L381.7 30.7 L391.9 34.1 L402.1 37.8 L411.0 43.7 L419.2 50.6 L426.4 58.6 L432.7 67.5 L437.3 78.1 L440.0 90.2 L439.2 104.9 L430.9 125.4 L429.1 138.6 L429.0 149.6 L431.6 158.0 L437.2 164.3 L440.9 171.8 L445.1 178.8 L447.4 187.0 L448.4 195.6 L448.2 204.6 L445.7 214.2 L442.9 223.5 L437.7 233.1 L430.2 242.8 L430.1 249.9 L429.7 257.0 L430.0 263.8 L430.0 270.6 L434.8 276.9 L437.4 283.5 L440.8 290.3 Z", "box": [27.7, 24.5, 452.1, 570.3]}};
  var DOODLES = ["d1", "d2", "d3", "d4", "d5"];
  var frameN = 0;
  function framed(kind, src, alt, cls, frameSrc) {
    var f = FRAMES[kind];
    if (!src || !f) return "";
    var id = "fr" + (++frameN), b = f.box;
    return '<figure class="pet-photo f-doodle f-' + kind + " " + (cls || "") + '"><svg class="pp-frame" viewBox="0 0 ' + f.w + " " + f.h + '" role="img" aria-label="' + esc(alt || "") + '">' +
      '<clipPath id="' + id + '"><path d="' + f.path + '"/></clipPath>' +
      (frameSrc ? "" : '<path d="' + f.path + '" fill="#fff"/>') +
      '<image href="' + esc(src) + '" x="' + b[0] + '" y="' + b[1] + '" width="' + (b[2] - b[0]) + '" height="' + (b[3] - b[1]) +
      '" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + id + ')"/>' +
      '<image href="' + (frameSrc || f.src) + '" x="0" y="0" width="' + f.w + '" height="' + f.h + '"/>' +
      "</svg></figure>";
  }
  // hand-drawn charcoal outline for artwork (two loose, overlapping strokes)
  var CHARCOAL = '<svg class="af-line" viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M3 4 C28 2.5 62 4.5 97.5 3 C96.5 40 98 88 96.8 127 C66 128.5 34 126.5 2.5 127.8 C4 88 2 42 3 4 Z"/>' +
    '<path d="M5.5 1.5 C40 4.2 70 1.8 95 5.5 C98.5 48 95 92 98.8 124.5 C64 126.8 30 129.5 1 125.5 C3.5 84 0.8 40 5.5 1.5"/></svg>';
  // spiral binding for the sketchbook: one ring per 26px, drawn as a repeating pattern
  var RINGS = '<svg class="sb-rings" aria-hidden="true" width="100%" height="34"><defs><pattern id="sbRing" width="26" height="34" patternUnits="userSpaceOnUse">' +
    '<circle cx="13" cy="24" r="3.2" fill="#E9DFCF"/>' +
    '<path d="M9.5 24 C8 15 9 6 13.5 4 C18 2.5 18.5 10 16.5 23.5" fill="none" stroke="#3A3440" stroke-width="2.4" stroke-linecap="round"/></pattern></defs>' +
    '<rect x="6" y="0" width="calc(100% - 12px)" height="34" fill="url(#sbRing)"/></svg>';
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
    .map(function (m) { return { at: +m.amount, covers: m.covers, reaction: m.reaction }; })
    .sort(function (a, b) { return a.at - b.at; });
  var levels = [{ at: start, covers: S.start_covers, reaction: S.start_reaction }].concat(miles);
  var CUSTOM_MAX = 1000; // highest amount someone can type in the custom box (keep in step with the Tally order form)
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
  // Main image + "More images to click through" (feature_more in the CMS). 2 or more = arrows/swipe right where the main image sits.
  var slides = P.feature ? [{ src: P.feature, alt: P.featureAlt || "Work by " + P.name, caption: String(P.featureNote || "").trim() }] : [];
  (Array.isArray(P.featureMore) ? P.featureMore : []).forEach(function (m) {
    if (typeof m === "string") m = { image: m };
    if (m && m.image) slides.push({ src: m.image, alt: m.alt || m.caption || "Work by " + P.name, caption: String(m.caption || "").trim() });
  });
  var multi = slides.length > 1;

  // Ellen's crayon doodles (cut from the home page background), scattered around the page. Decoration only.
  var DD = "/images/pals/doodles/";
  function dd(n, c) { return '<img class="dd ' + c + '" src="' + DD + n + '.png?v=1" alt="" aria-hidden="true">'; }
  var html = "";

  html += '<div class="pal-doodles" aria-hidden="true">' +
    dd("scribble-lilac", "dd-scrib-l") +
    dd("sparks-ink-b", "dd-wide dd-w1") + dd("heart-purple", "dd-wide dd-w2") + dd("paw-ink-b", "dd-wide dd-w3") +
    dd("sparks-citron", "dd-wide dd-w4") + dd("star-ink", "dd-wide dd-w5") +
    "</div>";

  /* ---------- top bar: the shared menu bar lives in _layouts/pal.html ---------- */

  var noHead = P.showHeader === false;
  var sketch = !!P.feature && String(P.featureFrame || "").toLowerCase() === "sketchbook";
  html += '<div class="pal-top' + (noHead ? " no-head" : "") + (sketch ? " has-sketch" : "") + '">';

  /* ---------- intro (no card, keeps it light) ---------- */
  var headStart = html.length;
  html += '<section class="pal-intro">';
  // Main image: "feature" (what they make) if set, otherwise the pet photo. A feature sits in the wonky rectangle (Ellen's frame for artwork).
  var fNote = String(P.featureNote || "").trim();
  var fStyle = String(P.featureFrame || "order").toLowerCase();
  if (P.feature && (fStyle === "polaroid" || fStyle === "charcoal")) {
    // clean frame for the artwork: a polaroid, or a hand-drawn charcoal outline (no stickers)
    html += '<div class="main-wrap"><figure class="art-frame cs-host af-' + fStyle + '">' +
      '<span class="af-img"><img class="cs-img" src="' + esc(P.feature) + '" alt="' + esc(P.featureAlt || "Work by " + P.name) + '">' +
      (fStyle === "charcoal" ? CHARCOAL : "") + "</span>" +
      (fNote || multi ? '<figcaption class="cs-cap">' + esc(fNote) + "</figcaption>" : "") + "</figure></div>";
  } else if (P.feature && fStyle !== "order") {
    html += '<div class="main-wrap cs-host">' + framed("d2", P.feature, P.featureAlt || "Work by " + P.name, "main is-feature") +
      (fNote || multi ? '<p class="feature-note cs-cap">' + esc(fNote) + "</p>" : "") + "</div>";
  } else {
    html += framed("d1p", P.photo, P.photoAlt || pet || P.name, "main f-d1"); // just the crayon line (frame 1 without its heart/paw), no tape
  }
  // clean header: pet name on a lilac highlight, "& human", the offer on a lilac pill with a citron crayon line under it, then the location
  html += '<div class="intro-text hd">';
  var big = pet || P.name;
  html += '<h1 class="hd-name"><span class="hd-pet">' + esc(big) + "</span>" + (pet ? ' <span class="hd-human">&amp; ' + esc(P.name) + "</span>" : "") + "</h1>";
  if (P.offer) html += '<p class="hd-offer"><span>' + txt(P.offer) + "</span></p>";
  if (P.where) html += '<p class="hd-where">' + esc(P.where) + "</p>";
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
  // Pal Wall: names pals chose when ordering (filled in hourly from Tally, see scripts/update_raised.py). Newest first.
  var wall = Array.isArray(P.palWall) ? P.palWall : [];
  var wallWho = pet || P.name;
  var MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  var wallDate = function (d) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || "")); return m ? MON[+m[2] - 1] + " " + (+m[3]) : ""; };
  html += dd("paw-ink", "dd-intro") + "</section>";
  // "Show the name header" off in the CMS: drop the photo/name block and keep a heading for screen readers only
  if (noHead) html = html.slice(0, headStart) + '<h1 class="sr-only">' + esc(P.note ? P.note.charAt(0).toUpperCase() + P.note.slice(1) : (pet ? pet + " & " + P.name : P.name)) + "</h1>";
  // sketchbook style: the artwork, big, in a spiral sketchbook on the background (takes the header's place)
  if (P.feature && fStyle === "sketchbook") {
    html = html.slice(0, headStart) + (noHead ? html.slice(headStart) : "") +
      '<section class="pal-sketch"><figure class="sketchbook"><div class="sb-cover" aria-hidden="true"></div><div class="sb-page cs-host">' + RINGS +
      '<img class="cs-img" src="' + esc(P.feature) + '" alt="' + esc(P.featureAlt || "Work by " + P.name) + '">' +
      (fNote || multi ? '<figcaption class="cs-cap">' + esc(fNote) + "</figcaption>" : "") + "</div></figure></section>";
  }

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
    var orderH2 = "<h2>" + esc(S.title || (pet ? "Order for " + pet : "Order")) + "</h2>";
    if (!(P.feature && fStyle === "order")) html += orderH2; // with the order-style artwork, the heading sits beside it (inside .order-head)
    // order-style feature: the artwork sits on the right; "what you get" on the left, with the price at the bottom so it sits right on top of the slider
    // handwritten "starting at:" over the price; only shown while the price is the starting price
    // "Or type your own amount" sits at the right end of the price row (Dec 7)
    var toggleHtml = S.custom_amount ? '<button type="button" class="custom-toggle" id="customToggle" aria-expanded="false" aria-controls="customField">Or type your own amount</button>' : "";
    var amountRow = '<div class="amount-row' + (toggleHtml ? " has-toggle" : "") + '"><span class="amt-wrap"><span class="start-note" id="startNote">starting at:</span><span class="amount" id="amt">' + money(start) + '</span></span><span class="tier" id="tier"></span>' + toggleHtml + '</div>';
    var getsHtml = String(S.you_get || "").trim() ? '<p class="starts">' + txt(S.you_get) + "</p>" : "";
    if (P.feature && fStyle === "order") {
      html += '<div class="order-head"><div class="oh-text">' + orderH2 + getsHtml + amountRow + "</div>" +
        '<div class="af-order"><figure class="art-frame af-polaroid cs-host"><span class="af-img"><img class="cs-img" src="' + esc(P.feature) +
        '" alt="' + esc(P.featureAlt || "Work by " + P.name) + '"></span>' +
        (multi ? '<figcaption class="cs-cap">' + esc(fNote) + "</figcaption>" : "") + "</figure></div></div>";
    } else {
      html += getsHtml + amountRow;
    }
    html += '<input type="range" id="slider" min="' + start + '" max="' + max + '" step="' + step + '" value="' + start + '" aria-label="Your amount in dollars">';
    html += '<div class="ends" aria-hidden="true"><span>' + money(start) + "</span><span>" + money(max) + "</span></div>";
    // optional "type your own amount" (slider.custom_amount: true). Whole dollars, from the starting price up to CUSTOM_MAX.
    if (S.custom_amount) {
      html += '<div class="custom-amt">' +
        '<div class="custom-field" id="customField" hidden><label for="customAmt">Your amount</label>' +
        '<span class="custom-input"><span aria-hidden="true">$</span><input type="number" id="customAmt" inputmode="numeric" min="' + start + '" max="' + CUSTOM_MAX + '" step="1" placeholder="' + start + '"></span>' +
        '<small id="customHint">From ' + money(start) + "</small></div></div>";
    }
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
    if (S.order_link) {
      html += '<a class="order-btn" id="orderBtn" href="#">' + esc(S.button || "Order now") + "</a>";
    }
    else html += '<span class="order-btn soon" aria-disabled="true">Orders open soon</span><p class="soon-note"><a href="/">Get updates</a> to hear the moment they open.</p>';
    if (steps.length) {
      html += '<ol class="steps">' + steps.map(function (s) { return "<li>" + txt(s) + "</li>"; }).join("") + "</ol>";
    }
    html += "</section>";
    html += dd("heart-red", "dd-order") + "</div>"; // .order-col
  }
  /* ---------- the story, in tabs ---------- */
  var about = P.about || {}, ps = P.petStory || {}, cause = P.cause || {}, why = P.why || {};
  var tabs = [], topPhotos = "";
  if (filled(ps)) {
    var pp = (ps.photos || []).slice(0, 3).map(function (s, k) { return framed(["d3", "d2", "d5"][k % 3], s, pet ? "Photo of " + pet : "", "small"); }).join("");
    if (pp && noHead) topPhotos = '<div class="pet-row pet-top">' + pp + "</div>";
    // without the name header, the pet photos open the story card instead of sitting in the "Meet" tab
    tabs.push({ id: "pet", label: ps.title || (pet ? "Meet " + pet : "Their pet"), body: paras(ps.text) + (pp && !noHead ? '<div class="pet-row">' + pp + "</div>" : "") });
  }
  if (filled(about)) tabs.push({ id: "about", label: about.title || "About " + P.name, body: paras(about.text) });
  // "What it's for" was folded into "Why I do this" (Dec 6); any old cause text left in a profile is ignored
  if (filled(why)) tabs.push({ id: "why", label: why.title || "Why I do this",
    body: '<blockquote>' + paras(why.text) + "</blockquote>" + (why.signoff ? '<p class="signoff"><span>' + esc(why.signoff) + "</span></p>" : "") });
  if (tabs.length || leadHtml || linksHtml) {
    html += '<section class="card story">' + dd("flower-purple", "dd-story-tl") + dd("fish", "dd-story-br") + topPhotos + leadHtml + (tabs.length ? '<div class="tabs" role="tablist">' : "");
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

  // latest Instagram posts: picked in the dashboard (instagram_posts: image + post link), no outside service
  var igPosts = (P.instagramPosts || []).filter(function (x) { return x && x.image; }).slice(0, 6);
  if (igPosts.length) {
    html += '<section class="pal-ig"><div class="ig-head"><h2>Latest on Instagram</h2>' +
      '<a class="ig-follow" href="https://www.instagram.com/' + esc(ig || "goodpals.ca") + '/" target="_blank" rel="noopener">@' + esc(ig || "goodpals.ca") + "</a></div>" +
      '<div class="ig-grid">' + igPosts.map(function (x) {
        var tile = '<img src="' + esc(x.image) + '" alt="' + esc(x.caption || "Instagram post") + '" loading="lazy">';
        return x.link ? '<a class="ig-tile" href="' + esc(x.link) + '" target="_blank" rel="noopener">' + tile + "</a>" : '<span class="ig-tile">' + tile + "</span>";
      }).join("") + "</div></section>";
  }

  var wallHtml = "";
  wallHtml += '<section class="pal-wall" aria-labelledby="wallTitle"><h2 class="pw-title" id="wallTitle">' + esc(wallWho) + "'s Pal Wall</h2>";
  if (wall.length) {
    wallHtml += '<p class="pw-sub">Thank you to every pal supporting ' + esc(wallWho) + ', on or off the wall (the quiet ones, too) 💜</p><ul class="pw-list">';
    wall.slice(0, 12).forEach(function (e) {
      wallHtml += '<li class="pw-item">' + (e.photo ? '<img class="pw-av" src="' + esc(e.photo) + '" alt="" loading="lazy" width="48" height="48">' : '<span class="pw-av pw-av-paw" aria-hidden="true">🐾</span>') + '<span class="pw-main"><b>' + esc(e.name) + "</b>" +
        '<small>' + (e.gift ? '<span class="pw-gift">🎁 gift</span> · ' : "") + esc(String(e.tier || "Pal").replace(/\s*\(.*\)$/, "")) + "</small>" +
        (e.note ? '<span class="pw-note">"' + esc(e.note) + '"</span>' : "") + "</span></li>";
    });
    wallHtml += "</ul>";
    if (wall.length > 12) wallHtml += '<p class="pw-more"><a href="/pal-wall/#' + esc(P.slug || "") + '">See all ' + wall.length + " pals →</a></p>";
  } else {
    wallHtml += '<p class="pw-sub">Order a portrait and your pet\'s name can be the first one here. 🐾</p>';
  }
  wallHtml += "</section>";
  html += wallHtml;

  root.innerHTML = html;


  /* ---------- slider ---------- */
  var slider = document.getElementById("slider");
  if (slider) {
    var amtEl = document.getElementById("amt"), tierEl = document.getElementById("tier");
    var coversEl = document.getElementById("covers"), totalEl = document.getElementById("total");
    var btn = document.getElementById("orderBtn");
    // Apps like Instagram open links in their own built-in browser, which can block the payment step.
    // There, tapping the order button first shows a pop-up pointing at the ••• menu (top right).
    var inApp = /Instagram|FBAN|FBAV|FB_IAB|FBIOS|Messenger|TikTok|musical_ly|Snapchat|Pinterest|Line\//i.test(navigator.userAgent || "");
    if (btn && inApp) btn.addEventListener("click", function (ev) {
      if (document.getElementById("inappPop")) return;
      ev.preventDefault();
      var go = btn.href;
      var pop = document.createElement("div");
      pop.id = "inappPop"; pop.className = "inapp-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-modal", "true"); pop.setAttribute("aria-labelledby", "inappT");
      pop.innerHTML =
        '<svg class="inapp-arrow" viewBox="0 0 120 150" aria-hidden="true"><path d="M18 140 C 20 80, 55 40, 100 18" /><path d="M78 14 L 102 16 L 96 40" /></svg>' +
        '<div class="inapp-card">' +
          '<button class="inapp-x" type="button" aria-label="Close">×</button>' +
          '<p class="inapp-eyebrow">psst, pal 🐾</p>' +
          '<h2 id="inappT">Open this page in Safari or Chrome</h2>' +
          '<p>Instagram’s built-in browser can get stuck at checkout. Tap <b class="inapp-dots">•••</b> at the top right, then choose to open it in your browser.</p>' +
          '<button class="inapp-copy" type="button">Copy the link instead</button>' +
          '<a class="inapp-anyway" href="' + esc(go) + '">Continue here anyway</a>' +
        "</div>";
      document.body.appendChild(pop);
      var close = function () { if (pop.parentNode) pop.parentNode.removeChild(pop); document.removeEventListener("keydown", onKey); };
      var onKey = function (e) { if (e.key === "Escape") close(); };
      document.addEventListener("keydown", onKey);
      pop.addEventListener("click", function (e) { if (e.target === pop) close(); });
      pop.querySelector(".inapp-x").addEventListener("click", close);
      pop.querySelector(".inapp-anyway").addEventListener("click", function () { close(); });
      pop.querySelector(".inapp-copy").addEventListener("click", function () {
        var b = this, url = location.href.split("#")[0];
        var done = function () { b.textContent = "Copied! Paste it in Safari or Chrome ✓"; };
        try { navigator.clipboard.writeText(url).then(done, function () { window.prompt("Copy this link:", url); }); }
        catch (e) { window.prompt("Copy this link:", url); }
      });
      pop.querySelector(".inapp-x").focus();
    });
    var customV = null; // a typed amount, when the custom box is used
    var update = function () {
      var v = customV !== null ? customV : +slider.value;
      var sv = Math.min(Math.max(v, start), max);
      slider.style.setProperty("--pct", ((sv - start) / (max - start) * 100) + "%");
      amtEl.textContent = money(v);
      var sn = document.getElementById("startNote");
      if (sn) sn.style.visibility = v === start ? "visible" : "hidden";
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
        c += '<p class="c-now"><span class="chk">\u2713</span><span>Covers ' + txt(lower(cur.covers)) + "</span></p>";
        // the pet's little reaction, in handwriting (optional, per slider line)
        if (String(cur.reaction || "").trim()) c += '<p class="c-react">' + txt(cur.reaction) + "</p>";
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
    // redraw at most once per screen frame while dragging (phones fire "input" much faster than they can repaint)
    var rafId = 0;
    var onSlide = function () {
      if (customV !== null) { customV = null; var ci = document.getElementById("customAmt"); if (ci) { ci.value = ""; ci.removeAttribute("aria-invalid"); } }
      if (rafId) return;
      rafId = requestAnimationFrame(function () { rafId = 0; update(); });
    };
    slider.addEventListener("input", onSlide);

    // Touch screens: follow the finger directly. A phone's own slider only moves once you've grabbed the little paw
    // exactly, and waits to see if you meant to scroll. Here a touch anywhere on the bar jumps there and drags right away.
    // (Mouse and keyboard keep the normal slider behaviour.)
    var dragging = false;
    var setFromX = function (x) {
      var r = slider.getBoundingClientRect(), thumb = 34;
      var f = Math.min(1, Math.max(0, (x - r.left - thumb / 2) / (r.width - thumb)));
      var v = start + Math.round(f * (max - start) / step) * step;
      if (String(v) !== slider.value) { slider.value = v; onSlide(); }
    };
    slider.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "touch") return;
      e.preventDefault();
      dragging = true;
      try { slider.setPointerCapture(e.pointerId); } catch (err) {}
      setFromX(e.clientX);
    });
    slider.addEventListener("pointermove", function (e) { if (dragging && e.pointerType === "touch") { e.preventDefault(); setFromX(e.clientX); } });
    var stop = function () { if (dragging) { dragging = false; slider.dispatchEvent(new Event("change", { bubbles: true })); } };
    slider.addEventListener("pointerup", stop);
    slider.addEventListener("pointercancel", stop);
    var cToggle = document.getElementById("customToggle"), cField = document.getElementById("customField"), cInput = document.getElementById("customAmt"), cHint = document.getElementById("customHint");
    if (cToggle && cField && cInput) {
      cToggle.addEventListener("click", function () {
        var open = cField.hidden;
        cField.hidden = !open;
        cToggle.setAttribute("aria-expanded", open);
        if (open) cInput.focus();
        else { cInput.value = ""; customV = null; update(); }
      });
      cInput.addEventListener("input", function () {
        var n = Math.round(parseFloat(cInput.value));
        if (!cInput.value.trim() || isNaN(n)) { customV = null; cInput.removeAttribute("aria-invalid"); cHint.textContent = "From " + money(start); }
        else if (n < start) { customV = null; slider.value = start; cInput.setAttribute("aria-invalid", "true"); cHint.textContent = "The smallest amount is " + money(start); }
        else if (n > CUSTOM_MAX) { customV = null; slider.value = max; cInput.setAttribute("aria-invalid", "true"); cHint.textContent = "Up to " + money(CUSTOM_MAX) + " here. For more, email hello@goodpals.ca"; }
        else { customV = n; cInput.removeAttribute("aria-invalid"); cHint.textContent = "From " + money(start); slider.value = Math.min(Math.max(n, start), max); }
        update();
      });
    }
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

  /* ---------- lightbox (gallery + main image click-through) ---------- */
  var box, boxList = [], boxIdx = 0;
  function boxShow(i) {
    boxIdx = (i + boxList.length) % boxList.length;
    var it = boxList[boxIdx], img = box.querySelector("img");
    img.src = it.src;
    img.alt = it.alt || it.caption || "Work by " + P.name;
    box.querySelector("figcaption").textContent = it.caption || "";
  }
  function openBox(list, i) {
    if (!box) {
      box = document.createElement("dialog");
      box.className = "lightbox";
      box.innerHTML = '<button type="button" class="lb-close" aria-label="Close">×</button>' +
        '<button type="button" class="lb-nav prev" aria-label="Previous">‹</button>' +
        '<figure><img alt=""><figcaption></figcaption></figure>' +
        '<button type="button" class="lb-nav next" aria-label="Next">›</button>';
      document.body.appendChild(box);
      box.querySelector(".lb-close").onclick = function () { box.close(); };
      box.querySelector(".prev").onclick = function () { boxShow(boxIdx - 1); };
      box.querySelector(".next").onclick = function () { boxShow(boxIdx + 1); };
      box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
      box.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") boxShow(boxIdx - 1);
        if (e.key === "ArrowRight") boxShow(boxIdx + 1);
      });
    }
    boxList = list;
    [].forEach.call(box.querySelectorAll(".lb-nav"), function (n) { n.hidden = list.length < 2; });
    boxShow(i);
    box.showModal();
  }
  if (gallery.length) {
    [].forEach.call(document.querySelectorAll(".w-item"), function (b) {
      b.addEventListener("click", function () { openBox(gallery, +b.getAttribute("data-i")); });
    });
  }

  /* ---------- main image click-through (Dec 14) ---------- */
  // Arrows on the sides, dots underneath, swipe on phones, tap the picture to see it big.
  var host = multi && root.querySelector(".cs-host");
  if (host) {
    var csImg = host.querySelector(".cs-img") || host.querySelector("svg.pp-frame image"); // doodle frame = an SVG <image>
    var csCap = host.querySelector(".cs-cap") || (host.parentNode && host.parentNode.querySelector(".cs-cap"));
    var csIdx = 0;
    host.classList.add("cs-on");
    var nav = '<button type="button" class="cs-nav cs-prev" aria-label="Previous picture"><span aria-hidden="true">‹</span></button>' +
      '<button type="button" class="cs-nav cs-next" aria-label="Next picture"><span aria-hidden="true">›</span></button>';
    host.insertAdjacentHTML("beforeend", nav);
    var dots = document.createElement("div");
    dots.className = "cs-dots";
    dots.innerHTML = slides.map(function (sl, k) {
      return '<button type="button" aria-label="Picture ' + (k + 1) + " of " + slides.length + '"' + (k ? "" : ' aria-current="true"') + "></button>";
    }).join("");
    host.appendChild(dots);
    var live = document.createElement("span");
    live.className = "sr-only"; live.setAttribute("aria-live", "polite");
    host.appendChild(live);
    var csShow = function (i) {
      csIdx = (i + slides.length) % slides.length;
      var sl = slides[csIdx];
      if (csImg.tagName.toLowerCase() === "img") { csImg.src = sl.src; csImg.alt = sl.alt; }
      else { csImg.setAttribute("href", sl.src); var sv = csImg.closest("svg"); if (sv) sv.setAttribute("aria-label", sl.alt); }
      if (csCap) csCap.textContent = sl.caption;
      [].forEach.call(dots.children, function (d, k) { if (k === csIdx) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current"); });
      live.textContent = "Picture " + (csIdx + 1) + " of " + slides.length + (sl.caption ? ": " + sl.caption : "");
    };
    host.querySelector(".cs-prev").addEventListener("click", function (e) { e.stopPropagation(); csShow(csIdx - 1); });
    host.querySelector(".cs-next").addEventListener("click", function (e) { e.stopPropagation(); csShow(csIdx + 1); });
    [].forEach.call(dots.children, function (d, k) { d.addEventListener("click", function (e) { e.stopPropagation(); csShow(k); }); });
    // swipe left/right on phones
    var tx = null, ty = 0, swiped = false;
    host.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; ty = e.touches[0].clientY; swiped = false; }, { passive: true });
    host.addEventListener("touchend", function (e) {
      if (tx === null) return;
      var dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
      tx = null;
      if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) { swiped = true; csShow(csIdx + (dx < 0 ? 1 : -1)); }
    });
    // tap the picture itself: see it big, and keep clicking through there
    var pic = csImg.tagName.toLowerCase() === "img" ? csImg : csImg.closest("svg");
    pic.style.cursor = "zoom-in";
    pic.addEventListener("click", function () { if (!swiped) openBox(slides, csIdx); swiped = false; });
    // load the other pictures in the background so clicking through is instant
    window.addEventListener("load", function () { slides.slice(1).forEach(function (sl) { new Image().src = sl.src; }); });
  }
})();
