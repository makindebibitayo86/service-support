// Print page helpers: formatting, dates, charts and printable-page building.
// Loaded by pages/print.js before its main program. Nothing here may use a variable that lives inside that program.

  var P = window.parent, g = function (id) { return document.getElementById(id); };
  var esc = function (t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var N = function (v) { return Number(v).toLocaleString(); };
  var STAT = { confirmed: 'Confirmed', pending: 'Pending', flagged: 'Flagged', none: 'No status' };
  var KINDS = [
    { k: 'pending',   t: 'Payment pending (unique candidates)', sub: 'Pending payment, unique candidates only', test: function (x) { return x.s === 'pending' && !x.pdup; } },
    { k: 'flagged',   t: 'Payment flagged or no status',    sub: 'Flagged or no payment status', test: function (x) { return x.s === 'flagged' || x.s === 'none'; } },
    { k: 'confirmed', t: 'Payment confirmed',               sub: 'Confirmed payments', test: function (x) { return x.s === 'confirmed'; } },
    { k: 'noExam',    t: 'Confirmed, no exam number',       sub: 'Confirmed, but no exam number yet', test: function (x) { return x.s === 'confirmed' && !x.exam; } },
    { k: 'noPhoto',   t: 'No photo uploaded',               sub: 'No photo uploaded', test: function (x) { return !x.photo; } },
    { k: 'noPhone',   t: 'No phone number',                 sub: 'No phone number', test: function (x) { return !x.phoneDigits; } },
    { k: 'dup',       t: 'Possible duplicates',             sub: 'Same name and date of birth on more than one row', test: function (x) { return x.dup; } }
  ];
  function phoneFmt(v) { var s = String(v == null ? '' : v).trim(), d = s.replace(/[^0-9]/g, ''); return (d.length === 10 && d.charAt(0) !== '0') ? '0' + d : s; }
  function cellv(r, c) { return c > -1 && r[c] != null ? String(r[c]).trim() : ''; }
  function pct(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function who() { try { return (P.SD_USER && P.SD_USER.name) || ''; } catch (e) { return ''; } }
  function when() { return new Date().toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  function logPrint(text) { try { P.logEvent('print', text); } catch (e) {} }
  var cb = function (o, s, v, st) { return v ? '<button type="button" class="an-cnt" data-s="' + s + '"' + (st ? ' data-st="' + st + '"' : '') + ' title="List these ' + N(v) + ' candidates">' + N(v) + '</button>' : '<span class="an-z">0</span>'; };
  // ── dates, for the registration / confirmation timeline ──
  var DAY = 864e5, MONS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  var DATEH = /date|time|when|creat|regist|paid|confirm|submit|enrol|appl|stamp|\bon\b|\bat\b/i;
  var okDay = function (t) { var y = new Date(t).getUTCFullYear(); return y >= 2015 && y <= 2040; };
  function pd(v, num) {   // any way of writing a date -> UTC midnight in ms, or null
    if (v == null || v === '') return null;
    var t, m, s;
    if (v instanceof Date) t = Date.UTC(v.getFullYear(), v.getMonth(), v.getDate());
    else if (typeof v === 'number') { if (!num || v < 36526 || v > 60000) return null; t = Math.floor(Math.round((v - 25569) * DAY) / DAY) * DAY; }
    else {
      s = String(v).trim().replace(/^(mon|tue|wed|thu|fri|sat|sun)[a-z]*\.?,?\s+/i, ''); if (!s) return null;
      if ((m = s.match(/^(\d{4})[-\/.](\d{1,2})[-\/.](\d{1,2})/))) t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
      else if ((m = s.match(/^(\d{1,2})[-\/.](\d{1,2})[-\/.](\d{4})/))) t = Date.UTC(+m[3], +m[2] - 1, +m[1]);
      else if ((m = s.match(/^(\d{1,2})(?:st|nd|rd|th)?[-\s,\/.]+([A-Za-z]{3,})[-\s,\/.]+(\d{4})/)) && MONS[m[2].slice(0, 3).toLowerCase()] != null) t = Date.UTC(+m[3], MONS[m[2].slice(0, 3).toLowerCase()], +m[1]);
      else if ((m = s.match(/^([A-Za-z]{3,})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})/)) && MONS[m[1].slice(0, 3).toLowerCase()] != null) t = Date.UTC(+m[3], MONS[m[1].slice(0, 3).toLowerCase()], +m[2]);
      else if (num && /^\d{5}(\.\d+)?$/.test(s)) return pd(parseFloat(s), true);
      else return null;
    }
    return isNaN(t) || !okDay(t) ? null : t;
  }
  function monthStart(t) { var d = new Date(t); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1); }
  function weekStart(t) { return t - ((new Date(t).getUTCDay() + 6) % 7) * DAY; }
  var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function dlab(t, unit, yr, full) {
    var d = new Date(t), s = unit === 'month' ? MN[d.getUTCMonth()] : d.getUTCDate() + ' ' + MN[d.getUTCMonth()];
    if (yr || full) s += ' ' + d.getUTCFullYear();
    return (full && unit === 'week' ? 'Week of ' : '') + s;
  }
  function niceMax(v) { if (v <= 4) return 4; var p = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), f = v / p; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * p; }
  var RCOL = '#6d1f2e', CCOL = '#2fa355';
  function chartSvg(T, mode, W, H, uid, withHover) {   // one SVG string, used on screen and in the printout
    var B = T.B, n = B.length, ml = 46, mr = 14, mt = 12, mb = 28, w = W - ml - mr, h = H - mt - mb, i, run = [0, 0];
    var pts = B.map(function (b) { if (mode === 'cum') { run[0] += b.r; run[1] += b.c; return { r: run[0], c: run[1] }; } return { r: b.r, c: b.c }; });
    var bars = false, mx = 0; pts.forEach(function (p) { mx = Math.max(mx, p.r, p.c); }); var top = niceMax(mx || 1);
    var X_ = function (k) { return bars ? ml + (k + 0.5) * w / n : ml + (n === 1 ? w / 2 : k * w / (n - 1)); }, Y_ = function (v) { return mt + h - v / top * h; };
    var s = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Registrations and confirmations over time" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><linearGradient id="gr' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + RCOL + '" stop-opacity=".22"/><stop offset="1" stop-color="' + RCOL + '" stop-opacity="0"/></linearGradient>' +
      '<linearGradient id="gc' + uid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + CCOL + '" stop-opacity=".26"/><stop offset="1" stop-color="' + CCOL + '" stop-opacity="0"/></linearGradient></defs>';
    for (i = 0; i <= 4; i++) { var gv = top / 4 * i, gy = Y_(gv); s += '<line x1="' + ml + '" x2="' + (W - mr) + '" y1="' + gy + '" y2="' + gy + '" stroke="' + (i ? '#e8d9dc' : '#cdb6bb') + '" stroke-width="1"' + (i ? ' stroke-dasharray="3 4"' : '') + '/><text x="' + (ml - 8) + '" y="' + (gy + 3.5) + '" text-anchor="end" font-size="10.5" fill="#7d6c70">' + N(Math.round(gv * 10) / 10) + '</text>'; }
    var ticks = Math.min(n, W < 560 ? 4 : 8), last = -1;
    for (i = 0; i < ticks; i++) { var k = ticks === 1 ? 0 : Math.round(i * (n - 1) / (ticks - 1)); if (k === last) continue; last = k; s += '<text x="' + X_(k) + '" y="' + (H - 8) + '" text-anchor="' + (k === 0 && n > 1 ? 'start' : k === n - 1 && n > 1 ? 'end' : 'middle') + '" font-size="10.5" fill="#7d6c70">' + esc(dlab(B[k].t, T.unit, T.yrs)) + '</text>'; }
    var line = function (key) { return pts.map(function (p, k) { return (k ? 'L' : 'M') + X_(k).toFixed(1) + ' ' + Y_(p[key]).toFixed(1); }).join(''); };
    var draw = function (key, col, gid, on, noArea) {
      if (!on) return '';
      var d = line(key), o = '';
      if (n > 1 && !noArea) o += '<path class="pb-ar" d="' + d + 'L' + X_(n - 1).toFixed(1) + ' ' + (mt + h) + 'L' + X_(0).toFixed(1) + ' ' + (mt + h) + 'Z" fill="url(#' + gid + uid + ')"/>';
      o += '<path class="pb-ln" pathLength="1" d="' + d + '" fill="none" stroke="' + col + '" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>';
      if (n <= 45) pts.forEach(function (p, k) { o += '<circle class="pb-dt" cx="' + X_(k).toFixed(1) + '" cy="' + Y_(p[key]).toFixed(1) + '" r="2.8" fill="#fff" stroke="' + col + '" stroke-width="1.8"/>'; });
      return o;
    };
    if (bars) {
      var bw = Math.max(2, Math.min(30, w / n * 0.64));
      pts.forEach(function (p, k) { if (!p.r) return; var y = Y_(p.r); s += '<rect class="pb-bar" x="' + (X_(k) - bw / 2).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + bw.toFixed(1) + '" height="' + (mt + h - y).toFixed(1) + '" rx="' + Math.min(2.5, bw / 2).toFixed(1) + '" fill="' + RCOL + '" fill-opacity=".82"/>'; });
    }
    s += (bars ? '' : draw('r', RCOL, 'gr', T.nr > 0)) + draw('c', CCOL, 'gc', T.nc > 0, bars);
    if (withHover) s += '<line id="pbGuide" y1="' + mt + '" y2="' + (mt + h) + '" stroke="#c4962a" stroke-width="1.2" opacity="0"/><circle id="pbDotR" r="5" fill="' + RCOL + '" stroke="#fff" stroke-width="2" opacity="0"/><circle id="pbDotC" r="5" fill="' + CCOL + '" stroke="#fff" stroke-width="2" opacity="0"/>';
    s += '</svg>';
    return { svg: s, pts: pts, X_: X_, Y_: Y_, W: W, H: H, bars: bars, kAt: function (px) { return n === 1 ? 0 : Math.max(0, Math.min(n - 1, bars ? Math.floor((px - ml) / w * n) : Math.round((px - ml) / w * (n - 1)))); } };
  }
  function unhover() { var gd = g('pbGuide'), tip = g('pbTip'); if (gd) { gd.setAttribute('opacity', 0); g('pbDotR').setAttribute('opacity', 0); g('pbDotC').setAttribute('opacity', 0); } if (tip) tip.classList.remove('on'); }
  // ── printing: every printout is its own clean A4 document, printed from a hidden frame ──
  var BASECSS = '*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:#111;font-size:11.5px;-webkit-print-color-adjust:exact;print-color-adjust:exact}' +
    'table{width:100%;border-collapse:collapse}thead{display:table-header-group}tr{break-inside:avoid}' +
    '.hd{display:flex;align-items:center;gap:12px;border-bottom:2.5px double #6d1f2e;padding-bottom:7px;margin-bottom:8px}.hd img{width:15mm;height:15mm;object-fit:contain}.hd div{flex:1;text-align:center}' +
    '.org{font-size:9.5px;letter-spacing:1.6px;text-transform:uppercase;font-weight:700;color:#6d1f2e}.ttl{font-family:Georgia,serif;font-size:15px;font-weight:700;margin:2px 0}.sub{font-size:11px;font-weight:700;letter-spacing:1.5px}' +
    '.foot{position:fixed;left:0;right:0;bottom:-11mm;font-size:8.5px;color:#666;text-align:center}';
  function crest() { try { return new URL('assets/crest.png', P.location.href).href; } catch (e) { return ''; } }
  function headHtml(kicker, line) {
    var c = crest();
    return '<div class="hd">' + (c ? '<img src="' + esc(c) + '" alt="" onerror="this.style.display=\'none\'">' : '') + '<div><div class="org">Oyo State Civil / Public Service</div><div class="ttl">2026 Compulsory Confirmation Examination</div><div class="sub">' + esc(kicker) + '</div></div>' + (c ? '<span style="width:15mm"></span>' : '') + '</div>' +
      (line ? '<div style="margin:0 0 8px;font-size:11.5px">' + line + '</div>' : '');
  }
  function footHtml(extra) {   // the printed-by line goes in the page's bottom margin (@page margin box), so it repeats on every sheet without adding a blank page
    var w = who(), t = 'Printed ' + when() + (w ? ' by ' + w : '') + ' \u00b7 Operations Support \u00b7 ' + (extra || 'contains personal data: handle under the privacy rules');
    t = t.replace(/["\\]/g, '\\$&').replace(/[\r\n]+/g, ' ');
    return '<style>@page{@bottom-center{content:"' + t + '";font:8.5px Arial,Helvetica,sans-serif;color:#666}}</style>';
  }
  function printDoc(html) {
    var fr = document.createElement('iframe'); fr.setAttribute('aria-hidden', 'true'); fr.tabIndex = -1;
    fr.style.cssText = 'position:fixed;left:-9999px;top:0;width:1123px;height:794px;border:0';
    var rm = function () { if (fr.parentNode) fr.parentNode.removeChild(fr); };
    fr.onload = function () { if (fr._done) return; try { if (fr.contentWindow.location.href === 'about:blank') return; } catch (e) {} fr._done = true; setTimeout(function () { try { fr.contentWindow.addEventListener('afterprint', function () { setTimeout(rm, 300); }); fr.contentWindow.focus(); fr.contentWindow.print(); } catch (e) { rm(); } }, 300); };
    fr.srcdoc = html; document.body.appendChild(fr); setTimeout(rm, 600000);
  }
  function stamp() { var d = new Date(), p = function (x) { return (x < 10 ? '0' : '') + x; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function attPages(n) { var t = n + 3; return t <= 20 ? 1 : 1 + Math.ceil((t - 20) / 27); }   // page 1 holds ~20 rows under the letterhead and info block, later pages ~27; the sign-off block takes ~3 rows   // PGSZ: centres per page; RPG: candidates per page in Records   // rows that fit on one A4 sheet under the heading
  function zsplit(m, l) {
    var t = m + l;
    return '<div class="pb-split"><div class="pb-sbar" aria-hidden="true"><i style="width:' + (t ? m / t * 100 : 0) + '%;background:#6d1f2e"></i><i style="width:' + (t ? l / t * 100 : 0) + '%;background:#c4962a"></i></div>' +
      '<div class="pb-leg"><span><u style="background:#6d1f2e"></u>Mainstream <em>' + N(m) + '</em></span><span><u style="background:#c4962a"></u>Local Govt <em>' + N(l) + '</em></span></div></div>';
  }
  function toTop() { var pg = g('prPage'); if (pg && pg.scrollTo) pg.scrollTo(0, 0); }
  function toTbl() { var el = g('paTbl'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
  // ── 3 · other lists ──
  function kindDef(k) { for (var i = 0; i < KINDS.length; i++) if (KINDS[i].k === k) return KINDS[i]; return KINDS[0]; }
  function labelC() {
    var d = kindDef(g('plKind').value), z = g('plZone').value, st = g('plStaff').value;
    return d.sub + (z ? ' · ' + z : '') + (st ? ' · ' + (st === 'm' ? 'Mainstream staff' : 'Local Govt staff') : '');
  }
  var SHOW = 100;
  var RSTLAB = { all: 'All candidates', c: 'Confirmed', u: 'Unconfirmed' }, RSTORD = { confirmed: 0, pending: 1, flagged: 2, none: 3 };
  var RSORTS = { no: 'No.', name: 'Candidate', ref: 'Payment ref', exam: 'Exam no.', ctr: 'Exam centre', ph: 'Phone', dob: 'Date of birth', st: 'Payment', paid: 'Paid', fee: 'Fee', is: 'Issues' };
  function rinfo(i) { try { var w = P.document.getElementById('f-analysis').contentWindow; return (w && w.sdRowInfo && w.sdRowInfo(i)) || null; } catch (e) { return null; } }   // paid, fee and issues come from the Analysis page
  function rmoney(v) { v = Math.round(v || 0); return '\u20A6' + v.toLocaleString(); }
  // ── page frame ──
  var SUBS = {
    1: 'Print or download the registration breakdown: how many candidates are confirmed and unconfirmed in each zone or centre, split into Mainstream and Local Govt staff.',
    2: 'Preview the candidate records for a zone (or every zone), then download them from the preview. Each zone is set out as four lists: Mainstream and Local Govt staff, Officers and Sub-officers. You can still open a school in a zone to print its own list.',
    3: 'Print or download any other list the office asks for: pending, flagged, missing exam number, photo or phone, and possible duplicates.'
  };
  function crest_() { return crest(); }
  function focusCard(z) { [].forEach.call(g('paZones').querySelectorAll('button[data-z]'), function (b) { if (b.getAttribute('data-z') === z) b.focus({ preventScroll: true }); }); }
