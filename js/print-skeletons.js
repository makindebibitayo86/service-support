// Refresh skeletons of the Print page. Loaded by pages/print.js just before the page body,
// so the first paint after a refresh is the right screen's skeleton and never the Report.

// a refresh on the overall return sheet: the Report under it is never painted
try { if (window.parent.location.hash === '#returnsheet') document.documentElement.className += ' rs-pre'; } catch (e) {}

(function(){   // a refresh on the score sheet: the whole skeleton (frame and blocks) is drawn here, before the page under it is parsed, so the first paint is the score sheet's own skeleton and never the Report's
  var g = function (i) { return document.getElementById(i); };
  function build(MSSAVE) {
    var h = (MSSAVE && MSSAVE.h) || { z: 6, u: 0, p: [4, 3] }, k, r, c, t = '', sd = 7391, subj = '', pg, rep, rnd, W;
    rnd = function () { sd = (sd + 0x6D2B79F5) | 0; var q = Math.imul(sd ^ (sd >>> 15), 1 | sd); q = q + Math.imul(q ^ (q >>> 7), 61 | q) ^ q; return ((q ^ (q >>> 14)) >>> 0) / 4294967296; };
    rep = function (n, cls) { var o = '', q; for (q = 0; q < n; q++) o += '<i class=' + cls + '></i>'; return o; };
    subj = rep(h.p[0] + h.p[1], 'o');
    var all = !!MSSAVE && MSSAVE.z === '*all zones*';
    g('msSkS').innerHTML = '<i class=btn></i><div class=ttl><i class=k></i><i class=h2></i><i class=s1></i><i class=s2></i></div>' +
      (all ? '' :   // All Zones has no staff category or cadre buttons, so its sidebar skeleton has none
      '<div class=grp><i class=l></i><div class=g2>' + rep(2, 't') + (h.u ? '<i class=tw></i>' : '') + '</div></div>' +
      '<div class=grp><i class=l></i><div class=g2>' + rep(2, 't') + '</div></div>') +
      '<div class=grp><i class=l></i><div class=opts>' + subj + '</div></div>' +
      '';
    W = [60, 50, 55, 50, 30];
    for (c = 0; c < 5; c++) t += '<span class=' + (c === 0 || c === 4 ? 'hc' : 'h') + '><i style=width:' + W[c] + '%></i></span>';
    for (r = 0; r < 30; r++) { t += '<span class=c><i style=width:40%></i></span><span><i style=width:' + Math.round(45 + rnd() * 40) + '%></i></span><span><i style=width:78%></i></span><span><i style=width:72%></i></span><span></span>'; }
    pg = '<div class=pg><div class=in><div class=hd><i class=cr></i><div class=tx><i></i><i></i><i></i></div></div>' +
      '<div class=st1><div style=width:17%><i class=a></i><i class=v></i></div><div style=width:45%><i class=a></i><i class=v></i></div><div style=width:38%><i class=a></i><i class=v></i></div></div>' +
      '<div class=st2><div style=width:52%><i class=a></i></div><div style=width:24%><i class=a></i><i class=v></i></div><div style=width:24%><i class=a></i><i class=v></i></div></div>' +
      '<div class=tb>' + t + '</div></div><div class=pf><i></i></div></div>';
    g('msSkM').innerHTML = pg + pg + '<div class=fab>' + rep(5, 'fb') + '</div>';
  }
  window.sdMsSkDraw = function () { var s = null; try { s = JSON.parse((window.parent.sessionStorage || sessionStorage).getItem('sd.msOpen') || 'null'); } catch (e) {} build(s); };
  try { if ((window.parent.sessionStorage || sessionStorage).getItem('sd.msOpen')) { window.sdMsSkDraw(); document.documentElement.className += ' ms-pre'; } } catch (e) {}
})();

