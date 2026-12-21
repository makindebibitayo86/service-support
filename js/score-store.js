// Score store: the examiners' scores, kept in this browser so the Result page can fill in each candidate's slip.
// Examiners send back the Excel from their Examiner file. Load those Excel files here (any number at once) and every score is saved
// on this computer, keyed by Exam Number + subject. Nothing is sent anywhere. The Result page asks window.sdScores for a candidate's scores.
(function () {
  'use strict';
  var KEY = 'slipdesk.scores.v1';
  // S.sub = subject names (a score is stored against the subject's position in this list); S.s = { EXAM NUMBER: { subjectPosition: score } };
  // S.sheets = one line per examiner sheet loaded (for the summary only)
  var S = { v: 1, sub: [], s: {}, sheets: {} };
  var rev = 0;   // goes up on every load or clear, so an open Score Sheet knows to redraw
  var memOnly = false;   // true when the browser would not let us save (private window, storage blocked)

  try {
    var raw = localStorage.getItem(KEY), j = raw && JSON.parse(raw);
    if (j && j.v === 1 && j.s && j.sub) S = j;
  } catch (e) { memOnly = true; }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); memOnly = false; return true; } catch (e) { memOnly = true; return false; }
  }
  function nk(v) { return String(v == null ? '' : v).trim().toUpperCase(); }                 // exam number key
  function sk(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim().toLowerCase(); }   // subject key
  function subjIdx(name) {
    var k = sk(name), i;
    for (i = 0; i < S.sub.length; i++) if (sk(S.sub[i]) === k) return i;
    S.sub.push(String(name).replace(/\s+/g, ' ').trim());
    return S.sub.length - 1;
  }
  function subjFind(name) {
    var k = sk(name), i;
    for (i = 0; i < S.sub.length; i++) if (sk(S.sub[i]) === k) return i;
    return -1;
  }

  // ---- Read one examiner Excel: the sheet that the Examiner file's Download Excel button gave out ----
  function parseBook(buf) {
    if (typeof XLSX === 'undefined') throw new Error('reader');
    var wb = XLSX.read(new Uint8Array(buf), { type: 'array' }), ws = wb.Sheets[wb.SheetNames[0]];
    if (!ws) throw new Error('format');
    var aoa = XLSX.utils.sheet_to_json(ws, { header: 1, defval: '', raw: true });
    var info = { name: '', code: '', zone: '', subject: '', rows: [], blank: 0 }, hdr = -1, ce = 2, cs = 4, r, c, a, row;
    for (r = 0; r < Math.min(aoa.length, 60); r++) {
      row = aoa[r] || []; a = String(row[0] == null ? '' : row[0]).trim().toLowerCase();
      if (/^examiner\b/.test(a)) info.name = String(row[1] == null ? '' : row[1]).trim();
      else if (a === 'sheet code') info.code = String(row[1] == null ? '' : row[1]).trim();
      else if (a === 'zone') info.zone = String(row[1] == null ? '' : row[1]).trim();
      else if (a === 'subject') info.subject = String(row[1] == null ? '' : row[1]).trim();
      else {
        var hasEx = -1, hasSc = -1;
        for (c = 0; c < row.length; c++) {
          var t = String(row[c] == null ? '' : row[c]).trim();
          if (/^exam\s*(number|no\.?)$/i.test(t)) hasEx = c;
          else if (/^score/i.test(t)) hasSc = c;
        }
        if (hasEx > -1) { hdr = r; ce = hasEx; if (hasSc > -1) cs = hasSc; break; }
      }
    }
    if (hdr < 0 || !info.subject) return null;   // not an examiner Excel
    for (r = hdr + 1; r < aoa.length; r++) {
      row = aoa[r] || []; var ex = nk(row[ce]); if (!ex) continue;
      var sc = String(row[cs] == null ? '' : row[cs]).trim();
      if (/^\d+(\.\d+)?$/.test(sc)) {
        var f = Math.round(parseFloat(sc) * 10) / 10;
        if (f >= 0 && f <= 100) { info.rows.push([ex, f]); continue; }
      }
      info.blank++;
    }
    return info;
  }

  // Read the chosen files: resolves with [{ file, info }  or  { file, error }]
  function read(files) {
    var list = [].slice.call(files || []);
    return Promise.all(list.map(function (f) {
      return new Promise(function (res) {
        var fr = new FileReader();
        fr.onerror = function () { res({ file: f.name, error: 'It could not be opened.' }); };
        fr.onload = function () {
          try {
            var info = parseBook(fr.result);
            res(info ? { file: f.name, info: info } : { file: f.name, error: 'This is not an examiner Excel (no Subject and Exam Number found).' });
          } catch (e) {
            res({ file: f.name, error: e && e.message === 'reader' ? 'The Excel reader has not loaded. Check the internet connection and reload the page.' : 'It could not be read as an Excel file.' });
          }
        };
        fr.readAsArrayBuffer(f);
      });
    }));
  }

  // How many scores in these files differ from what is already stored (so the page can ask before replacing)
  function differ(parsed) {
    var n = 0;
    parsed.forEach(function (p) {
      if (!p.info) return;
      var si = subjFind(p.info.subject); if (si < 0) return;
      p.info.rows.forEach(function (q) { var e = S.s[q[0]]; if (e && e[si] != null && e[si] !== q[1]) n++; });
    });
    return n;
  }

  // Put the scores in the store. replace = true: a score that differs from the stored one is replaced; false: the stored one is kept.
  function merge(parsed, replace) {
    var out = { added: 0, same: 0, replaced: 0, kept: 0, blank: 0, files: 0, saved: true };
    parsed.forEach(function (p) {
      if (!p.info) return;
      var si = subjIdx(p.info.subject);
      p.info.rows.forEach(function (q) {
        var e = S.s[q[0]] || (S.s[q[0]] = {});
        if (e[si] == null) { e[si] = q[1]; out.added++; }
        else if (e[si] === q[1]) out.same++;
        else if (replace) { e[si] = q[1]; out.replaced++; }
        else { out.kept++; return; }
        // who marked this score (for the Examiner box on the Score Sheet)
        var by = S.by || (S.by = {});
        (by[q[0]] || (by[q[0]] = {}))[si] = p.info.name;
      });
      out.blank += p.info.blank; out.files++;
      S.sheets[p.info.code || p.file] = { zone: p.info.zone, subject: p.info.subject, examiner: p.info.name, file: p.file, at: new Date().toISOString(), n: p.info.rows.length };
    });
    rev++;
    out.saved = save();
    return out;
  }

  function count() {
    var cand = 0, sc = 0, k, i;
    for (k in S.s) { var n = 0; for (i in S.s[k]) n++; if (n) { cand++; sc += n; } }
    return { candidates: cand, scores: sc, sheets: Object.keys(S.sheets).length };
  }
  // One candidate's stored scores: [[subject name, score], ...]
  function of(exam) {
    var e = S.s[nk(exam)], out = [], i;
    if (!e) return out;
    for (i in e) out.push([S.sub[+i], e[i]]);
    return out;
  }
  // One candidate's score in a paper: { score, examiner } or null. names = the subject names that paper may be stored under
  function get(exam, names) {
    var k = nk(exam), e = S.s[k], i, si;
    if (!e) return null;
    for (i = 0; i < names.length; i++) {
      si = subjFind(names[i]);
      if (si > -1 && e[si] != null) return { score: e[si], examiner: (S.by && S.by[k] && S.by[k][si]) || '' };
    }
    return null;
  }
  function clear() { rev++; S = { v: 1, sub: [], s: {}, sheets: {} }; try { localStorage.removeItem(KEY); } catch (e) {} }

  window.sdScores = {
    read: read, differ: differ, merge: merge, count: count, of: of, get: get, rev: function () { return rev; }, clear: clear, parse: parseBook,
    sheets: function () { return S.sheets; },
    unsaved: function () { return memOnly; }
  };
})();
