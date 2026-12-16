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
.ut-dg{margin:6px 0 -1px;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#c4962a}.ut-dg:first-child{margin-top:0}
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
/* the A4 sheet: 210 x 297 mm, the same heading as the return sheets */
.pg{width:210mm;min-height:297mm;padding:12mm;display:flex;flex-direction:column;background:#fff;box-shadow:0 8px 24px -10px rgba(18,5,9,.55);color:#111;font-family:Arial,Helvetica,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.ut-hd{display:flex;align-items:center;justify-content:center;gap:3.5mm}
.ut-hd img{display:block;width:12mm;height:11mm}
.ut-tx{text-align:center}
.ut-org{font:700 8.5px/1.45 Arial,Helvetica,sans-serif;letter-spacing:1.6px;text-transform:uppercase;color:#6d1f2e}
.ut-ttl{font:700 14px/1.25 "Times New Roman",Times,serif;color:#111;margin:.2mm 0}
.ut-sub{font:700 10px/1.45 Arial,Helvetica,sans-serif;letter-spacing:1.5px;color:#111}
.ut-rule{margin:1.6mm 0 0}.ut-rule i{display:block;height:.25mm;background:#6d1f2e}.ut-rule i+i{margin-top:.45mm}
#utBody{flex:1 1 auto}
@media(max-width:860px){.ut-split{flex-direction:column;min-height:0}.ut-side{position:static;height:auto;flex:0 0 auto;border-right:0;border-bottom:3px solid #c4962a;box-shadow:none}}
@media print{@page{size:A4;margin:0}#slipFooter,.ut-side{display:none!important}#utPage{position:static;overflow:visible;background:#fff}.ut-split{display:block;min-height:0}.ut-main{padding:0;background:#fff}.ut-fit{zoom:1!important}.pg{box-shadow:none;min-height:297mm}}
</style>
</head>
<body>
<section id="utPage" aria-label="Letter of Undertaking">
  <div class="ut-split">
    <aside class="ut-side" aria-label="Letter of Undertaking options">
      <button type="button" class="lg-btn ghost" id="utBack"><span class="arw arw-l" aria-hidden="true">&larr;</span> Back</button>
      <div class="ut-ttl"><span class="ut-k">Legal document</span><h2>Letter of Undertaking</h2><span class="ut-sub">To be signed by the collector and the supervising officer</span></div>
      <div class="ut-grp"><div class="ut-gl"><span id="utSl">Subjects</span><button type="button" id="utClr" hidden>Clear</button></div><div class="ut-opts" id="utSubs" role="group" aria-labelledby="utSl"></div></div>
      <p class="ut-tip">Pick the subjects this letter concerns. The figure beside each is the declared total of scripts from the return sheets.</p>
      <div class="ut-dl"><button type="button" class="lg-btn" id="utPrint"><span class="arw arw-d" aria-hidden="true">&#11015;</span> Download PDF</button><div class="ut-time" id="utTime"></div></div>
    </aside>
    <div class="ut-main">
      <div class="ut-fit" id="utFit">
        <section class="pg" id="utSheet" aria-label="Letter of Undertaking, A4 sheet">
          <div class="ut-hd"><img id="utCrest" alt=""><div class="ut-tx"><div class="ut-org" id="utOrg">Oyo State Civil / Public Service</div><div class="ut-ttl" id="utTtl">2026 Compulsory Confirmation Examination</div><div class="ut-sub" id="utSub">LETTER OF UNDERTAKING</div></div></div>
          <div class="ut-rule"><i></i><i></i></div>
          <div id="utBody"></div>
        </section>
      </div>
    </div>
  </div>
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
      return mm(g('utBody').getBoundingClientRect().top - s0.top);   // where the wording starts
    } finally { fit.style.zoom = keep; }
  }
  function drawBody(doc, y) {   // the wording and the signature blocks (collector, supervising officer) are drawn here, from y downwards
    return y;
  }
  function pdf() {
    var J = P.jspdf && P.jspdf.jsPDF;
    if (!J) { alert('The PDF library has not loaded. Check the internet connection and try again.'); return; }
    var btn = document.getElementById('utPrint'), tm = document.getElementById('utTime'), t0 = Date.now();
    btn.disabled = true; tm.textContent = 'Preparing the PDF…';
    setTimeout(function () {
      try {
        var doc = new J({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
        drawBody(doc, drawHeading(doc));
        doc.save('Letter of Undertaking.pdf');
        try { P.logEvent('print', 'Letter of Undertaking (PDF)'); } catch (e) {}
        tm.textContent = 'Ready in ' + ((Date.now() - t0) / 1000).toFixed(1) + ' s';
      } catch (e) { tm.textContent = ''; alert('The PDF could not be created: ' + (e && e.message ? e.message : e)); }
      btn.disabled = false;
    }, 30);
  }
  document.getElementById('utPrint').addEventListener('click', pdf);
  // ── Subjects: the papers this letter concerns, in timetable order, with the declared total of scripts for each.
  //    They come from the Print page (the same nine subjects and totals as the Return sheet summary). Several can be picked. ──
  var SEL = {}, SAVED = null;
  try { SEL = JSON.parse(P.sessionStorage.getItem('sd.utSel') || '{}') || {}; } catch (e) { SEL = {}; }
  var subsBox = document.getElementById('utSubs'), clr = document.getElementById('utClr');
  function figure(n) { return n === null || n === undefined ? '–' : Number(n).toLocaleString('en-US'); }   // a dash: no figure recorded yet for that paper
  function save() { try { P.sessionStorage.setItem('sd.utSel', JSON.stringify(SEL)); } catch (e) {} }
  function renderUndertaking() {
    var subs = [];
    try { subs = P.document.getElementById('f-print').contentWindow.sdUndertakingSubjects() || []; } catch (e) { subs = []; }
    SAVED = subs;
    subsBox.textContent = '';
    if (!subs.length) {
      var p = document.createElement('p'); p.className = 'ut-none'; p.textContent = 'The subjects appear here once the register is loaded.'; subsBox.appendChild(p);
      clr.hidden = true; return;
    }
    var names = {}, day = '';
    subs.forEach(function (s) {
      names[s.name] = 1;
      if (s.day !== day) {
        day = s.day;
        var h = document.createElement('div'); h.className = 'ut-dg'; h.textContent = s.dayLabel + (s.date ? ' · ' + s.date : ''); subsBox.appendChild(h);
      }
      var b = document.createElement('button'), on = !!SEL[s.name];
      b.type = 'button'; b.className = 'ut-o' + (on ? ' on' : ''); b.setAttribute('aria-pressed', String(on)); b.dataset.n = s.name;
      var a = document.createElement('span'); a.textContent = s.name;
      var z = document.createElement('small'); z.textContent = figure(s.total);
      b.appendChild(a); b.appendChild(z); subsBox.appendChild(b);
    });
    Object.keys(SEL).forEach(function (k) { if (!names[k]) delete SEL[k]; });   // a picked subject that is no longer listed drops out
    clr.hidden = !Object.keys(SEL).length;
  }
  subsBox.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('button[data-n]'); if (!b) return;
    var n = b.dataset.n; if (SEL[n]) delete SEL[n]; else SEL[n] = 1;
    save(); renderUndertaking();
  });
  clr.addEventListener('click', function () { SEL = {}; save(); renderUndertaking(); });
  window.renderUndertaking = renderUndertaking;
  window.sdUtSelected = function () { return (SAVED || []).filter(function (s) { return SEL[s.name]; }); };   // the picked subjects, with day, date and declared total: what the letter will be filled from
  renderUndertaking();
  window.clearAll = function () {};   // the main page calls this on every frame when the search is cleared
})();
</script>
</body>
</html>
`;