(function(){   // a refresh on the zonal return sheet: its skeleton (frame and blocks) is drawn here, before the page under it is parsed, so the first paint is the sheet's own skeleton and never the Report's
  var g = function (i) { return document.getElementById(i); };
  function build(S) {
    var ns = 11, nm = 11, z = (S && S.h && S.h.z) || 6, r, c, s, o = '', rep = function (n, cls) { var t = '', q; for (q = 0; q < n; q++) t += '<i class=' + cls + '></i>'; return t; };
    var sd = {}; try { sd = JSON.parse((window.parent.sessionStorage || sessionStorage).getItem('sd.zrSide') || '{}') || {}; } catch (e) {}
    var tl = Math.min(6, Math.round((+sd.tip || 0) / 18));
    g('zrSkS').innerHTML = '<i class=bk></i><div class=ttl><i class=k></i><div class=h><i class=nv></i><i class=h2></i><i class=nv></i></div><i class=s1></i></div>' +
      '<div class=grp><i class=l></i><div class=g2>' + rep(2, 't') + '</div></div>' +
      (tl ? '<div class=tip>' + rep(tl, 'tl') + '</div>' : '') +
      '<i class=sm></i>' + '<div class=dl><div class=row>' + (sd.clr ? '<i class=clr></i>' : '') + '<i class=sw></i></div><i class=bt></i><i class=tm></i></div>';
    // the table: 19 columns (S/N, School, Cadre, then 3 papers + Signature for Day 1, 4 papers + Signature for Day 2), 3 heading rows, 22 body rows (11 schools of 2)
    var bar = function (w) { return '<i style=width:' + w + '%></i>'; };
    var cell = function (col, cs, row, rs, cls, inner) { return '<b class="' + cls + '" style="grid-column:' + col + '/span ' + cs + ';grid-row:' + row + '/span ' + rs + '">' + (inner || '') + '</b>'; };
    var ex = [4, 6, 8, 11, 13, 15, 17], sb = [5, 7, 9, 12, 14, 16, 18], sig = [10, 19], pc = ex.concat(sb).sort(function (a, b) { return a - b; });
    o += cell(1, 1, 1, 3, 'h', bar(60)) + cell(2, 1, 1, 3, 'h', bar(30)) + cell(3, 1, 1, 3, 'h', bar(55)) + cell(4, 7, 1, 1, 'h', bar(22)) + cell(11, 9, 1, 1, 'h', bar(22));
    ex.forEach(function (e) { o += cell(e, 2, 2, 1, 'h', bar(50)); });
    sig.forEach(function (e) { o += cell(e, 1, 2, 2, 'h', bar(60)); });
    pc.forEach(function (e) { o += cell(e, 1, 3, 1, 'h', bar(62)); });
    var nw = [78, 66, 72, 84, 60, 74, 80, 68, 76, 62, 82];
    for (s = 0; s < ns; s++) {   // the schools the real sheet will hold (11 to a page); the second row of a school (Sub-Officers) has the PSCR cells hatched, as on the sheet
      r = 4 + s * 2;
      o += cell(1, 1, r, 2, '', bar(45)) + cell(2, 1, r, 2, 'lf', bar(nw[s % nw.length])) + cell(3, 1, r, 1, 'lf', bar(70)) + cell(3, 1, r + 1, 1, 'lf', bar(82));
      ex.forEach(function (e) { o += cell(e, 1, r, 1, '', bar(42)) + cell(e, 1, r + 1, 1, '', bar(42)); });
      sb.forEach(function (e) { o += cell(e, 1, r, 1, '', '') + cell(e, 1, r + 1, 1, '', ''); });
      sig.forEach(function (e) { o += cell(e, 1, r, 2, '', ''); });
    }
    if (S && S.v) {   // the Scripts collected summary was on show: drawn block for block like the sheet (heading, 3-cell strip, one table per staff category with its category bar, column heads, day bars and rows, dividers, signature lines)
      var lay = (sd.svl && sd.svl.length) ? sd.svl : [[3, 4], [3, 4]];
      var vb = function (w, cls, bw) { return '<b class="' + cls + '" style=width:' + w + '%><i style=width:' + bw + '%></i></b>'; };
      var vt = function (L) {
        var t = '<div class=vt><div class="vr cb">' + vb(80, 'lf', 26) + vb(20, '', 62) + '</div>' +
          '<div class="vr ch">' + vb(40, 'lf', 22) + vb(20, '', 52) + vb(20, '', 62) + vb(20, '', 34) + '</div>', d, k;
        for (d = 0; d < L.length; d++) {
          if (!L[d]) continue;
          t += '<div class="vr dy"><b class=lf style=width:100%><i style=width:34%></i></b></div>';
          for (k = 0; k < L[d]; k++) t += '<div class="vr bd">' + vb(40, 'lf', 30 + (k * 11) % 26) + vb(20, '', 24) + vb(20, '', 24) + vb(20, 'tt', 28) + '</div>';
        }
        return t + '</div>';
      };
      g('zrSkM').innerHTML = '<div class="pg sv"><div class=in><div class=hd><i class=cr></i><div class=tx><i></i><i></i><i></i></div></div>' +
        '<div class=st><div style=width:34%><i class=a></i><i class=v></i></div><div class=cat style=width:26%><i class=a></i><i class=v></i></div><div style=width:40%><i class=a></i><i class=v></i></div></div>' +
        lay.map(vt).join('') + '<div class=sg><div><i></i></div><div><i></i></div><div><i></i></div></div></div></div>';
      return;
    }
    g('zrSkM').innerHTML = '<div class=pg><div class=in><div class=hd><i class=cr></i><div class=tx><i></i><i></i><i></i></div></div>' +
      '<div class=st><div style=width:38%><i class=a></i><i class=v></i></div><div class=cat style=width:26%><i class=a></i><i class=v></i></div><div style=width:14%><i class=a></i><i class=v></i></div><div style=width:22%><i class=a></i><i class=v></i></div></div>' +
      '<div class=tb>' + o + '</div>' + (nm <= 11 ? '<div class=sg><div><i></i></div><div><i></i></div><div><i></i></div></div>' : '') + '</div></div>';
  }
  window.sdZrSkDraw = function () { var s = null; try { s = JSON.parse((window.parent.sessionStorage || sessionStorage).getItem('sd.zrOpen') || 'null'); } catch (e) {} build(s); };
  try { if ((window.parent.sessionStorage || sessionStorage).getItem('sd.zrOpen')) { window.sdZrSkDraw(); document.documentElement.className += ' zr-pre'; } } catch (e) {}
})();

