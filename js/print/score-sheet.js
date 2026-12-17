// Print page helpers: score sheet and Examiner file.
// Loaded by pages/print.js before its main program. Nothing here may use a variable that lives inside that program.

  var MSCATS = [['m', 'Mainstream', 'Mainstream'], ['l', 'Local Govt', 'Local Government'], ['u', 'Not classified', 'Not classified']], MSCADS = [['o', 'Officers'], ['s', 'Sub-Officers']];   // [key, button, name on the sheet]
  var MSP = [   // [short name, paper key (as the register is read above), full name, day]
    ['PSR', 'public service rules (vol.i) 2013', 'Public Service Rules (Vol.I) 2013', 0], ['LGSR', 'local government staff regulations', 'Local Government Staff Regulations', 0],
    ['English', 'use of english language', 'Use of English Language', 0], ['Computer App.', 'computer appreciation test', 'Computer Appreciation Test', 0],
    ['Common Law', 'common law', 'Common Law', 1], ['Local Legislation', 'local legislation', 'Local Legislation', 1],
    ['PSCR', 'public service commission regulations, 1978', 'Public Service Commission Regulations, 1978', 1], ['General Paper', 'general paper', 'General Paper', 1],
    ['Fin. Reg.', 'financial regulations 2013 (psr vol. ii)', 'Financial Regulations 2013 (PSR Vol. II)', 1], ['Fin. Memo', 'financial memoranda', 'Financial Memoranda', 1]
  ];
  var MSALLSUB = 10;
  var MSCSS = "@page{size:A4 portrait;margin:0}html,body{margin:0;padding:0}.pg{width:210mm;height:297mm;padding:7mm 10mm 5mm;display:flex;flex-direction:column;break-after:page;overflow:hidden;background:#fff}.pg:last-child{break-after:auto}.hd{padding-bottom:1.6mm;margin-bottom:2mm}.hd{justify-content:center;gap:3.5mm}.hd>div{flex:0 0 auto}.hd img{width:12mm;height:12mm}.hd>span{display:none}.org{font-size:8.5px}.ttl{font-size:14px;margin:1px 0}.hd .sub{font-size:10px}.st{table-layout:fixed;margin:0 0 2mm}.st td{border:1px solid #666;padding:.9mm 2.2mm 1.1mm;vertical-align:top}.st .k{display:block;font-size:6.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6d1f2e}.st .v{display:block;font-size:11px;font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.st td.cat{background:#f1e6e8}.pg .st td{padding:1.4mm 3mm 1.6mm}.pg .st .k{font-size:6.5px;letter-spacing:.14em;margin-bottom:.6mm}.pg .st .v{font-size:12px;white-space:normal;overflow:visible;text-overflow:clip}.pg .st:nth-of-type(1) td{padding-left:2.4mm;padding-right:2mm}.pg .st:nth-of-type(1) td{border-top:1.4px solid #6d1f2e}.pg .st:nth-of-type(2) td{height:11mm}.pg .st:nth-of-type(2) .v{font-size:12px}.lt{table-layout:fixed;margin-top:1mm}.lt th{border:1px solid #444;background:#f1e6e8;padding:0 1.2mm;height:8mm;font-size:7.5px;text-align:left;line-height:1.1;vertical-align:middle}.lt td{border:1px solid #777;padding:0 1.2mm;height:6.1mm;font-size:8px;line-height:1.1;vertical-align:middle;overflow:hidden}.lt .c2{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;line-clamp:2;overflow:hidden;overflow-wrap:anywhere}.lt th.n,.lt td.n{text-align:center;padding:0 .6mm}.lt tbody tr:nth-child(even) td{background:#faf5f6}.pf{margin-top:auto;display:flex;justify-content:space-between;gap:10mm;padding-top:1.5mm;font-size:7.5px;color:#666}.st.sa{margin-bottom:-1px}.st .v .bl{display:inline-block;width:13mm;height:1em;margin-right:2mm;border-bottom:1px solid #333;vertical-align:baseline}.st .v{font-size:12px}.lt th{height:12mm;font-size:9px;line-height:1.2}.lt th.sg{text-align:center}.lt th .ts{display:block;margin-top:3px;font-size:7.5px;font-weight:400;line-height:1.2;color:#555}.lt th .ts.sgn{margin-top:3px;font-size:6.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#6d1f2e}.lt td{height:7.4mm;font-size:11px}.lt tbody tr:nth-child(even) td{background:#fff}.lt th{height:10mm;font-size:9.5px;text-align:left}.lt th.sg{text-align:center}.lt td{height:7.3mm;font-size:11px}.lt td.n{text-align:center;color:#777}.lt td.ct{font-size:9px}.lt tbody tr:nth-child(even) td{background:#faf5f6}";
  var MSFIT = '(function(){var b=document.body,W=794;function fit(){var w=document.documentElement.clientWidth,z=Math.min(1,(w-40)/W);b.style.zoom=z>.2?z:.2}fit();addEventListener("resize",fit);addEventListener("keydown",function(e){if(e.key==="Escape"){if(e.target&&e.target.tagName==="INPUT"){e.target.blur();return}parent.postMessage({msClose:1},"*")}})})();';
  var MSIN = '.lt td.sc{padding:0;background:#fff;position:relative}.lt td.sc input{position:absolute;left:0;top:0;width:100%;height:100%;box-sizing:border-box;display:block;margin:0;padding:0;border:0;border-radius:0;background:transparent;outline:0;font:700 10px Arial,Helvetica,sans-serif;color:#111;text-align:center}@media screen{.lt td.sc input{cursor:text}.lt td.sc:hover input{background:#fdf7e6}.lt td.sc input:focus{background:#fff3cd;box-shadow:inset 0 0 0 2px #c4962a}.lt td.sc.ok input{background:#e4f3e9}}';
  function msClean(v) {   // a score out of 100: up to three digits and one decimal place
    v = String(v || '').replace(/[^0-9.]/g, ''); var d = v.indexOf('.');
    if (d >= 0) v = v.slice(0, d).slice(0, 3) + '.' + v.slice(d + 1).replace(/\./g, '').slice(0, 1); else v = v.slice(0, 3);
    while (v && parseFloat(v) > 100) v = v.slice(0, -1);
    return v;
  }
  function msEditFn() {   // runs inside the sheet's own frame: digits and one decimal point, up to 100; Enter and the arrow keys move between cells
    var d = document;
    function clean(v) {
      v = String(v || '').replace(/[^0-9.]/g, ''); var x = v.indexOf('.');
      if (x >= 0) v = v.slice(0, x).slice(0, 3) + '.' + v.slice(x + 1).replace(/\./g, '').slice(0, 1); else v = v.slice(0, 3);
      while (v && parseFloat(v) > 100) v = v.slice(0, -1);
      return v;
    }
    d.addEventListener('input', function (ev) {
      var i = ev.target; if (!i || i.className !== 'mv') return;
      var c = clean(i.value); if (c !== i.value) i.value = c;
      i.parentNode.className = 'sc' + (c ? ' ok' : '');
      parent.postMessage({ msSet: { k: i.getAttribute('data-k'), v: c.replace(/\.$/, '') } }, '*');
    });
    d.addEventListener('focusin', function (ev) { var i = ev.target; if (i && i.className === 'mv') i.select(); });
    d.addEventListener('focusout', function (ev) { var i = ev.target; if (i && i.className === 'mv' && /\.$/.test(i.value)) { i.value = i.value.slice(0, -1); } });
    d.addEventListener('keydown', function (ev) {
      var i = ev.target; if (!i || i.className !== 'mv') return;
      var k = ev.key, all = [].slice.call(d.querySelectorAll('input.mv')), n = all.indexOf(i), t = null;
      if (k === 'Enter' || k === 'ArrowDown') t = all[n + (k === 'Enter' && ev.shiftKey ? -1 : 1)];
      else if (k === 'ArrowUp') t = all[n - 1];
      else return;
      ev.preventDefault(); if (t) t.focus();
    });
  }
  function msLab(a, v) { for (var q = 0; q < a.length; q++) if (a[q][0] === v) return a[q]; return a[0]; }
  function exmSum(list) { var h = 5381, s = list.join('|'), k; for (k = 0; k < s.length; k++) h = ((h * 33) ^ s.charCodeAt(k)) >>> 0; return h.toString(36).toUpperCase(); }   // checksum of the ordered exam numbers
  function exmSave(blob, name) { var url = URL.createObjectURL(blob), a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 4000); }
  // ── Locked Excel marksheet: written by hand (the Excel library cannot lock cells). Only the Examiner box and the Score column are open; names, exam numbers and centres are locked, rows cannot be added or deleted ──
  var MSXPW = 'SlipDesk2026';   // the password on every locked sheet. Keep it with the ICT desk; it is never written into the zip. Change it here if you want another
  function msXml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g, ''); }
  function msXHash(pw) { var h = 0, i, v; for (i = 0; i < pw.length; i++) { v = pw.charCodeAt(i) << (i + 1); h ^= ((v & 0x7FFF) | (v >> 15)); } h ^= pw.length; h ^= 0xCE4B; return (h & 0xFFFF).toString(16).toUpperCase(); }
  function msXc(ref, v, st) {
    if (v === '' || v == null) return '<c r="' + ref + '" s="' + st + '"/>';
    if (typeof v === 'number') return '<c r="' + ref + '" s="' + st + '"><v>' + v + '</v></c>';
    return '<c r="' + ref + '" s="' + st + '" t="inlineStr"><is><t xml:space="preserve">' + msXml(v) + '</t></is></c>';
  }
