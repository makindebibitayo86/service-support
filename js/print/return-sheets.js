// Print page helpers: zonal and overall return sheets.
// Loaded by pages/print.js before its main program. Nothing here may use a variable that lives inside that program.

  // the timetable slots, in order: [day index, Mainstream name, Local Govt name, Mainstream paper, Local Govt paper]
  var ZRP = [
    [0, 'PSR', 'LGSR', 'Public Service Rules (Vol.I) 2013', 'Local Government Staff Regulations'],
    [0, 'English', 'English', 'Use of English Language', 'Use of English Language'],
    [0, 'Computer App.', 'Computer App.', 'Computer Appreciation Test', 'Computer Appreciation Test'],
    [1, 'Common Law', 'Local Legislation', 'Common Law', 'Local Legislation'],
    [1, 'PSCR', 'PSCR', 'Public Service Commission Regulations, 1978', 'Public Service Commission Regulations, 1978', 'o'],
    [1, 'General Paper', 'General Paper', 'General Paper', 'General Paper'],
    [1, 'Fin. Reg.', 'Fin. Memo', 'Financial Regulations 2013 (PSR Vol. II)', 'Financial Memoranda']
  ];
  function zrCatName(c) { return c === 'm' ? 'Mainstream' : 'Local Government'; }
  function zrZn(z) { return z || 'No zone assigned'; }
  function zrPapers(cat) { var a = [], prev = -1; ZRP.forEach(function (p) { a.push({ name: cat === 'm' ? p[1] : p[2], key: subKey(cat === 'm' ? p[3] : p[4]), day: p[0], only: p[5] || '', first: p[0] !== prev && prev >= 0 }); prev = p[0]; }); return a; }
  function zrOk(x) { return x.s === 'confirmed' && x.staff && (x.kind === 'o' || x.kind === 's'); }
  var ZRBASE = '*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#111;font-size:11.5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}table{width:100%;border-collapse:collapse}thead{display:table-header-group}tr{break-inside:avoid}.hd{display:flex;align-items:center;justify-content:center;gap:3.5mm;border-bottom:2.5px double #6d1f2e;padding-bottom:1.6mm;margin-bottom:2mm}.hd img{width:12mm;height:12mm;object-fit:contain}.org{font-size:8.5px;letter-spacing:1.6px;text-transform:uppercase;font-weight:700;color:#6d1f2e}.ttl{font-family:Georgia,serif;font-size:14px;font-weight:700;margin:1px 0}.hd .sub{font-size:10px;font-weight:700;letter-spacing:1.5px}.hd>div{text-align:center}' +
    '@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0}.pg{width:297mm;height:209mm;padding:7mm 10mm 5mm;display:flex;flex-direction:column;break-after:page;overflow:hidden;background:#fff}.pg:last-child{break-after:auto}' +
    '.st{table-layout:fixed;margin:0 0 -1px}.st td{border:1px solid #666;padding:.9mm 2.2mm 1.1mm;vertical-align:top}.st .k{display:block;font-size:6.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6d1f2e}.st .v{display:block;font-size:11.5px;font-weight:700;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.st td.cat{background:#f1e6e8}' +
    '.lt{table-layout:fixed;margin-top:2mm}.lt th{border:1px solid #444;background:#f1e6e8;padding:0 .8mm;font-size:7.5px;line-height:1.15;text-align:center;vertical-align:middle;height:6mm}.lt th.l{text-align:left;padding-left:1.4mm}.lt th.dy{background:#6d1f2e;color:#fff;font-size:8.5px;letter-spacing:.04em}.lt th.dy small{font-weight:400;opacity:.85;margin-left:2mm}.lt th.sj{font-size:8px}.lt th.eb{font-size:5.8px;letter-spacing:.02em;text-transform:uppercase;color:#6d1f2e;height:4.6mm;padding:0}.lt th.eb.b{color:#111}' +
    '.lt td{border:1px solid #777;padding:0 1mm;height:6.3mm;font-size:9px;line-height:1.1;vertical-align:middle;overflow:hidden;text-align:center}.lt td.n{padding:0 .4mm}.lt td.sch{text-align:left;font-size:9.5px;font-weight:700;line-height:1.15}.lt td.cd{font-size:7.5px;text-align:left;color:#444;background:#faf5f6}.lt td.x{font-weight:700;background:#faf5f6}.lt td.na{background:repeating-linear-gradient(135deg,#f3eced 0,#f3eced 1.2mm,#fff 1.2mm,#fff 2.4mm)}.lt td.d1,.lt th.d1{border-left:2px solid #6d1f2e}.lt tr.sp td{border-top:1.6px solid #444}' +
    '.lt td.sb{padding:0;background:#fff}.lt td.sb input{display:block;width:100%;height:6.2mm;margin:0;padding:0;border:0;border-radius:0;background:transparent;outline:0;font:700 9px Arial,Helvetica,sans-serif;color:#111;text-align:center}' +
    '' +
    '.sg{display:flex;gap:10mm;margin-top:auto;padding-top:3mm;font-size:8px;color:#444}.sg div{flex:1;border-top:1px solid #333;padding-top:1mm}.pf{display:flex;justify-content:space-between;font-size:7.5px;color:#666;margin-top:1.5mm}';
  var ZRPV = '.lt td.sb[data-hx]{background:repeating-linear-gradient(135deg,#f3eced 0,#f3eced 1.2mm,#fff 1.2mm,#fff 2.4mm)}.lt td[data-hx] input{visibility:hidden;pointer-events:none}body.ho .lt td.sb[data-hx]{background:#fffbea}body.ho .lt td[data-hx] input,.lt td[data-hx][data-hv] input{visibility:visible;pointer-events:auto}.lt td.sb[data-hx][data-hv]{background:#fff}*{scrollbar-width:none;-ms-overflow-style:none}*::-webkit-scrollbar{display:none;width:0;height:0}@media screen{html{background:#d9d2d4}body{padding:22px 0 0}.pg{margin:0 auto 14px;box-shadow:0 8px 24px -10px rgba(18,5,9,.55)}}@media screen{.lt td.sb input{cursor:text}.lt td.sb:hover input{background:#fdf7e6}.lt td.sb input:focus{background:#fff3cd;box-shadow:inset 0 0 0 2px #c4962a}.lt td.sb.short input{background:#fff0cf}.lt td.sb.ok input{background:#e4f3e9}}';
  var ZRFIT = '(function(){var b=document.body,W=1123;function fit(){var w=document.documentElement.clientWidth,z=Math.min(1,(w-40)/W);b.style.zoom=z>.2?z:.2}fit();addEventListener("resize",fit);addEventListener("keydown",function(e){if(e.key==="Escape"){if(e.target&&e.target.tagName==="INPUT"){e.target.blur();return}parent.postMessage({zrClose:1},"*")}})})();';
  function zrKey(plan, s, ck, p) { return [plan.zone, plan.cat, s.name, ck, p.key].join('\u00a6'); }
  function zrEditFn() {   // runs inside the sheet's own frame: digits only, tints a cell short or complete, Enter and the arrow keys move between cells
    var d = document;
    function tint(i) { var td = i.parentNode, e = +i.getAttribute('data-e') || 0, v = i.value; td.className = 'sb' + (v === '' ? '' : (+v >= e ? ' ok' : ' short')); if (v === '') td.removeAttribute('data-hv'); else td.setAttribute('data-hv', '1'); }
    function vis(i) { return !!i && getComputedStyle(i).visibility !== 'hidden'; }
    window.addEventListener('message', function (ev) { var m = ev.data; if (m && typeof m.zrOpen === 'boolean') d.body.classList.toggle('ho', m.zrOpen); });
    [].forEach.call(d.querySelectorAll('input.sv'), tint);
    d.addEventListener('input', function (ev) {
      var i = ev.target; if (!i || i.className !== 'sv') return;
      var c = i.value.replace(/\D/g, '').slice(0, 5); if (c !== i.value) i.value = c;
      tint(i); parent.postMessage({ zrSet: { k: i.getAttribute('data-k'), v: c } }, '*');
    });
    d.addEventListener('focusin', function (ev) { var i = ev.target; if (i && i.className === 'sv') i.select(); });
    function at(pi, rn) { var e = d.querySelector('input.sv[data-pi="' + pi + '"][data-rn="' + rn + '"]'); return vis(e) ? e : null; }
    d.addEventListener('keydown', function (ev) {
      var i = ev.target; if (!i || i.className !== 'sv') return;
      var k = ev.key, all = [].slice.call(d.querySelectorAll('input.sv')).filter(vis), n = all.indexOf(i), t = null, pi = +i.getAttribute('data-pi'), rn = +i.getAttribute('data-rn'), j;
      if (k === 'Enter') t = all[n + (ev.shiftKey ? -1 : 1)];
      else if (k === 'ArrowDown') { for (j = rn + 1; j < rn + 30 && !t; j++) t = at(pi, j); }
      else if (k === 'ArrowUp') { for (j = rn - 1; j > rn - 30 && !t; j--) t = at(pi, j); }
      else return;
      ev.preventDefault(); if (t) t.focus();
    });
  }
  function zrSide(k, v) { try { var st = P.sessionStorage || sessionStorage, o = JSON.parse(st.getItem('sd.zrSide') || '{}') || {}; o[k] = v; st.setItem('sd.zrSide', JSON.stringify(o)); } catch (e) {} }   // which optional parts the sidebar shows, so its refresh skeleton can match
  function zrDayLbl(day) { var d = SDAYS[String(day)]; return d ? d.t + '  ·  ' + d.d : 'Day ' + day; }
  function zrFig(v) { return v === null ? '' : N(v); }
  function zrSumTot(r) { return r.o === null && r.s === null ? null : (r.o || 0) + (r.s || 0); }
  var ZRSNOTE = ['Figures are the scripts recorded as submitted on the zonal return sheets for this zone.', 'A dash (-) means no figure has been recorded yet for that paper and cadre; it is not a zero.'];
  // the summary page on screen: drawn the same as the PDF (portrait A4, the house heading, the details strip, one table per staff category)
  var ZRSBASE = '*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#111;-webkit-print-color-adjust:exact;print-color-adjust:exact}table{width:100%;border-collapse:collapse}' +
    '.hd{display:flex;align-items:center;justify-content:center;gap:3.5mm;border-bottom:2.5px double #6d1f2e;padding-bottom:1.6mm;margin-bottom:2mm}.hd img{width:12mm;height:12mm;object-fit:contain}.org{font-size:8.5px;letter-spacing:1.6px;text-transform:uppercase;font-weight:700;color:#6d1f2e}.ttl{font-family:Georgia,serif;font-size:14px;font-weight:700;margin:1px 0}.hd .sub{font-size:10px;font-weight:700;letter-spacing:1.5px}.hd>div{text-align:center}' +
    '.pg{width:210mm;height:297mm;padding:12mm;display:flex;flex-direction:column;overflow:hidden;background:#fff}' +
    '.st{table-layout:fixed}.st td{border:1px solid #666;padding:.9mm 2.2mm 1.1mm;vertical-align:top}.st .k{display:block;font-size:6.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6d1f2e}.st .v{display:block;font-size:11px;font-weight:700;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.st td.cat{background:#f1e6e8}' +
    '.sm{table-layout:fixed;margin-top:5mm}.sm+.sm{margin-top:11mm}.sm th,.sm td{border:1px solid #777;padding:0 2mm;height:6.8mm;font-size:12px;text-align:center;vertical-align:middle}.sm .l{text-align:left}' +
    '.sm thead th{background:#f1e6e8;border-color:#444;font-size:10px;height:6.4mm}.sm thead tr.cb th{background:#6d1f2e;border-color:#6d1f2e;color:#fff;letter-spacing:.02em}.sm thead tr.cb th.r{text-align:center;font-weight:400;white-space:nowrap}' +
    '.sm td.e{font-weight:700}.sm td.t{font-weight:700;background:#faf5f6}.sm tr.dy td{height:5.8mm;color:#fff;font-size:8.5px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;text-align:left}.sm tr.dy.d1 td{background:#1f4e79;border-color:#1f4e79}.sm tr.dy.d2 td{background:#1b6b4a;border-color:#1b6b4a}.sm tr.r1 td{background:#eaf1f9}.sm tr.r1 td.t{background:#d3e2f3}.sm tr.r2 td{background:#e9f5ed}.sm tr.r2 td.t{background:#cfe9d8}' +
    '.sm tfoot td{background:#f1e6e8;border-color:#444;font-weight:700}' +
    '.nt{margin-top:2.6mm;font-size:9px;line-height:1.45;color:#555}' +
    '.sg{display:flex;gap:10mm;margin-top:auto;padding-top:3mm;font-size:8px;color:#444}.sg div{flex:1;border-top:1px solid #333;padding-top:1mm}.pf{display:flex;justify-content:space-between;font-size:7.5px;color:#666;margin-top:5mm}' +
    '*{scrollbar-width:none;-ms-overflow-style:none}*::-webkit-scrollbar{display:none;width:0;height:0}@media screen{html{background:#d9d2d4}body{padding:22px 0 0}.pg{margin:0 auto 14px;box-shadow:0 8px 24px -10px rgba(18,5,9,.55)}}';
  function zrSumDoc(sd) {
    if (!sd.all) zrSide('svl', sd.cats.map(function (c) { var a = [0, 0]; c.rows.forEach(function (r) { if (r.day === 1 || r.day === 2) a[r.day - 1]++; }); return a; }));   // rows per day for each table, so the refresh skeleton has the same shape
    var crest = P.SD_CREST || crest_();
    var head = '<div class="hd">' + (crest ? '<img src="' + esc(crest) + '" alt="">' : '') + '<div><div class="org">Oyo State Civil / Public Service</div><div class="ttl">2026 Compulsory Confirmation Examination</div><div class="sub">' + (sd.all ? 'OVERALL' : 'ZONAL') + ' RETURN &middot; SCRIPTS COLLECTED</div></div></div>';
    var strip = '<table class="st"><colgroup><col style="width:34%"><col style="width:26%"><col style="width:40%"></colgroup><tbody><tr><td class="cat"><span class="k">Zone</span><span class="v">' + esc(sd.zn) + '</span></td><td><span class="k">Confirmed candidates</span><span class="v">' + N(sd.zc) + '</span></td><td><span class="k">Exam dates</span><span class="v">' + esc(sd.dates) + '</span></td></tr></tbody></table>';
    var tabs = sd.cats.map(function (c) {
      var rows = '', day = 0;
      c.rows.forEach(function (r) {
        if (r.day !== day) { day = r.day; rows += '<tr class="dy d' + day + '"><td colspan="4">' + esc(zrDayLbl(day)) + '</td></tr>'; }
        rows += '<tr class="r' + day + '"><td class="l">' + esc(r.name) + '</td><td>' + zrFig(r.o) + '</td><td>' + zrFig(r.s) + '</td><td class="t">' + zrFig(zrSumTot(r)) + '</td></tr>';
      });
      return '<table class="sm"><colgroup><col style="width:40%"><col style="width:20%"><col style="width:20%"><col style="width:20%"></colgroup><thead><tr class="cb"><th colspan="3" class="l">' + esc(c.name.toUpperCase()) + ' STAFF</th><th class="r">' + N(c.n) + ' candidates' + '</th></tr><tr><th class="l">Subject</th><th>Officers</th><th>Sub-Officers</th><th>Total</th></tr></thead><tbody>' + rows +
        '</tbody></table>';
    }).join('');
    var notes = '';
    var page = '<section class="pg">' + head + strip + tabs + notes + '<div class="sg"><div>Prepared by (Name &amp; Signature)</div><div>Checked by (Name &amp; Signature)</div><div>Date</div></div></section>';
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Scripts collected</title><style>' + ZRSBASE + '</style></head><body>' + page + '<div id="pvSp" style="height:0"></div><script>' + ZRFIT.replace('W=1123', 'W=794').replace('zrClose:1', sd.all ? 'rsClose:1' : 'zrClose:1') + '<' + '/script></body></html>';
  }
  var ZRPERPG = 11;   // schools to a page (two rows each: Officers, Sub-Officers)
  function zrFmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function zrFile(plan) {   // "Zonal Return Sheet - Eruwa Zone Mainstream.pdf": the desk's one naming rule, "<Kind> - <Name>", the same as the slips
    var zn = zrZn(plan.zone); if (plan.zone && !/\bzone\b/i.test(zn)) zn += ' Zone';
    var nm = zn + ' ' + zrCatName(plan.cat);
    try { if (typeof P.sdFileName === 'function') return P.sdFileName('Zonal Return Sheet', nm, 'pdf', 'Zone'); } catch (e) {}
    return nm.replace(/[\\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() + ' - Zonal Return Sheet.pdf';
  }
  function rsPapers() {   // the 9 subjects, Mainstream and Local Government together, in timetable order (PSR and LGSR are two rows, English is one, Common Law / Local Legislation is one)
    var out = [], seen = {};
    ZRP.forEach(function (p) {
      if (p[1] === 'Common Law' && p[2] === 'Local Legislation') { out.push({ name: 'Common Law / Local Leg.', keys: [subKey(p[3]), subKey(p[4])], day: p[0] + 1 }); return; }   // one subject for both staff categories
      [[p[1], p[3]], [p[2], p[4]]].forEach(function (c) { var k = subKey(c[1]); if (seen[k]) return; seen[k] = 1; out.push({ name: c[0], keys: [k], day: p[0] + 1 }); });
    });
    return out;
  }
  function rsDoc(sd) {   // one table, one row per paper (grouped by exam day, like the score sheets), the total scripts collected
    var crest = P.SD_CREST || crest_();
    var head = '<div class="hd">' + (crest ? '<img src="' + esc(crest) + '" alt="">' : '') + '<div><div class="org">Oyo State Civil / Public Service</div><div class="ttl">2026 Compulsory Confirmation Examination</div><div class="sub">OVERALL RETURN &middot; SCRIPTS COLLECTED</div></div></div>';
    var strip = '<table class="st"><colgroup><col style="width:34%"><col style="width:26%"><col style="width:40%"></colgroup><tbody><tr><td class="cat"><span class="k">Zone</span><span class="v">' + esc(sd.zn) + '</span></td><td><span class="k">Confirmed candidates</span><span class="v">' + N(sd.zc) + '</span></td><td><span class="k">Exam dates</span><span class="v">' + esc(sd.dates) + '</span></td></tr></tbody></table>';
    var rows = '', day = 0;
    sd.rows.forEach(function (r) {
      if (r.day !== day) { day = r.day; rows += '<tr class="dy d' + day + '"><td colspan="3">' + esc(zrDayLbl(day)) + '</td></tr>'; }
      rows += '<tr class="r' + day + '"><td class="l">' + esc(r.name) + '</td><td class="e">' + N(r.e) + '</td><td class="t">' + (r.t === null ? '' : zrFig(r.t)) + '</td></tr>';
    });
    var tab = '<table class="sm"><colgroup><col style="width:52%"><col style="width:24%"><col style="width:24%"></colgroup><thead><tr class="cb"><th class="l">ALL ZONES &middot; ALL STAFF</th><th class="r" colspan="2">' + N(sd.zc) + ' candidates</th></tr><tr><th class="l">Subject</th><th>Confirmed candidates</th><th>Scripts collected</th></tr></thead><tbody>' + rows +
      '</tbody></table>';
    var page = '<section class="pg">' + head + strip + tab + '<div class="sg"><div>Prepared by (Name &amp; Signature)</div><div>Checked by (Name &amp; Signature)</div><div>Date</div></div></section>';
    return '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Overall return sheet</title><style>' + ZRSBASE + '</style></head><body>' + page + '<div id="pvSp" style="height:0"></div><script>' + ZRFIT.replace('W=1123', 'W=794').replace('zrClose:1', 'rsClose:1') + '<' + '/script></body></html>';
  }
  function rsNotes(sd) {
    var n = ['Figures are the scripts recorded as submitted on the zonal return sheets, added up over all zones, both staff categories and both cadres.'];
    if (sd.dash) n.push('A blank means no figure has been recorded yet for that paper; it is not a zero.');
    n.push('Zones with figures recorded: ' + sd.hasFig + ' of ' + sd.nz + '.');
    return n;
  }
  // skeleton: the real sidebar and the real sheet drawn with stand-in figures, words hidden, so nothing moves when the register arrives
  function rsSkWrap(doc, root) {   // put each run of text in a span, so each gets its own bar
    var w = doc.createTreeWalker(root, 4), list = [], n;
    while ((n = w.nextNode())) if (n.nodeValue.trim() && !n.parentNode.closest('.sx, .zr-back, .zr-nav, .zr-c, .zr-sw, .zr-sdl, .zr-dl, i')) list.push(n);
    list.forEach(function (t) { var x = doc.createElement('span'); x.className = 'sx'; t.parentNode.replaceChild(x, t); x.appendChild(t); });
  }
  function rsSkOff() {
    var ov = g('rsOv'); if (!ov.classList.contains('sk')) return;
    ov.classList.remove('sk'); ov.removeAttribute('aria-busy');
    Array.prototype.forEach.call(ov.querySelectorAll('.sx'), function (x) { var p = x.parentNode; p.replaceChild(x.firstChild, x); p.normalize(); });
  }
  function rsSkData() {
    var rows = rsPapers().map(function (p) { return { day: p.day, name: p.name, o: 1000, s: 1000, e: 10000, t: 10000 }; });
    return { zn: 'All Zones', zc: 10000, dates: '27 & 28 November 2026', rows: rows, hasFig: 0, nz: 0, dash: false };
  }
  function rsSkOn() {
    var ov = g('rsOv'), sd = rsSkData(), day = 0, t = '', fr = g('rsFr');
    ov.classList.add('sk'); ov.setAttribute('aria-busy', 'true');
    g('rsSub').innerHTML = '<span class="zc"><b>10,000</b> Confirmed</span><i>|</i><span class="zr_"><b>10,000</b> Registered</span>';
    g('rsCats').innerHTML = ['Mainstream', 'Local Government'].map(function (c) { return '<button type="button" class="zr-c" disabled><span>' + c + '</span><small>10,000</small></button>'; }).join('');
    sd.rows.forEach(function (r) { if (r.day !== day) { day = r.day; t += '<tr class="dg"><td colspan="3">Day ' + day + '</td></tr>'; } t += '<tr><td>' + esc(r.name === 'Common Law / Local Leg.' ? 'Com. Law / Local Leg.' : r.name) + '</td><td><b>1,000</b></td><td class="sc"><b>1,000</b></td></tr>'; });
    g('rsTb').innerHTML = t; g('rsSm').hidden = false; g('rsSdl').disabled = true; g('rsPrint').disabled = true; g('rsNone').hidden = true; fr.hidden = false;
    rsSkWrap(document, ov.querySelector('.zr-side'));
    fr.srcdoc = rsDoc(sd).replace('</head>', '<style>.sx,.pg img{animation:k 1.4s linear infinite}.sx{color:transparent!important;border-radius:3px;background:linear-gradient(90deg,#f1e8ea 25%,#f9f4f5 50%,#f1e8ea 75%) 0 0/200% 100%}.pg img{filter:brightness(0);opacity:.08}.pg *{color:transparent!important;border-color:#eadfe2!important}.pg th,.pg td,.pg tr{background-color:transparent!important}@keyframes k{to{background-position:-200% 0}}@media(prefers-reduced-motion:reduce){.sx,.pg img{animation:none}}</style></head>')
      .replace('<div id="pvSp"', '<script>(' + String(rsSkWrap) + ')(document, document.querySelector(".pg"));<' + '/script><div id="pvSp"');
  }