(function(){   // a refresh with the zone list preview open: its skeleton (frame and sheets) is drawn here, before the page under it is parsed, so the first paint is the preview's own skeleton and never the Report's
  var g = function (i) { return document.getElementById(i); };
  function build(S) {   // the loading sheets, drawn like the real ones: same columns as the list about to reopen (Zone column for all zones, Signature column on or off), same strip, 25 rows a sheet
    var z = S && S.z, zc = !(typeof z === 'string') || z === '*', sig = false;
    var R = ['n', 'nm', 'ex', 'pr', 'g', 'ds', 'md', 'sb'].concat(zc ? ['zn'] : [], ['ct'], sig ? ['sg'] : []), W = [10, 45, 28, 26, 10, 28, 33, 13].concat(zc ? [22] : [], [37], sig ? [28] : []), n = R.length, r, c, w, t = '', pg, cells = [27, 37, 12, 24], i;
    var sd = 20260, rnd = function () { sd = (sd + 0x6D2B79F5) | 0; var t = Math.imul(sd ^ (sd >>> 15), 1 | sd); t = t + Math.imul(t ^ (t >>> 7), 61 | t) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, ctr = function (k) { return k === 'n' || k === 'sb'; };
    var HW = { n: 60, nm: 50, ex: 55, pr: 72, g: 68, ds: 70, md: 28, sb: 60, zn: 36, ct: 66, sg: 46 };
    // what the real cells hold: S/N and No. of Subjects are short and centred; Exam Number, Payment Reference and the centre are the same length on every row; only the name, gender, designation and MDA differ, and the text starts at the left of its cell
    var BW = { n: function () { return 40; }, nm: function () { return 45 + rnd() * 30; }, ex: function () { return 74; }, pr: function () { return 52; }, g: function () { return rnd() < .5 ? 68 : 48; }, ds: function () { return 35 + rnd() * 50; }, md: function () { return 55 + rnd() * 35; }, sb: function () { return 26; }, zn: function () { return 60; }, ct: function () { return 84; }, sg: function () { return 0; } };
    for (c = 0; c < n; c++) t += '<i class="hd' + (ctr(R[c]) ? ' c' : '') + '"><b class="sk" style="width:' + HW[R[c]] + '%"></b></i>';
    for (r = 0; r < 25; r++) for (c = 0; c < n; c++) { w = Math.round(BW[R[c]]()); t += '<i' + (ctr(R[c]) ? ' class="c"' : '') + '>' + (w ? '<b class="sk" style="width:' + w + '%"></b>' : '') + '</i>'; }
    pg = '<div class="skp"><div class="skp-in"><div class="skh"><i class="sk cr"></i><div class="tx"><i class="sk"></i><i class="sk"></i><i class="sk"></i></div></div><div class="sks">';
    for (i = 0; i < cells.length; i++) pg += '<div' + (i === 1 ? ' class="cat"' : '') + ' style="width:' + cells[i] + '%"><i class="sk" style="width:30%"></i><i class="sk" style="width:' + (i === 1 ? 70 : 55) + '%"></i></div>';
    pg += '</div><div class="skt" style="grid-template-columns:' + W.map(function (x) { return x + 'fr'; }).join(' ') + '">' + t + '</div></div></div>';
    g('pvSkM').innerHTML = pg + pg;
  }
  window.sdPvSkDraw = function () { var s = null; try { s = JSON.parse((window.parent.sessionStorage || sessionStorage).getItem('sd.printPv') || 'null'); } catch (e) {} build(s); };
  try { if ((window.parent.sessionStorage || sessionStorage).getItem('sd.printPv')) { window.sdPvSkDraw(); document.documentElement.className += ' pv-pre'; } } catch (e) {}
  setTimeout(function () { var d = document.documentElement; if (d.className.indexOf('pv-pre') > -1) { d.className = d.className.replace(/\s*pv-pre/, ''); var e = g('pvSk'); if (e) e.hidden = true; } }, 16000);   // safety net: if the rest of the page never takes over, the Report is not left hidden
})();
