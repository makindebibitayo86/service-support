// Print page screen: the overall return sheet (#returnsheet).
// The main program in pages/print.js calls sdOverallReturnScreen(app) once. `app` is everything this screen reads from it:
// X (register records), D (loaded data, null when none), ZRV (typed script figures), zrZones, zrBuild, zrSumData, zrBothPdf.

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
    fr.srcdoc = rsDoc(sd).replace('</head>', '<style>.sx,.pg img{animation:k 1.4s linear infinite}.sx{color:transparent!important;border-radius:3px;background-color:#e9dde0;background-image:linear-gradient(100deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.9) 50%,rgba(255,255,255,0) 70%);background-size:200% 100%;background-repeat:no-repeat}.pg img{filter:brightness(0);opacity:.08}.pg *{color:transparent!important;border-color:#eadfe2!important}.pg th,.pg td,.pg tr{background-color:transparent!important}@keyframes k{0%{background-position:150% 0}100%{background-position:-50% 0}}</style></head>')
      .replace('<div id="pvSp"', '<script>(' + String(rsSkWrap) + ')(document, document.querySelector(".pg"));<' + '/script><div id="pvSp"');
  }

function sdOverallReturnScreen(app) {
  var zrZones = app.zrZones, zrBuild = app.zrBuild, zrSumData = app.zrSumData, zrBothPdf = app.zrBothPdf;
  var RSO = { ret: null };   // not RS: that name is the Report sort state
  function rsData() {   // all zones at once: the typed scripts-collected figures added up per paper, with no zone, staff category or cadre filter
    var zc = 0, zs = zrZones(), ps = rsPapers(), tot = {}, tco = {}, tcs = {}, exp = {}, hasFig = 0;
    app.X.forEach(function (x) { if (x.s === 'confirmed') zc++; });
    zs.forEach(function (o) {
      var any = false;
      ['m', 'l'].forEach(function (c) {
        var pl = zrBuild(o.z, c); pl.zone = o.z; pl.cat = c;
        pl.papers.forEach(function (p, pi) {
          pl.schools.forEach(function (s) { exp[p.key] = (exp[p.key] || 0) + s.e.o[pi] + s.e.s[pi]; ['o', 's'].forEach(function (ck) { var v = app.ZRV[zrKey(pl, s, ck, p)]; if (v !== undefined && v !== '') { tot[p.key] = (tot[p.key] || 0) + (+v); (ck === 'o' ? tco : tcs)[p.key] = ((ck === 'o' ? tco : tcs)[p.key] || 0) + (+v); any = true; } }); });
        });
      });
      if (any) hasFig++;
    });
    var rows = ps.map(function (p) { var t = null, o = null, s = null, e = 0; p.keys.forEach(function (k) { if (tot[k] !== undefined) t = (t || 0) + tot[k]; if (tco[k] !== undefined) o = (o || 0) + tco[k]; if (tcs[k] !== undefined) s = (s || 0) + tcs[k]; e += exp[k] || 0; }); return { day: p.day, name: p.name, e: e, o: o, s: s, t: t }; });
    var dash = rows.some(function (r) { return r.t === null; });
    var a1 = SDAYS['1'].d.split(', ').pop(), a2 = SDAYS['2'].d.split(', ').pop(), p1 = a1.split(' '), p2 = a2.split(' ');
    return { zn: 'All Zones', zc: zc, nz: zs.length, hasFig: hasFig, rows: rows, dash: dash, dates: p1.slice(1).join(' ') === p2.slice(1).join(' ') ? p1[0] + ' - ' + a2 : a1 + ' - ' + a2 };
  }
  function rsSumAll() {   // the zonal Scripts collected summary (Mainstream and Local Government tables), added up over every zone
    var zs = zrZones(), acc = {}, zc = 0, first = null;
    app.X.forEach(function (x) { if (x.s === 'confirmed') zc++; });
    zs.forEach(function (o) {
      var one = zrSumData(o.z); first = first || one;
      one.cats.forEach(function (c) {
        var a = acc[c.cat] || (acc[c.cat] = { cat: c.cat, name: c.name, n: 0, rows: c.rows.map(function (r) { return { day: r.day, name: r.name, o: null, s: null }; }), t: { o: 0, s: 0 }, dash: false });
        a.n += c.n;
        c.rows.forEach(function (r, i) { var q = a.rows[i]; if (r.o !== null) q.o = (q.o || 0) + r.o; if (r.s !== null) q.s = (q.s || 0) + r.s; });
      });
    });
    var cats = ['m', 'l'].filter(function (k) { return acc[k]; }).map(function (k) {
      var a = acc[k]; a.rows.forEach(function (r) { if (r.o === null || r.s === null) a.dash = true; a.t.o += r.o || 0; a.t.s += r.s || 0; }); return a;
    });
    return { all: true, zone: '', zn: 'All Zones', zc: zc, cats: cats, grand: cats.reduce(function (t, c) { return t + c.t.o + c.t.s; }, 0), dash: cats.some(function (c) { return c.dash; }), dates: first ? first.dates : '', when: first ? first.when : '' };
  }
  function rsUi() {   // Summary swaps the preview: overall return sheet <-> Scripts collected summary. The buttons say which one is on show
    var b = g('rsSdl'), p = g('rsPrint'), sv = !!RSO.sv;
    b.innerHTML = sv ? '<span class="arw arw-l" aria-hidden="true">&larr;</span> Back to sheet' : 'Summary';
    b.title = sv ? 'Back to the overall return sheet' : 'Show the scripts collected for all zones, Mainstream and Local Government, ready to download';
    b.setAttribute('aria-pressed', sv ? 'true' : 'false');
    p.innerHTML = '<span class="arw arw-d" aria-hidden="true">&#11015;</span> ' + (sv ? 'Download Scripts PDF' : 'Download PDF');
  }
  function rsFill() {
    rsSkOff();
    var sd = rsData(), none = !sd.zc, nm = 0, nl = 0;
    zrZones().forEach(function (o) { nm += o.m; nl += o.l; });
    g('rsSub').innerHTML = '<span class="zc"><b>' + N(sd.zc) + '</b> Confirmed</span><i>|</i><span class="zr_"><b>' + N(app.X.length) + '</b> Registered</span>';
    g('rsCats').innerHTML = [['Mainstream', nm], ['Local Government', nl]].map(function (c) { return '<button type="button" class="zr-c" disabled title="Both staff categories are added together on the overall sheet"><span>' + c[0] + '</span><small>' + N(c[1]) + '</small></button>'; }).join('');
    var day = 0, t = '', cell = function (v, c) { return v === null ? '<td class="na ' + c + '"></td>' : '<td class="' + c + '"><b>' + N(v) + '</b></td>'; };
    sd.rows.forEach(function (r) { if (r.day !== day) { day = r.day; t += '<tr class="dg"><td colspan="3">Day ' + day + '</td></tr>'; } t += '<tr><td>' + esc(r.name === 'Common Law / Local Leg.' ? 'Com. Law / Local Leg.' : r.name) + '</td>' + cell(r.o, '') + cell(r.s, 'sc') + '</tr>'; });
    g('rsTb').innerHTML = t;
    g('rsSm').hidden = none; g('rsSdl').disabled = none;
    g('rsNone').hidden = !none; g('rsFr').hidden = none; g('rsPrint').disabled = none; g('rsTime').textContent = ''; rsUi();
    g('rsFr').srcdoc = none ? '' : (RSO.sv ? zrSumDoc(rsSumAll()) : rsDoc(sd));
  }
  g('rsSdl').addEventListener('click', function () { RSO.sv = !RSO.sv; rsFill(); });
  function rsPdf() {   // the overall sheet as a PDF: one portrait page, one row per subject, total scripts collected (same look as the zonal Scripts collected PDF)
    var J = P.jspdf && P.jspdf.jsPDF;
    if (!J || !(new J()).autoTable) { alert('The PDF library has not loaded. Check the internet connection and try again.'); return; }
    var sd = rsData(); if (!sd.zc) return;
    var btn = g('rsPrint'), t0 = Date.now(); btn.disabled = true; g('rsTime').textContent = 'Preparing the PDF\u2026';
    setTimeout(function () {
      try {
        var doc = new J({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true }), W = 210, H = 297, M = 12, UW = W - 2 * M;
        doc.setFont('times', 'bold'); doc.setFontSize(10.5); var tw = doc.getTextWidth('2026 Compulsory Confirmation Examination'), gx = (W - (12 + 3.5 + tw)) / 2, cx = gx + 12 + 3.5 + tw / 2;
        if (P.SD_CREST) { try { doc.addImage(P.SD_CREST, 'PNG', gx, 12, 12, 11); } catch (e) {} }
        doc.setTextColor(109, 31, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(6.4); doc.text('OYO STATE CIVIL / PUBLIC SERVICE', cx, 15, { align: 'center', charSpace: 0.5 });
        doc.setTextColor(17, 17, 17); doc.setFont('times', 'bold'); doc.setFontSize(10.5); doc.text('2026 Compulsory Confirmation Examination', cx, 19.6, { align: 'center' });
        doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); doc.text('OVERALL RETURN \u00b7 SCRIPTS COLLECTED', cx, 23.6, { align: 'center', charSpace: 0.4 });
        doc.setDrawColor(109, 31, 46); doc.setLineWidth(0.25); doc.line(M, 25.2, W - M, 25.2); doc.line(M, 25.9, W - M, 25.9);
        var strip = [['Zone', sd.zn, 1, 34], ['Confirmed candidates', N(sd.zc), 0, 26], ['Exam dates', sd.dates, 0, 40]], x = M, y0 = 27.6, sh = 8.2;
        strip.forEach(function (c) {
          var cw = c[3] / 100 * UW;
          doc.setDrawColor(102, 102, 102); doc.setLineWidth(0.2);
          if (c[2]) { doc.setFillColor(241, 230, 232); doc.rect(x, y0, cw, sh, 'FD'); } else doc.rect(x, y0, cw, sh, 'S');
          doc.setFont('helvetica', 'bold'); doc.setFontSize(5); doc.setTextColor(109, 31, 46); doc.text(c[0].toUpperCase(), x + 2, y0 + 2.7);
          doc.setFontSize(8.3); doc.setTextColor(17, 17, 17); doc.text(doc.splitTextToSize(zlTxt(c[1]), cw - 4)[0] || '', x + 2, y0 + 6.5);
          x += cw;
        });
        var DCOL = { 1: [31, 78, 121], 2: [27, 107, 74] }, DROW = { 1: [234, 241, 249], 2: [233, 245, 237] }, DTOT = { 1: [211, 226, 243], 2: [207, 233, 216] };
        var body = [], day = 0;
        sd.rows.forEach(function (r) {
          if (r.day !== day) {
            day = r.day;
            body.push([{ content: zlTxt(zrDayLbl(day)).toUpperCase(), colSpan: 3, styles: { halign: 'left', fontStyle: 'bold', fontSize: 6.6, textColor: [255, 255, 255], fillColor: DCOL[day] || [109, 31, 46], lineColor: DCOL[day] || [109, 31, 46], minCellHeight: 5.8 } }]);
          }
          body.push([{ content: zlTxt(r.name), styles: { fillColor: DROW[day] || [255, 255, 255] } }, { content: N(r.e), styles: { fontStyle: 'bold', fillColor: DROW[day] || [255, 255, 255] } }, { content: r.t === null ? '' : N(r.t), styles: { fontStyle: 'bold', fillColor: DTOT[day] || [250, 245, 246] } }]);
        });
        doc.autoTable({
          startY: y0 + sh + 5,
          head: [[{ content: 'ALL ZONES \u00b7 ALL STAFF', styles: { halign: 'left' } }, { content: N(sd.zc) + ' candidates', colSpan: 2, styles: { halign: 'center', fontStyle: 'normal' } }],
            [{ content: 'Subject', styles: { halign: 'left' } }, 'Confirmed candidates', 'Scripts collected']],
          body: body,
          margin: { left: M, right: M, top: 0, bottom: 0 }, tableWidth: UW, theme: 'grid', pageBreak: 'avoid', rowPageBreak: 'avoid',
          styles: { font: 'helvetica', fontSize: 9, cellPadding: { top: 0.4, bottom: 0.4, left: 2, right: 2 }, lineColor: [119, 119, 119], lineWidth: 0.15, textColor: [17, 17, 17], valign: 'middle', minCellHeight: 6.8, halign: 'center' },
          headStyles: { fillColor: [241, 230, 232], textColor: [17, 17, 17], fontStyle: 'bold', fontSize: 7.5, minCellHeight: 6.4, lineColor: [68, 68, 68] },
          columnStyles: { 0: { cellWidth: 0.52 * UW, halign: 'left' }, 1: { cellWidth: 0.24 * UW }, 2: { cellWidth: 0.24 * UW } },
          didParseCell: function (d) { if (d.section === 'head' && d.row.index === 0) { d.cell.styles.fillColor = [109, 31, 46]; d.cell.styles.textColor = [255, 255, 255]; d.cell.styles.lineColor = [109, 31, 46]; } }
        });
        var bw = (UW - 20) / 3, sy = H - 12 - 4; doc.setDrawColor(51, 51, 51); doc.setLineWidth(0.2); doc.setFontSize(6); doc.setTextColor(68, 68, 68);
        ['Prepared by (Name & Signature)', 'Checked by (Name & Signature)', 'Date'].forEach(function (t, q) { var sx = M + q * (bw + 10); doc.line(sx, sy, sx + bw, sy); doc.text(t, sx, sy + 3.2); });
        var fn = 'All Zones - Scripts Collected.pdf'; try { if (typeof P.sdFileName === 'function') fn = P.sdFileName('Scripts Collected', 'All Zones', 'pdf', 'All Zones'); } catch (e) {}
        doc.save(fn);
        logPrint('Overall return sheet \u00b7 All Zones \u00b7 ' + N(sd.zc) + ' confirmed \u00b7 figures for ' + sd.hasFig + ' of ' + sd.nz + (sd.nz === 1 ? ' zone' : ' zones') + ' (PDF)');
        g('rsTime').textContent = 'Ready in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s';
      } catch (e) { g('rsTime').textContent = ''; alert('The PDF could not be created: ' + (e && e.message ? e.message : e)); }
      btn.disabled = false;
    }, 30);
  }
  g('rsPrint').addEventListener('click', function () { if (RSO.sv) zrBothPdf(rsSumAll()); else rsPdf(); });
  window.sdUndertakingSubjects = function () { var rows = []; try { rows = rsData().rows; } catch (e) { rows = rsPapers().map(function (p) { return { day: p.day, name: p.name, t: null }; }); } return rows.map(function (r) { var d = SDAYS[String(r.day)] || {}; return { name: r.name, day: r.day, dayLabel: d.t || 'Day ' + r.day, date: d.d || '', total: r.t }; }); };
  window.sdAllZonesReturn = function () { if (!app.D) return; RSO.ret = 'attendance'; RSO.sv = false; RSPRE = false; g('rsOv').hidden = false; rsFoot(true); g('rsOv').scrollTop = 0; rsFill(); try { if (P.sdRoute) P.sdRoute('returnsheet'); } catch (e) {} g('rsBack').focus(); };
  function rsClose() { RSO.ret = null; RSO.sv = false; var ov = g('rsOv'); if (!ov || ov.hidden) return; RSPRE = false; document.documentElement.classList.remove('rs-pre'); rsSkOff(); rsFoot(false); ov.hidden = true; g('rsFr').srcdoc = ''; try { if (P.sdRoute && P.location.hash === '#returnsheet') P.sdRoute(null); } catch (e) {} }
  window.sdRsSync = function (on) { if (!on) rsClose(); else if (g('rsOv').hidden && app.D) { RSO.ret = 'attendance'; window.sdAllZonesReturn(); } };
  // after a refresh on #returnsheet: the frame is up at once, the sheet follows when the register is back
  var RSPRE = false; try { RSPRE = P.location.hash === '#returnsheet'; } catch (e) {}
  if (RSPRE) { RSO.ret = 'attendance'; g('rsOv').hidden = false; rsSkOn(); setTimeout(function () { if (g('rsOv').classList.contains('sk')) rsClose(); }, 15000); }   // after a refresh: the skeleton is up at once; let go if the register never comes back
  function rsFoot(on) {
    var f = document.getElementById('slipFooter'), ov = g('rsOv'); if (!f) return;
    if (on && f.parentNode !== ov) { RSO.home = f.parentNode; RSO.css = f.style.cssText; f.style.margin = '0'; ov.appendChild(f); }
    else if (!on && f.parentNode === ov && RSO.home) { f.style.cssText = RSO.css; RSO.home.appendChild(f); }
  }
  g('rsOv').addEventListener('click', function (e) { if (!e.target.closest || !e.target.closest('#slipFooter')) return; if (e.target.closest('[data-go],[data-legal]')) rsClose(); else if (e.target.closest('[data-top]')) g('rsOv').scrollTop = 0; });
  function rsBackOut() { var r = RSO.ret; if (r && P.show) P.show(r); rsClose(); }
  g('rsBack').addEventListener('click', rsBackOut);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !g('rsOv').hidden) { e.preventDefault(); rsBackOut(); } });
  window.addEventListener('message', function (e) { if (e.data && e.data.rsClose && e.source === g('rsFr').contentWindow) rsBackOut(); });
  return { close: rsClose, waiting: function () { return RSPRE; } };   // waiting: opened after a refresh, register not back yet
}
