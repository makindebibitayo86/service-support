// Print page helpers: centre lists, subjects, days and their files.
// Loaded by pages/print.js before its main program. Nothing here may use a variable that lives inside that program.

  var STLAB = { '': 'All', m: 'Mainstream', l: 'Local Govt' };
  // ── subject picker: a list is only ever printed for one chosen subject, and only candidates registered for it are on it ──
  function subKey(v) { return String(v).replace(/\s+/g, ' ').trim().toLowerCase(); }
  // Subjects. Mainstream and Local Govt candidates are two separate sets: 4 papers are common to both, 3 belong only to Mainstream, 3 only to Local Govt.
  //   Common:        Use of English Language | Public Service Commission Regulations, 1978 | Computer Appreciation Test | General Paper
  //   Mainstream:    Public Service Rules (Vol.I) 2013 | Financial Regulations 2013 (PSR Vol. II) | Common Law
  //   Local Govt:    Local Government Staff Regulations | Financial Memoranda | Local Legislation
  // Common Law and Local Legislation are TWO subjects, though the register often writes them in one cell as "Common Law / Local Legislation":
  // for a Mainstream candidate that cell means Common Law, for a Local Govt candidate it means Local Legislation.
  // The same paper is also worded differently for Officer and Sub-Officer cadre (e.g. "Public Service Rules (Vol.I) 2013" and "(Vol.I)"): both map to one subject here.
  var NOSUBJ = '__none', NOSUBJL = 'No subject recorded';
  var CANON = [   // [pattern, label, staff the paper belongs to: m = Mainstream, l = Local Govt, '' = both]
    [/financial\s+reg/i, 'Financial Regulations 2013 (PSR Vol. II)', 'm'],
    [/financial\s+memo/i, 'Financial Memoranda', 'l'],
    [/public\s+service\s+rules|\bpsr\b/i, 'Public Service Rules (Vol.I) 2013', 'm'],
    [/commission/i, 'Public Service Commission Regulations, 1978', ''],
    [/english/i, 'Use of English Language', ''],
    [/general\s+paper/i, 'General Paper', ''],
    [/computer/i, 'Computer Appreciation Test', ''],
    [/local\s+gov(ernmen)?t\.?\s+staff|\blg\s+staff/i, 'Local Government Staff Regulations', 'l']
  ];
  function canonOne(v) {   // one subject cell -> { label, st }; never drops a subject it does not recognise
    var cl = /common\s+law/i.test(v), ll = /local\s+legislation/i.test(v);
    if (cl && ll) return { amb: true };
    if (cl) return { label: 'Common Law', st: 'm' };
    if (ll) return { label: 'Local Legislation', st: 'l' };
    for (var c = 0; c < CANON.length; c++) if (CANON[c][0].test(v)) return { label: CANON[c][1], st: CANON[c][2] };
    return { label: String(v).replace(/\s+/g, ' ').trim(), st: '' };
  }
  function resolveSubs(raw, staff) {
    var out = [], seen = {}, hasM = 0, hasL = 0, amb = 0;
    var add = function (lab) { var k = subKey(lab); if (k && !seen[k]) { seen[k] = 1; out.push(lab); } };
    raw.forEach(function (v) {
      var o = canonOne(v);
      if (o.amb) { amb++; return; }
      if (o.st === 'm') hasM = 1; else if (o.st === 'l') hasL = 1;
      add(o.label);
    });
    if (amb) {   // the combined "Common Law / Local Legislation" cell: decided by the candidate's staff category
      var s = staff || (hasL && !hasM ? 'l' : hasM && !hasL ? 'm' : '');   // staff column blank: read it from the other papers
      if (s === 'm') add('Common Law'); else if (s === 'l') add('Local Legislation');
      else { add('Common Law'); add('Local Legislation'); }   // cannot tell: list under both, so nobody is left off a sheet
    }
    return { labels: out, amb: amb };
  }
  function paperStaff(lab) { var k = subKey(lab); if (k === 'common law') return 'm'; if (k === 'local legislation') return 'l'; for (var c = 0; c < CANON.length; c++) if (subKey(CANON[c][1]) === k) return CANON[c][2]; return ''; }
  function knownPaper(lab) { var k = subKey(lab); if (k === 'common law' || k === 'local legislation') return true; for (var c = 0; c < CANON.length; c++) if (subKey(CANON[c][1]) === k) return true; return false; }
  // The subject text must never run under the count pill. The field is not resized: the text area stops where the pill starts, and
  // when the full title does not fit in what is left, the box shows the first letters of its words instead (Local Government Staff Regulations -> LGSR).
  // Only the display changes: SUBJK / SUBJL (and so the search, the printed sheet and the log) keep the full title, which is also the tooltip.
  var SJSHORT = {   // the short form shown when the full title would run under the count pill
    'use of english language': 'Use of English',
    'public service commission regulations, 1978': 'PSCR, 1978',
    'computer appreciation test': 'Computer Appreciation',
    'general paper': 'General Paper',
    'public service rules (vol.i) 2013': 'PSR (Vol. I)',
    'financial regulations 2013 (psr vol. ii)': 'Fin. Reg. (Vol. II)',
    'common law': 'Common Law',
    'local government staff regulations': 'LGSR',
    'financial memoranda': 'Fin. Memoranda',
    'local legislation': 'Local Legislation'
  };
  function sjAbbr(s, k) {   // first letters of the first k shortenable words, the rest stay as written; k omitted = every word
    var out = [], prev = false, n = 0;   // prev: the last piece was bare initials, so the next bare initials join it (L G S -> LGS)
    String(s).split(/\s+/).filter(Boolean).forEach(function (t) {
      var m = t.match(/^([^A-Za-z0-9]*)(.*?)([^A-Za-z0-9]*)$/), core = m[2], op = m[1].indexOf('(') > -1 ? '(' : '', cp = m[3].indexOf(')') > -1 ? ')' : '';
      var parts = core ? core.split(/[.\/\-]+/).filter(Boolean).map(function (p) { return (/\d/.test(p) || (p.length > 1 && p === p.toUpperCase())) ? p : p.charAt(0).toUpperCase(); }) : [];
      var piece = parts.join('');
      if (!core || piece === core || (k !== undefined && n >= k)) { out.push(t); prev = false; return; }   // numbers, acronyms and words beyond k stay whole
      n++;
      var bare = !op && !cp && piece.length === parts.length;   // initials only, no number, no acronym, no bracket
      if (bare && prev) out[out.length - 1] += piece; else out.push(op + piece + cp);
      prev = bare;
    });
    return out.join(' ');
  }
  function sjCount(s) { var n = 0; String(s).split(/\s+/).forEach(function (t) { var c = (t.match(/^[^A-Za-z0-9]*(.*?)[^A-Za-z0-9]*$/) || [])[1]; if (c && sjAbbr(c, 1) !== c) n++; }); return n; }
  // ── 2b · zone attendance lists ──
  // Every zone is listed as four separate lists: Mainstream (Officer), Local Government Staff (Officer), Mainstream (Sub-Officer) and
  // Local Government Staff (Sub-Officer). Officer or Sub-officer is decided exactly as everywhere else on this page (kindOf: 7 papers =
  // Officer, 5 papers = Sub-officer, a resit by its Exam Cadre Type). A confirmed candidate whose staff category or type cannot be told is
  // never dropped: they go on a fifth list, "Not classified", printed last. Lists are always shown in a preview first and printed from there.
  var ZLG = [
    { k: 'mo', t: 'Mainstream (Officer)', m: ['mo'] },
    { k: 'lo', t: 'Local Government Staff (Officer)', m: ['lo'] },
    { k: 'ms', t: 'Mainstream (Sub-Officer)', m: ['ms'] },
    { k: 'ls', t: 'Local Government Staff (Sub-Officer)', m: ['ls'] }
  ], ZLU = { k: 'un', t: 'Not classified', m: ['un'] },
  // "All" in the side panel is one combined list per cadre (Mainstream and Local Government together), titled "All Staff"
  ZLA = [
    { k: 'ao', t: 'All Staff (Officer)', m: ['mo', 'lo'] },
    { k: 'as', t: 'All Staff (Sub-Officer)', m: ['ms', 'ls'] }
  ];
  var RPS = 20;   // candidates per A4 LANDSCAPE school sheet (taller rows, so there is room to write)
  var RPP = 25;   // candidates per A4 landscape sheet; every row has a fixed height (two lines at most), so the preview and the printout break at the same place
  function zlProper(v) { return String(v == null ? '' : v).trim().toLowerCase().replace(/\b\w/g, function (c) { return c.toUpperCase(); }); }
  function zlZn(s) { return s.z === '*' ? 'All zones' : (s.z || 'No zone assigned'); }
  // the printed sheet: A4 landscape, one list per run of sheets, heading, zone / list strip, the table, then the footer with the page number
  var ZW = [10, 45, 28, 26, 10, 28, 33, 13, 37, 28];   // column widths (relative); Signature is the last one
  var ZH = ['S/N', 'Candidate Name', 'Exam Number', 'Payment Reference', 'Gender', 'Cadre/Designation', 'MDA', 'No. of Subjects', 'Examination Centre', 'Signature'];
  var ZLCSS = '@page{size:A4 landscape;margin:0}html,body{margin:0;padding:0}' +
    '.pg{width:297mm;height:209mm;padding:7mm 10mm 5mm;display:flex;flex-direction:column;break-after:page;overflow:hidden;background:#fff}.pg:last-child{break-after:auto}' +
    '.hd{padding-bottom:1.6mm;margin-bottom:2mm}.hd{justify-content:center;gap:3.5mm}.hd>div{flex:0 0 auto}.hd img{width:12mm;height:12mm}.hd>span{display:none}.org{font-size:8.5px}.ttl{font-size:14px;margin:1px 0}.hd .sub{font-size:10px}' +
    '.st{table-layout:fixed;margin:0 0 2mm}.st td{border:1px solid #666;padding:.9mm 2.2mm 1.1mm;vertical-align:top}.st .k{display:block;font-size:6.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6d1f2e}' +
    '.st .v{display:block;font-size:11px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.st td.cat{background:#f1e6e8}' +
    '.lt{table-layout:fixed}.lt th{border:1px solid #444;background:#f1e6e8;padding:0 1.2mm;height:8mm;font-size:7.5px;text-align:left;line-height:1.1;vertical-align:middle}' +
    '.lt td{border:1px solid #777;padding:0 1.2mm;height:6.1mm;font-size:8px;line-height:1.1;vertical-align:middle;overflow:hidden}' +
    '.lt .c2{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;overflow-wrap:anywhere}' +
    '.lt th.n,.lt td.n{text-align:center;padding:0 .6mm}.lt tbody tr:nth-child(even) td{background:#faf5f6}' +
    '.pf{margin-top:auto;display:flex;justify-content:space-between;gap:10mm;padding-top:1.5mm;font-size:7.5px;color:#666}';
  var ZLPV = '*{scrollbar-width:none;-ms-overflow-style:none}*::-webkit-scrollbar{display:none;width:0;height:0}@media screen{html{background:#d9d2d4}body{padding:22px 0 0}.pg{margin:0 auto 14px;box-shadow:0 8px 24px -10px rgba(18,5,9,.55);content-visibility:auto}}';
  var ZLPVJS = '(function(){var b=document.body,W=1123;function fit(){var w=document.documentElement.clientWidth,z=Math.min(1,(w-40)/W);b.style.zoom=z>.2?z:.2}fit();addEventListener("resize",fit);' +
    'addEventListener("message",function(e){var d=e.data;if(d&&d.go){var el=document.getElementById(d.go);if(el)el.scrollIntoView({block:"start"})}});' +
    'addEventListener("keydown",function(e){if(e.key==="Escape")parent.postMessage({pvClose:1},"*")})})();';
  // the timetable: each day lists its papers in order, and the candidate signs against the paper they are sitting. [short name, time]
  var SDAYS = {
    '1': { t: 'Day 1', w: 'Friday', d: 'Friday, 27 November 2026', papers: [['PSR / LGSR', '8:30 - 10:30 a.m.', 'PSR', 'LGSR'], ['English', '10:40 a.m. - 12:40 p.m.'], ['Computer App.', '2:20 - 4:20 p.m.']] },
    '2': { t: 'Day 2', w: 'Saturday', d: 'Saturday, 28 November 2026', papers: [['Common Law / Local Leg.', '8:30 - 10:30 a.m.', 'Common Law', 'Local Legislation'], ['PSCR', '10:40 a.m. - 12:40 p.m.', null, null, 'o'], ['General Paper', '1:00 - 3:00 p.m.'], ['Fin. Reg. / Fin. Memo', '3:00 - 5:00 p.m.', 'Fin. Reg.', 'Fin. Memo']] }
  };
  function dayFor(d, cat, cad, keep) {   // Mainstream and Local Government sit different papers in some slots: a single-category sheet names only its own paper (PSR or LGSR, never both); the combined "All" sheet keeps both names
    return { t: d.t, w: d.w, d: d.d, papers: d.papers.filter(function (p) { return !p[4] || p[4] === cad || (keep && keep(p)); }).map(function (p) { return [cad === 's' && p[0].indexOf('Common Law') === 0 ? 'Com. Law/Local Leg.' : cat === 'm' ? p[2] || p[0] : cat === 'l' ? p[3] || p[0] : p[0], p[1]]; }) };
  }
  function zlCfg(sig, zc, sch) {   // headings and relative widths; the Zone column only appears when every zone is listed together. c = the centred columns. sch = the day of a school sheet: S/N, name and exam number are written by the candidate, then one signature column per paper that day
    if (sch) { var sh = ['S/N', 'Candidate Name', 'Exam Number'], sw = [5, 32, 20], ss = ['', '', '']; if (sig) { sch.papers.forEach(function (p) { sh.push(p[0]); ss.push(p[1]); sw.push(43 / (sch.papers.length + 1)); }); sh.push('Sign Out'); ss.push(''); sw.push(43 / (sch.papers.length + 1)); } return { h: sh, w: sw, s: ss, c: [0], sg: 3 }; }
    var h = ZH.slice(0, 9), w = ZW.slice(0, 9);
    if (zc) { h.splice(8, 0, 'Zone'); w.splice(8, 0, 22); }
    if (sig) { h.push(ZH[9]); w.push(ZW[9]); }
    return { h: h, w: w, c: [0, 7] };
  }
  function zlHeadRow(sig, zc, sch) {
    var f = zlCfg(sig, zc, sch), cols = f.h.length, tot = 0, i, cg = '', th = '';
    for (i = 0; i < cols; i++) tot += f.w[i];
    for (i = 0; i < cols; i++) { cg += '<col style="width:' + (f.w[i] / tot * 100).toFixed(3) + '%">'; th += '<th' + (f.c.indexOf(i) > -1 ? ' class="n"' : f.sg && i >= f.sg ? ' class="sg"' : '') + '>' + f.h[i] + (f.s && f.s[i] ? '<span class="ts">' + f.s[i] + '</span>' : '') + (f.sg && i >= f.sg && f.h[i] !== 'Sign Out' ? '<span class="ts sgn">Sign In</span>' : '') + '</th>'; }
    return '<colgroup>' + cg + '</colgroup><thead><tr>' + th + '</tr></thead>';
  }
  function zlStrip(s, k, from, to, dash) {   // the strip under the heading: [label, value, shaded, width %]. A zone list: Zone, List, Candidates, Sheet
    var sh = ['Sheet ' + (k + 1) + ' of ' + s.np, 'S/N ' + (from + 1) + dash + to];
    if (s.ctr) return [['School', s.ctr, 0, 34], ['Zone', s.zn || '', 0, 15], ['List', s.cg.t, 1, 23], ['Candidates', N(s.idx.length), 0, 11], [sh[0], sh[1], 0, 17]];   // one school's records list: the school leads the strip
    return [['Zone', zlZn(s), 0, 27], ['List', s.cg.t, 1, 37], ['Candidates', N(s.idx.length), 0, 12], [sh[0], sh[1], 0, 24]];
  }
  function schRows(nm, pl, lt, cnt, req) { return [[['School', nm, 0, 50], ['Candidates', cnt, 0, 14], ['Sheet no.', 'of ' + req + (req === '1' ? ' Attendance Sheet' : ' Attendance Sheets'), 0, 36, 1]], [['Day', pl, 0, 55], ['List', lt, 1, 45]]]; }   // the school sheet's strip is two rows, to keep the labels readable
  function zlStripRows(s, k, from, to, dash) {
    if (!s.sch) return [zlStrip(s, k, from, to, dash)];
    return schRows(s.sch.nm, s.sch.pl, s.sch.lt, N(s.idx.length), N(Math.ceil(s.idx.length / (s.rpp || RPS))));
  }
  function zlStripHtml(rows) {
    return rows.map(function (sc, ri) {
      return '<table class="st' + (ri < rows.length - 1 ? ' sa' : '') + '"><colgroup>' + sc.map(function (c) { return '<col style="width:' + c[3] + '%">'; }).join('') + '</colgroup><tbody><tr>' +
        sc.map(function (c) { return '<td' + (c[2] ? ' class="cat"' : '') + '><span class="k">' + esc(c[0]) + '</span><span class="v">' + (c[4] ? '<i class="bl"></i>' + esc(c[1]) : c[1] === '' ? '&nbsp;' : esc(c[1])) + '</span></td>'; }).join('') + '</tr></tbody></table>';
    }).join('');
  }
  function zlBlankRow(n, sig, ns) { return '<tr><td class="n">' + n + '</td><td></td><td></td>' + (sig ? new Array(ns + 2).join('<td></td>') : '') + '</tr>'; }   // school sheet: the S/N only
  var SCCSS = '.st.sa{margin-bottom:-1px}.st .v .bl{display:inline-block;width:13mm;height:1em;margin-right:2mm;border-bottom:1px solid #333;vertical-align:baseline}.st .v{font-size:12px}' +
    '.lt th{height:12mm;font-size:9px;line-height:1.2}.lt th.sg{text-align:center}.lt th .ts{display:block;margin-top:3px;font-size:7.5px;font-weight:400;line-height:1.2;color:#555}.lt th .ts.sgn{margin-top:3px;font-size:6.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6d1f2e}.lt td{height:7.4mm;font-size:11px}.lt tbody tr:nth-child(even) td{background:#fff}';
  function zlPvJs(sch) { return ZLPVJS; }
  function zlRecs(plan) { return plan.secs[0] && plan.secs[0].xname === 'Candidate Records' || !plan.sch && !(plan.secs[0] && plan.secs[0].ctr); }   // the zone preview lists candidate records; the school's blank sign-in sheets stay attendance lists, but its Records list is candidate records too
  var CATS = [['m', 'Mainstream'], ['l', 'Local Government']], CADS = [['o', 'Officers'], ['s', 'Sub-Officers']];   // no "All" here: one cadre is always selected
  function zlSeg(el, opts, cur, count) {
    el.innerHTML = opts.map(function (o) { var n = count(o[0]); return '<button type="button" class="pv-o' + (o[0] === cur ? ' on' : '') + '" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '"' + (n ? '' : ' disabled') + '><span>' + o[1] + '</span><small>' + N(n) + '</small></button>'; }).join('');
  }
  function zlTxt(v) { return String(v == null ? '' : v).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\x20-\xff]/g, '?'); }   // the PDF's built-in font has no accents or dots-below: they are dropped, the letters stay
  var CEN_K = ['n', 'm', 'mo', 'ms', 'l', 'lo', 'ls'];
  var CEN_SPLIT = ['Mainstream', 'Mainstream Officers', 'Mainstream Sub-Officers', 'Local Govt', 'Local Govt Officers', 'Local Govt Sub-Officers'];
  function centresFile(zd, ext) {   // "All Zones-Exam-Centres.pdf" (one zone's name when only one zone exists)
    var z = zd.length === 1 ? zd[0].name : 'All Zones';
    return (z.replace(/[\\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim() || 'All Zones') + '-Exam-Centres.' + ext;
  }
  function dlCentresXls(zd) {   // a Summary sheet, then one sheet per zone
    if (!P.XLSX) { alert('The Excel library has not loaded. Check the internet connection and try again.'); return; }
    var wb = P.XLSX.utils.book_new(), used = {};
    var add = function (aoa, name, cols) {
      var base = name.replace(/[\\\/?*\[\]:]/g, '').slice(0, 28) || 'Zone', nm = base, c = 1;
      while (used[nm.toLowerCase()]) nm = base.slice(0, 26) + ' ' + (++c);
      used[nm.toLowerCase()] = 1;
      var ws = P.XLSX.utils.aoa_to_sheet(aoa); ws['!cols'] = cols.map(function (w) { return { wch: w }; });
      ws['!merges'] = [{ s: { r: 0, c: 0 }, e: { r: 0, c: cols.length - 1 } }];
      P.XLSX.utils.book_append_sheet(wb, ws, nm);
    };
    var sum = [['Exam centres by zone - confirmed candidates'], ['S/N', 'Zone', 'Exam centres', 'Confirmed candidates'].concat(CEN_SPLIT)], T = { c: 0, n: 0, m: 0, mo: 0, ms: 0, l: 0, lo: 0, ls: 0 };
    zd.forEach(function (z, zi) { sum.push([zi + 1, z.name, z.rows.length, z.n, z.m, z.mo, z.ms, z.l, z.lo, z.ls]); T.c += z.rows.length; CEN_K.forEach(function (k) { T[k] += z[k]; }); });
    sum.push(['', 'Total', T.c, T.n, T.m, T.mo, T.ms, T.l, T.lo, T.ls]);
    add(sum, 'Summary', [6, 34, 14, 22, 14, 20, 24, 14, 20, 24]);
    zd.forEach(function (z) {
      var aoa = [[z.name + ' - exam centres'], ['S/N', 'Exam centre', 'Confirmed candidates'].concat(CEN_SPLIT, ['Pages'])];
      z.rows.forEach(function (r, k) { aoa.push([k + 1].concat(r)); });
      aoa.push(['', 'Total (' + z.rows.length + (z.rows.length === 1 ? ' centre)' : ' centres)'), z.n, z.m, z.mo, z.ms, z.l, z.lo, z.ls, z.p]);
      add(aoa, z.name, [6, 60, 22, 14, 20, 24, 14, 20, 24, 8]);
    });
    P.XLSX.writeFile(wb, centresFile(zd, 'xlsx'));
    logPrint('Downloaded exam centres by zone as Excel (' + N(zd.length) + ' zones)');
  }
  function dlCentresPdf(zd) {   // the letterhead on every page, a summary page, then each zone on its own page(s); landscape, to fit the Officers / Sub-officers columns
    var J = P.jspdf && P.jspdf.jsPDF;
    if (!J || !(new J()).autoTable) { alert('The PDF library has not loaded. Check the internet connection and try again.'); return; }
    try {
      var doc = new J({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true }), W = 297, H = 210, M = 12, Y0 = 32.2, cur = [];
      var strip = function (cells) {   // [label, value, width %]
        var x = M, yy = 22.6, h = 8.2;
        cells.forEach(function (c) {
          var cw = c[2] / 100 * (W - 2 * M);
          doc.setDrawColor(102, 102, 102); doc.setLineWidth(0.2); doc.rect(x, yy, cw, h, 'S');
          doc.setFont('helvetica', 'bold'); doc.setFontSize(5); doc.setTextColor(109, 31, 46); doc.text(String(c[0]).toUpperCase(), x + 2, yy + 2.7);
          doc.setFontSize(8.3); doc.setTextColor(17, 17, 17); doc.text(doc.splitTextToSize(zlTxt(c[1]), cw - 4)[0] || '', x + 2, yy + 6.5);
          x += cw;
        });
      };
      var top = function () {
        doc.setFont('times', 'bold'); doc.setFontSize(10.5);
        var tw = doc.getTextWidth('2026 Compulsory Confirmation Examination'), gx = (W - (12 + 3.5 + tw)) / 2, cx = gx + 12 + 3.5 + tw / 2;
        if (P.SD_CREST) { try { doc.addImage(P.SD_CREST, 'PNG', gx, 7, 12, 11); } catch (e) {} }
        doc.setTextColor(109, 31, 46); doc.setFont('helvetica', 'bold'); doc.setFontSize(6.4); doc.text('OYO STATE CIVIL / PUBLIC SERVICE', cx, 10, { align: 'center', charSpace: 0.5 });
        doc.setTextColor(17, 17, 17); doc.setFont('times', 'bold'); doc.setFontSize(10.5); doc.text('2026 Compulsory Confirmation Examination', cx, 14.6, { align: 'center' });
        doc.setFont('helvetica', 'bold'); doc.setFontSize(7.5); doc.text('EXAM CENTRES BY ZONE', cx, 18.6, { align: 'center', charSpace: 0.4 });
        doc.setDrawColor(109, 31, 46); doc.setLineWidth(0.25); doc.line(M, 20.2, W - M, 20.2); doc.line(M, 20.9, W - M, 20.9);
        strip(cur);
      };
      var heads = function (lead, tail) {   // two header rows: the plain columns span both, Mainstream and Local Govt each sit over Total / Officers / Sub-officers
        var span = function (t) { return { content: t, rowSpan: 2 }; };
        return [lead.map(span).concat([{ content: 'Mainstream', colSpan: 3 }, { content: 'Local Govt', colSpan: 3 }], tail.map(span)), ['Total', 'Officers', 'Sub-officers', 'Total', 'Officers', 'Sub-officers']];
      };
      var table = function (head, body, cols) {
        doc.autoTable({
          startY: Y0, head: head, body: body, margin: { left: M, right: M, top: Y0, bottom: 14 }, tableWidth: W - 2 * M, theme: 'grid', rowPageBreak: 'avoid',
          styles: { font: 'helvetica', fontSize: 8.5, cellPadding: { top: 1.5, bottom: 1.5, left: 2, right: 2 }, lineColor: [119, 119, 119], lineWidth: 0.15, textColor: [17, 17, 17], valign: 'middle', overflow: 'linebreak' },
          headStyles: { fillColor: [241, 230, 232], textColor: [17, 17, 17], fontStyle: 'bold', lineColor: [68, 68, 68], fontSize: 8, valign: 'middle' },
          alternateRowStyles: { fillColor: [250, 245, 246] }, columnStyles: cols,
          didParseCell: function (d) {
            if (d.section === 'head') { if (d.cell.colSpan > 1) d.cell.styles.halign = 'center'; else if (cols[d.column.index] && cols[d.column.index].halign) d.cell.styles.halign = cols[d.column.index].halign; }
            if (d.section === 'body' && d.row.index === body.length - 1) { d.cell.styles.fontStyle = 'bold'; d.cell.styles.fillColor = [241, 230, 232]; }
          },
          didDrawPage: top
        });
      };
      var T = { c: 0, n: 0, m: 0, mo: 0, ms: 0, l: 0, lo: 0, ls: 0 }, sb = [], R = { halign: 'right' }, sub = Object.assign({ cellWidth: 25 }, R);
      zd.forEach(function (z, zi) { sb.push([String(zi + 1), zlTxt(z.name), N(z.rows.length), N(z.n), N(z.m), N(z.mo), N(z.ms), N(z.l), N(z.lo), N(z.ls)]); T.c += z.rows.length; CEN_K.forEach(function (k) { T[k] += z[k]; }); });
      sb.push(['', 'Total', N(T.c), N(T.n), N(T.m), N(T.mo), N(T.ms), N(T.l), N(T.lo), N(T.ls)]);
      cur = [['List', 'Exam centres by zone', 52], ['Zones', N(zd.length), 14], ['Exam centres', N(T.c), 16], ['Candidates', N(T.n), 18]];
      table(heads(['S/N', 'Zone', 'Exam centres', 'Confirmed candidates'], []), sb, { 0: { cellWidth: 12, halign: 'center' }, 1: { cellWidth: 'auto' }, 2: Object.assign({ cellWidth: 26 }, R), 3: Object.assign({ cellWidth: 32 }, R), 4: sub, 5: sub, 6: sub, 7: sub, 8: sub, 9: sub });
      zd.forEach(function (z) {
        doc.addPage();
        cur = [['Zone', z.name, 58], ['Exam centres', N(z.rows.length), 20], ['Candidates', N(z.n), 22]];
        var zb = z.rows.map(function (r, k) { return [String(k + 1), zlTxt(r[0])].concat(r.slice(1).map(N)); });
        zb.push(['', 'Total (' + z.rows.length + (z.rows.length === 1 ? ' centre)' : ' centres)'), N(z.n), N(z.m), N(z.mo), N(z.ms), N(z.l), N(z.lo), N(z.ls), N(z.p)]);
        table(heads(['S/N', 'Exam centre', 'Confirmed candidates'], ['Pages']), zb, { 0: { cellWidth: 12, halign: 'center' }, 1: { cellWidth: 'auto' }, 2: Object.assign({ cellWidth: 32 }, R), 3: sub, 4: sub, 5: sub, 6: sub, 7: sub, 8: sub, 9: Object.assign({ cellWidth: 14 }, R) });
      });
      var np = doc.getNumberOfPages();
      for (var p = 1; p <= np; p++) { doc.setPage(p); doc.setFont('helvetica', 'normal'); doc.setFontSize(6); doc.setTextColor(102, 102, 102); doc.text('Page ' + N(p) + ' of ' + N(np), W / 2, H - 6, { align: 'center' }); }
      doc.save(centresFile(zd, 'pdf'));
      logPrint('Downloaded exam centres by zone as PDF (' + N(zd.length) + ' zones)');
    } catch (e) { alert('The PDF could not be created: ' + (e && e.message ? e.message : e)); }
  }
  function paperLabel(key) {
    var all = [], i; CANON.forEach(function (c) { all.push(c[1]); }); all.push('Common Law', 'Local Legislation');
    for (i = 0; i < all.length; i++) if (subKey(all[i]) === key) return all[i];
    return key;
  }
