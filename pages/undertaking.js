// Letter of Undertaking page: its own page, deliberately kept out of print.js (that file is already very large).
// Opened by the Legal button on the All Zones summary page, through window.openUndertaking() in js/app.js.
// Stored as one HTML string and loaded into the f-undertaking iframe by slip-desk.html (same pattern as the other pages).
// Layout is borrowed from the Print page's sheet views: a white sidebar (gold edge) on the left, the A4 sheet on a grey desk on the right.
// The sheet's heading (crest, organisation, examination title) is the same house heading the return sheets use.
// The wording and the signature blocks (collector and supervising officer) go inside <div id="utBody"> on the sheet.
(window.SD_PAGES = window.SD_PAGES || {}).undertaking = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Letter of Undertaking</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@600;700&family=DM+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="css/01-base.css">
<link rel="stylesheet" href="css/02-portal.css">
<style>
#utPage{position:absolute;inset:0;overflow:auto;display:flex;flex-direction:column;background:#ede8e9;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
.ut-split{flex:1 0 auto;display:flex;min-height:100vh}
/* sidebar: the same white panel with the gold edge as the return sheets */
.ut-side{flex:0 0 342px;position:sticky;top:0;align-self:flex-start;height:100vh;display:flex;flex-direction:column;gap:14px;padding:20px 22px;background:#fff;border-right:3px solid #c4962a;box-shadow:8px 0 20px -14px rgba(53,13,24,.5);overflow-y:auto}
.ut-side .lg-btn{height:38px;padding:0 16px;font-size:12.5px;align-self:flex-start;font-weight:600;border-width:1px}
.ut-side .lg-btn:focus-visible{outline:none;box-shadow:0 0 0 3.5px rgba(196,150,42,.4)}
.ut-k{display:block;text-align:center;font-size:10.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#7d6c70}
.ut-ttl h2{margin:3px 0 0;text-align:center;font:600 28px/1.1 'Crimson Pro',Georgia,serif;letter-spacing:-.018em;color:#350d18}
.ut-side .ut-sub{display:block;margin-top:6px;font-size:12.5px;line-height:1.45;color:#5c4a4e;text-align:center}
.ut-tip{margin:0;font-size:12px;color:#7d6c70;line-height:1.5}
.ut-grp{display:flex;flex-direction:column;gap:7px}
.ut-gl{display:flex;align-items:center;justify-content:space-between;font-size:10.5px;font-weight:600;letter-spacing:.05em;text-transform:uppercase;color:#7d6c70}
.ut-gl button{border:0;background:none;padding:0;font:600 11px 'DM Sans',Arial,sans-serif;letter-spacing:0;text-transform:none;color:#6d1f2e;cursor:pointer}
.ut-gl button:hover{text-decoration:underline}.ut-gl button:focus-visible{outline:2px solid #c4962a;outline-offset:2px;border-radius:3px}
.ut-opts{display:flex;flex-direction:column;gap:4px}
.ut-o{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;height:38px;padding:0 13px;border:0;border-radius:10px;background:#f6f0f1;font:600 13px 'DM Sans',Arial,sans-serif;color:#350d18;cursor:pointer;text-align:left}
.ut-o:hover:not(.on){background:#ecdfe2}
.ut-o:focus-visible{outline:none;box-shadow:0 0 0 3.5px rgba(196,150,42,.4)}
.ut-o span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ut-o small{flex:0 0 auto;font-size:11.5px;font-weight:600;color:#7d6c70}
.ut-o.on{background:linear-gradient(135deg,#6d1f2e,#8b2d40);color:#fff}.ut-o.on small{color:#ecd9dd}
.ut-none{margin:0;font-size:12px;color:#7d6c70;line-height:1.5}
.ut-dl{position:sticky;bottom:0;margin-top:auto;display:flex;flex-direction:column;gap:8px;padding:10px 0 0;background:linear-gradient(180deg,rgba(255,255,255,0),#fff 14px)}
.ut-dl .lg-btn{width:100%;justify-content:center;align-self:stretch}
.ut-time{text-align:center;min-height:14px;font-size:11.5px;color:#7d6c70}
/* the desk the sheet lies on */
.ut-main{flex:1 1 auto;min-width:0;background:#d9d2d4;padding:22px 0 28px}
.ut-fit{width:210mm;margin:0 auto}
/* skeleton while no register is loaded: the real page with its words hidden, so every position matches. Screen only */
.sk-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
/* every line of text is wrapped in .sx while loading, so each one gets its own bar exactly where the words will be */
@media screen{
#utPage.sk .sx,#utPage.sk .ut-o,#utPage.sk .ut-dl .lg-btn,#utPage.sk .utb-mda{color:transparent!important;border-color:transparent!important;box-shadow:none;background-color:#e9dde0!important;background-image:linear-gradient(100deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.9) 50%,rgba(255,255,255,0) 70%)!important;background-size:200% 100%;background-repeat:no-repeat;animation:utSk 1.4s linear infinite;user-select:none}
#utPage.sk .sx{border-radius:3px;-webkit-box-decoration-break:clone;box-decoration-break:clone}
#utPage.sk .ut-o *,#utPage.sk .ut-dl .lg-btn *,#utPage.sk .utb-mda:empty::before{color:transparent!important}
#utPage.sk .ut-o,#utPage.sk .ut-dl .lg-btn{pointer-events:none}
#utPage.sk #utCrest{filter:brightness(0);opacity:.08}
#utPage.sk .ut-rule i{background:#f1e8ea}
#utPage.sk #utBody *{border-color:#eadfe2!important}
#utPage.sk #utBody th{background:#f9f4f5!important}
}
@keyframes utSk{0%{background-position:150% 0}100%{background-position:-50% 0}}

/* the A4 sheet: 210 x 297 mm, the same heading as the return sheets */
.pg{width:210mm;min-height:297mm;padding:12mm;display:flex;flex-direction:column;background:#fff;box-shadow:0 8px 24px -10px rgba(18,5,9,.55);color:#111;font-family:Arial,Helvetica,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.ut-hd{display:flex;align-items:center;justify-content:center;gap:3.5mm}
.ut-hd img{display:block;width:12mm;height:11mm}
.ut-tx{text-align:center}
.ut-org{font:700 8.5px/1.45 Arial,Helvetica,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:#6d1f2e}
.ut-ttl{font:700 14px/1.25 "Times New Roman",Times,serif;color:#111;margin:.2mm 0}
.ut-sub{font:700 10px/1.45 Arial,Helvetica,sans-serif;letter-spacing:1.5px;color:#111}
.ut-rule{margin:1.6mm 0 0}.ut-rule i{display:block;height:.25mm;background:#6d1f2e}.ut-rule i+i{margin-top:.45mm}
#utBody{flex:1 1 auto;font-size:12.5px;line-height:22px}
.utb-date{display:flex;align-items:flex-end;gap:7px;margin-top:22px;font-weight:700}
.utb-date i{width:230px;margin-bottom:3px;border-bottom:1px solid #111}
.utb-h{margin:48px 0 0;text-align:center;font-size:15px;font-weight:700;letter-spacing:.9px;white-space:nowrap}
#utBody p{margin:10px 0 0;text-align:justify}
#utBody p + p{margin-top:14px}
#utBody .utb-h + p{margin-top:18px}
.utb-mda{display:inline;overflow-wrap:anywhere;padding:0 3px;border-bottom:1px solid #111;font-weight:700;background:rgba(196,150,42,.16);outline:none;cursor:text}
.utb-mda:empty{display:inline-block;min-width:230px;line-height:18px;vertical-align:baseline}
.utb-mda:empty::before{content:attr(data-ph);font-weight:400;color:#8a7a7e}
.utb-mda:focus{background:rgba(196,150,42,.28);box-shadow:0 0 0 2px rgba(196,150,42,.55)}
.utm{position:fixed;z-index:30;width:340px;max-width:92vw;max-height:290px;overflow:auto;margin:0;padding:4px;list-style:none;background:#fff;border:1px solid rgba(60,20,30,.15);border-radius:12px;box-shadow:0 14px 30px -10px rgba(53,13,24,.3);font-family:'DM Sans',Arial,sans-serif}
.utm[hidden]{display:none}
.utm li{padding:8px 10px;border-radius:8px;font-size:13px;line-height:1.35;cursor:pointer;color:#350d18}
.utm li.on{background:rgba(196,150,42,.2)}
.utm li b{font-weight:700;color:#6d1f2e}
.utb-k{margin:44px 0 10px;font-size:11px;font-weight:700;letter-spacing:1.6px;color:#6d1f2e}
#utBody .utb-k + p{margin-top:0}
.utb-t{width:100%;border-collapse:collapse;table-layout:fixed;font-size:11.5px;line-height:16px}
.utb-t th,.utb-t td{height:38px;padding:4px 11px;border:1px solid #777;text-align:left}
.utb-t th{background:#f1e7e9}
.utb-t tr > :last-child{text-align:right}
.utb-sigs{display:grid;grid-template-columns:1fr 1fr;gap:21px;margin-top:36px}
.utb-sig{padding:14px 17px 16px;border:1px solid #777;font-size:11.5px}
.utb-sig b{display:block;font-size:11px;letter-spacing:1.5px}
.utb-sig div{display:flex;align-items:flex-end;gap:6px;height:46px}
.utb-sig div i{flex:1;margin-bottom:2px;border-bottom:1px solid #111}
@media(max-width:860px){.ut-split{flex-direction:column;min-height:0}.ut-side{position:static;height:auto;flex:0 0 auto;border-right:0;border-bottom:3px solid #c4962a;box-shadow:none}}
@media print{.utm{display:none!important}.utb-mda,.utb-mda:focus{background:none;box-shadow:none}.utb-mda:empty::before{content:'';}@page{size:A4;margin:0}#slipFooter,.ut-side{display:none!important}#utPage{position:static;overflow:visible;background:#fff}.ut-split{display:block;min-height:0}.ut-main{padding:0;background:#fff}.ut-fit{zoom:1!important}.pg{box-shadow:none;min-height:297mm}}
</style>
</head>
<body>
<section id="utPage" aria-label="Letter of Undertaking">
  <div class="ut-split">
    <aside class="ut-side" aria-label="Letter of Undertaking options">
      <button type="button" class="lg-btn ghost" id="utBack"><span class="arw arw-l" aria-hidden="true">&larr;</span> Back</button>
      <div class="ut-ttl"><span class="ut-k">Legal document</span><h2>Letter of Undertaking</h2><span class="ut-sub">To be signed by the collector and the supervising officer</span></div>
      <div class="ut-grp"><div class="ut-gl"><span id="utSl">Subject</span><button type="button" id="utClr" hidden>Clear</button></div><div class="ut-opts" id="utSubs" role="group" aria-labelledby="utSl"></div></div>
      <div class="ut-dl"><button type="button" class="lg-btn" id="utPrint"><span class="arw arw-d" aria-hidden="true">&#11015;</span> Download PDF</button><div class="ut-time" id="utTime"></div></div>
    </aside>
    <div class="ut-main">
      <div class="ut-fit" id="utFit">
        <section class="pg" id="utSheet" aria-label="Letter of Undertaking, A4 sheet">
          <div class="ut-hd"><img id="utCrest" alt=""><div class="ut-tx"><div class="ut-org" id="utOrg">Oyo State Civil / Public Service</div><div class="ut-ttl" id="utTtl">2026 Compulsory Confirmation Examination</div><div class="ut-sub" id="utSub">LETTER OF UNDERTAKING</div></div></div>
          <div class="ut-rule"><i></i><i></i></div>
          <div id="utBody">
            <div class="utb-date">Date: <i></i></div>
            <h3 class="utb-h">COLLECTION OF EXAMINATION SCRIPTS WITHOUT PHYSICAL VERIFICATION</h3>
            <p>It is the established procedure for the receiving Chief Examiner or authorised representative to verify the contents of examination script sack(s) before collection. This is to confirm the contents and reduce the risk of subsequent disputes concerning missing scripts or results. The representative of the <span class="utb-mda" id="utMda" contenteditable="true" spellcheck="false" role="combobox" aria-label="MDA collecting the scripts" aria-autocomplete="list" aria-expanded="false" aria-controls="utMdaList" data-ph="Type the MDA name"></span> (MDA) has elected to collect the sack(s) without carrying out this verification.</p>
            <div class="utb-k">SCRIPT DETAILS</div>
            <table class="utb-t"><colgroup><col style="width:21%"><col style="width:32%"><col style="width:28.5%"><col style="width:18.5%"></colgroup><thead><tr><th>Examination Day</th><th>Date</th><th>Examination</th><th>Declared Total</th></tr></thead><tbody id="utRows"></tbody></table>
            <div class="utb-k">UNDERTAKING</div>
            <p>I, the undersigned collector, acknowledge that the above total is the quantity declared by the releasing organisation and that I have chosen to receive the scripts without physically verifying their actual contents. I hereby accept responsibility for their custody, safekeeping and accounting from the point of collection. Any shortage or discrepancy arising during my custody shall be the responsibility of the receiving party. The releasing organisation shall not be held responsible for any post-handover discrepancy solely by reference to the declared total, where verification was declined.</p>
            <p>By signing below, both parties confirm that this document records the circumstances of the handover. This undertaking shall be signed before the scripts are released.</p>
            <div class="utb-sigs"><div class="utb-sig"><b>RECEIVING OFFICER / COLLECTOR</b><div>Name:<i></i></div><div>Designation:<i></i></div><div>Signature & Date:<i></i></div></div><div class="utb-sig"><b>RELEASING OFFICER</b><div>Name:<i></i></div><div>Designation:<i></i></div><div>Signature & Date:<i></i></div></div></div>
          </div>
        </section>
      </div>
    </div>
  </div>
  <ul class="utm" id="utMdaList" role="listbox" hidden></ul>
</section>
<script>
(function () {
  var P = window.parent;
  var fit = document.getElementById('utFit'), main = document.querySelector('.ut-main'), W = 794;   // an A4 sheet is 794 px wide at 96 dpi
  document.getElementById('utCrest').src = P.SD_CREST || 'assets/crest.png';   // the crest, the same one the return sheets use
  function resize() {   // shrink the sheet to fit a narrow window, never enlarge it
    var w = main.clientWidth, z = Math.min(1, (w - 40) / W);
    fit.style.zoom = z > .2 ? z : .2;
  }
  resize(); window.addEventListener('resize', resize);
  if (window.ResizeObserver) new ResizeObserver(resize).observe(main);   // also fires when this page is first shown
  document.getElementById('utBack').addEventListener('click', function () { try { P.show('attendance'); } catch (e) {} });
  // ── Download PDF: one portrait A4 page. Nothing is placed by hand here: the heading is read off the sheet on screen
  //    (positions, font sizes, letter spacing, colours), so the PDF is the same page. The sheet uses Times and Arial,
  //    which have the same widths as the PDF's built-in Times and Helvetica. ──
  function mm(px) { return px * 25.4 / 96; }
  function rgb(c) { var m = String(c).match(/[0-9.]+/g) || [0, 0, 0]; return [+m[0], +m[1], +m[2]]; }
  function drawText(doc, sheet, el, font) {   // one line of text, at its left edge and baseline on screen
    var cs = getComputedStyle(el), c = rgb(cs.color), ls = parseFloat(cs.letterSpacing) || 0;
    var str = cs.textTransform === 'uppercase' ? el.textContent.toUpperCase() : el.textContent;
    var rg = document.createRange(); rg.selectNodeContents(el); var r = rg.getClientRects()[0];
    var pr = document.createElement('span'); pr.style.cssText = 'display:inline-block;width:0;height:0'; el.appendChild(pr);   // an empty inline box sits on the baseline
    var base = pr.getBoundingClientRect().bottom; el.removeChild(pr);
    doc.setFont(font, 'bold'); doc.setFontSize(parseFloat(cs.fontSize) * 0.75); doc.setTextColor(c[0], c[1], c[2]);
    doc.text(str, mm(r.left - sheet.left), mm(base - sheet.top), { charSpace: mm(ls) });
  }
  function drawHeading(doc) {
    var sh = document.getElementById('utSheet'), keep = fit.style.zoom;
    fit.style.zoom = '1';   // measure at full size, not at the shrunk size used to fit a small window
    try {
      var s0 = sh.getBoundingClientRect(), g = function (id) { return document.getElementById(id); };
      var im = g('utCrest').getBoundingClientRect();
      if (P.SD_CREST) { try { doc.addImage(P.SD_CREST, 'PNG', mm(im.left - s0.left), mm(im.top - s0.top), mm(im.width), mm(im.height)); } catch (e) {} }
      drawText(doc, s0, g('utOrg'), 'helvetica');
      drawText(doc, s0, g('utTtl'), 'times');
      drawText(doc, s0, g('utSub'), 'helvetica');
      doc.setFillColor(109, 31, 46);
      Array.prototype.forEach.call(sh.querySelectorAll('.ut-rule i'), function (ln) { var r = ln.getBoundingClientRect(); doc.rect(mm(r.left - s0.left), mm(r.top - s0.top), mm(r.width), mm(r.height), 'F'); });
    } finally { fit.style.zoom = keep; }
  }
  // The wording, table and signature boxes are read off the sheet too: every word is drawn where the screen put it,
  // so line breaks, justification and a long MDA name come out the same. Screen-only tints and hints are not drawn.
  function drawBody(doc) {
    var sh = document.getElementById('utSheet'), body = document.getElementById('utBody'), keep = fit.style.zoom;
    fit.style.zoom = '1';
    try {
      var s0 = sh.getBoundingClientRect(), X = function (v) { return mm(v - s0.left); }, Y = function (v) { return mm(v - s0.top); };
      var els = Array.prototype.slice.call(body.querySelectorAll('*'));
      els.forEach(function (el) {   // shading first, then the lines
        var cs = getComputedStyle(el), r = el.getBoundingClientRect();
        if (el.tagName === 'TH') { var f = rgb(cs.backgroundColor); doc.setFillColor(f[0], f[1], f[2]); doc.rect(X(r.left), Y(r.top), mm(r.width), mm(r.height), 'F'); }
      });
      els.forEach(function (el) {
        var cs = getComputedStyle(el), bt = parseFloat(cs.borderTopWidth) || 0, bb = parseFloat(cs.borderBottomWidth) || 0;
        if (!bb) return;
        var c = rgb(cs.borderBottomColor);
        if (bt) {   // a box: table cell or signature block
          var r = el.getBoundingClientRect(), in_ = /^T[HD]$/.test(el.tagName) ? 0 : bt / 2;
          doc.setDrawColor(c[0], c[1], c[2]); doc.setLineWidth(mm(bt)); doc.rect(X(r.left + in_), Y(r.top + in_), mm(r.width - 2 * in_), mm(r.height - 2 * in_), 'S');
        } else {   // a line to write on, or under the MDA name (one for each line it wraps to)
          doc.setFillColor(c[0], c[1], c[2]);
          Array.prototype.forEach.call(el.getClientRects(), function (q) { doc.rect(X(q.left), Y(q.bottom - bb), mm(q.width), mm(bb), 'F'); });
        }
      });
      var probe = document.createElement('span'), mark = document.createElement('span'), asc = {};
      probe.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;visibility:hidden';
      mark.style.cssText = 'display:inline-block;width:0;height:0';
      probe.append('Hg', mark); sh.appendChild(probe);
      function ascent(cs) {   // how far the baseline sits below the top of a word, for this font
        var k = cs.fontFamily + cs.fontSize + cs.fontWeight;
        if (!(k in asc)) {
          probe.style.fontFamily = cs.fontFamily; probe.style.fontSize = cs.fontSize; probe.style.fontWeight = cs.fontWeight;
          var g = document.createRange(); g.selectNodeContents(probe.firstChild);
          asc[k] = mark.getBoundingClientRect().bottom - g.getBoundingClientRect().top;
        }
        return asc[k];
      }
      var walk = document.createTreeWalker(body, NodeFilter.SHOW_TEXT), node, rg = document.createRange();
      while ((node = walk.nextNode())) {
        var cs = getComputedStyle(node.parentNode), c = rgb(cs.color), re = /[^ \\t\\r\\n]+/g, m;
        doc.setFont(/times/i.test(cs.fontFamily) ? 'times' : 'helvetica', parseInt(cs.fontWeight, 10) >= 600 ? 'bold' : 'normal');
        doc.setFontSize(parseFloat(cs.fontSize) * 0.75); doc.setTextColor(c[0], c[1], c[2]);
        var ls = parseFloat(cs.letterSpacing) || 0, up = cs.textTransform === 'uppercase';
        while ((m = re.exec(node.data))) {
          var parts = [];
          rg.setStart(node, m.index); rg.setEnd(node, m.index + m[0].length);
          if (rg.getClientRects().length < 2) parts.push({ t: m[0], r: rg.getBoundingClientRect() });
          else for (var i = 0; i < m[0].length; i++) {   // a word broken over two lines: gather it letter by letter
            rg.setStart(node, m.index + i); rg.setEnd(node, m.index + i + 1);
            var q = rg.getBoundingClientRect(), last = parts[parts.length - 1];
            if (last && Math.abs(last.r.top - q.top) < 2) last.t += m[0][i]; else parts.push({ t: m[0][i], r: q });
          }
          parts.forEach(function (w) { doc.text(up ? w.t.toUpperCase() : w.t, X(w.r.left), Y(w.r.top + ascent(cs)), { charSpace: mm(ls) }); });
        }
      }
      sh.removeChild(probe);
    } finally { fit.style.zoom = keep; }
  }
  function pdf() {
    var J = P.jspdf && P.jspdf.jsPDF;
    if (!J) { alert('The PDF library has not loaded. Check the internet connection and try again.'); return; }
    var btn = document.getElementById('utPrint'), tm = document.getElementById('utTime'), t0 = Date.now();
    btn.disabled = true; tm.textContent = 'Preparing the PDF…';
    setTimeout(function () {
      try {
        var doc = new J({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
        drawHeading(doc); drawBody(doc);
        doc.save('Letter of Undertaking.pdf');
        try { P.logEvent('print', 'Letter of Undertaking (PDF)'); } catch (e) {}
        tm.textContent = 'Ready in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s';
      } catch (e) { tm.textContent = ''; alert('The PDF could not be created: ' + (e && e.message ? e.message : e)); }
      btn.disabled = false;
    }, 30);
  }
  document.getElementById('utPrint').addEventListener('click', pdf);
  // ── Subjects: the paper this letter concerns, listed in timetable order with the declared total of scripts for each.
  //    They come from the Print page (the same nine subjects and totals as the Return sheet summary). One is picked per letter. ──
  var SEL = {}, SAVED = null;
  try { SEL = JSON.parse(P.sessionStorage.getItem('sd.utSel') || '{}') || {}; } catch (e) { SEL = {}; }
  var subsBox = document.getElementById('utSubs'), clr = document.getElementById('utClr');
  function figure(n) { return n === null || n === undefined ? '–' : Number(n).toLocaleString('en-US'); }   // a dash: no figure recorded yet for that paper
  function save() { try { P.sessionStorage.setItem('sd.utSel', JSON.stringify(SEL)); } catch (e) {} }
  function drawRows() {   // the picked subject's row; a blank row to write on when none is picked
    var tb = document.getElementById('utRows'), list = window.sdUtSelected();
    tb.textContent = '';
    (list.length ? list : [null]).forEach(function (s) {
      var tr = document.createElement('tr');
      (s ? [s.dayLabel, s.date, s.name, figure(s.total)] : ['', '', '', '']).forEach(function (v) { var td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
      tb.appendChild(tr);
    });
  }
  function showClr() { clr.hidden = !Object.keys(SEL).length && !document.getElementById('utMda').textContent; }
  function wrap(on) {   // skeleton only: put each run of text in a span, and take the spans out again afterwards
    Array.prototype.forEach.call(document.querySelectorAll('#utPage .sx'), function (x) { var p = x.parentNode; p.replaceChild(x.firstChild, x); p.normalize(); });
    if (!on) return;
    Array.prototype.forEach.call(document.querySelectorAll('.ut-side .ut-ttl, .ut-side .ut-gl, #utSheet'), function (root) {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
      while ((n = w.nextNode())) if (n.nodeValue.trim() && !n.parentNode.closest('#utMda, #utRows, #utClr')) list.push(n);
      list.forEach(function (t) { var x = document.createElement('span'); x.className = 'sx'; t.parentNode.replaceChild(x, t); x.appendChild(t); });
    });
  }
  function renderUndertaking() {
    var subs = [], sk = true;
    try { sk = !P.sdAnalysis.hasRows(); } catch (e) {}
    document.getElementById('utPage').classList.toggle('sk', sk);
    document.getElementById('utPage').setAttribute('aria-busy', String(sk));
    document.getElementById('utFit').inert = sk;
    document.getElementById('utPrint').disabled = sk;
    wrap(sk);
    try { subs = P.document.getElementById('f-print').contentWindow.sdUndertakingSubjects() || []; } catch (e) { subs = []; }
    SAVED = subs;
    Object.keys(SEL).slice(1).forEach(function (k) { delete SEL[k]; });   // only one pick is kept
    subsBox.textContent = '';
    if (!subs.length) {
      if (sk) ['PSR', 'LGSR', 'English', 'Computer App.', 'Common Law / Local Leg.', 'PSCR', 'General Paper', 'Fin. Reg.', 'Fin. Memo'].forEach(function (n) {   // the same nine buttons the register brings
        var b = document.createElement('button'), a = document.createElement('span'), z = document.createElement('small');
        b.type = 'button'; b.className = 'ut-o'; b.disabled = true; a.textContent = n; z.textContent = '0,000';
        b.appendChild(a); b.appendChild(z); subsBox.appendChild(b);
      });
      var p = document.createElement('p'); p.className = sk ? 'sk-sr' : 'ut-none'; p.textContent = sk ? 'The letter appears once the register is loaded.' : 'No subjects found in this register.'; subsBox.appendChild(p);
      showClr(); drawRows(); return;
    }
    var names = {};
    subs.forEach(function (s) {
      names[s.name] = 1;
      var b = document.createElement('button'), on = !!SEL[s.name];
      b.type = 'button'; b.className = 'ut-o' + (on ? ' on' : ''); b.setAttribute('aria-pressed', String(on)); b.dataset.n = s.name;
      var a = document.createElement('span'); a.textContent = s.name;
      var z = document.createElement('small'); z.textContent = figure(s.total);
      b.appendChild(a); b.appendChild(z); subsBox.appendChild(b);
    });
    Object.keys(SEL).forEach(function (k) { if (!names[k]) delete SEL[k]; });   // a picked subject that is no longer listed drops out
    showClr();
    drawRows();
  }
  subsBox.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-n]'); if (!b) return;
    var n = b.dataset.n; var was = SEL[n]; SEL = {}; if (!was) SEL[n] = 1;   // one subject per letter: picking another replaces it
    save(); renderUndertaking();
  });
  clr.addEventListener('click', function () { SEL = {}; save(); mda.textContent = ''; keep(); shut(); renderUndertaking(); });
  window.sdUtSelected = function () { return (SAVED || []).filter(function (s) { return SEL[s.name]; }); };   // the picked subjects, with day, date and declared total: what the letter will be filled from
  window.renderUndertaking = renderUndertaking;
  renderUndertaking();
  // ── MDA blank: type straight into the letter; the official list (js/mdas.js) suggests names. Free text is allowed. ──
  var mda = document.getElementById('utMda'), ml = document.getElementById('utMdaList'), found = [], at = 0;
  function norm(t) {   // lower case, "&" read as "and", punctuation ignored; map[i] is where letter i sits in the original
    var out = '', map = [];
    for (var i = 0; i < t.length; i++) {
      var c = t[i].toLowerCase(), add = c === '&' ? 'and' : /[a-z0-9]/.test(c) ? c : ' ';
      for (var j = 0; j < add.length; j++) { if (add[j] === ' ' && (!out || out.slice(-1) === ' ')) continue; out += add[j]; map.push(i); }
    }
    return { s: out, map: map };
  }
  function keep() { try { P.sessionStorage.setItem('sd.utMda', mda.textContent); } catch (e) {} showClr(); }
  function shut() { ml.hidden = true; mda.setAttribute('aria-expanded', 'false'); }
  function mark() { Array.prototype.forEach.call(ml.children, function (li, i) { li.classList.toggle('on', i === at); li.setAttribute('aria-selected', String(i === at)); if (i === at) li.scrollIntoView({ block: 'nearest' }); }); }
  function suggest() {
    var q = norm(mda.textContent).s.trim();
    found = !q ? [] : (P.MDA_LIST || []).map(function (name) { var n = norm(name); return { name: name, map: n.map, i: n.s.indexOf(q), len: q.length }; })
      .filter(function (m) { return m.i > -1; })
      .sort(function (a, b) { return (a.i ? 1 : 0) - (b.i ? 1 : 0); }).slice(0, 8);
    ml.textContent = ''; at = 0;
    if (!found.length || (found.length === 1 && found[0].name === mda.textContent)) { shut(); return; }
    found.forEach(function (m) {
      var li = document.createElement('li'), from = m.map[m.i], to = m.map[m.i + m.len - 1] + 1, b = document.createElement('b');
      li.setAttribute('role', 'option'); b.textContent = m.name.slice(from, to);
      li.append(m.name.slice(0, from), b, m.name.slice(to)); ml.appendChild(li);
    });
    ml.hidden = false; mda.setAttribute('aria-expanded', 'true'); mark(); place();
  }
  function place() {   // under the line where the typing is
    if (ml.hidden) return;
    var rs = mda.getClientRects(), r = rs[rs.length - 1], first = rs[0];
    ml.style.left = Math.max(8, Math.min(first.left, window.innerWidth - ml.offsetWidth - 8)) + 'px';
    ml.style.top = (r.bottom + 6) + 'px';
  }
  function pick(i) {
    if (!found[i]) return;
    mda.textContent = found[i].name; keep(); shut();
    var sel = window.getSelection(); sel.selectAllChildren(mda); sel.collapseToEnd();
  }
  mda.addEventListener('input', function () {
    if (!mda.textContent) mda.textContent = '';
    if (mda.textContent.length > 150) { mda.textContent = mda.textContent.slice(0, 150); window.getSelection().selectAllChildren(mda); window.getSelection().collapseToEnd(); }
    keep(); suggest();
  });
  mda.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); if (!ml.hidden) pick(at); }
    else if (ml.hidden) return;
    else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); at = (at + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length; mark(); }
    else if (e.key === 'Escape') { e.preventDefault(); shut(); }
  });
  mda.addEventListener('paste', function (e) { e.preventDefault(); document.execCommand('insertText', false, e.clipboardData.getData('text').replace(/\\s+/g, ' ')); });
  mda.addEventListener('blur', shut);
  ml.addEventListener('mousedown', function (e) { e.preventDefault(); var li = e.target.closest('li'); if (li) pick(Array.prototype.indexOf.call(ml.children, li)); });
  document.getElementById('utPage').addEventListener('scroll', place); window.addEventListener('resize', place);
  try { mda.textContent = P.sessionStorage.getItem('sd.utMda') || ''; } catch (e) {}
  showClr();
  // the register was loaded, replaced or removed while this page is open: redraw once the Print page has the new rows
  window.setRows = function () { shut(); setTimeout(renderUndertaking, 0); };
  window.clearAll = function () {};   // the main page calls this on every frame when the search is cleared
})();
</script>
</body>
</html>
`;
