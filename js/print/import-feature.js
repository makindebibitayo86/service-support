/* ---- Load previous work: read an Excel this same sheet gave out earlier and fill only the EMPTY scores (nothing already typed is ever overwritten) ---- */
var ld=$('ld'),ldf=$('ldf');
function ur16(b,o){return b[o]|(b[o+1]<<8)}
function ur32(b,o){return(b[o]|(b[o+1]<<8)|(b[o+2]<<16)|(b[o+3]<<24))>>>0}
function inflate(raw){if(typeof DecompressionStream==='undefined')return Promise.reject(new Error('inflate'));
 var ds=new DecompressionStream('deflate-raw'),w=ds.writable.getWriter();w.write(raw);w.close();
 return new Response(ds.readable).arrayBuffer().then(function(a){return new Uint8Array(a)})}
function unzip(buf){var b=new Uint8Array(buf),e=-1,i,out={},jobs=[],dec=new TextDecoder('utf-8'),n,p,k;
 for(i=b.length-22;i>=0&&i>=b.length-65600;i--){if(ur32(b,i)===0x06054b50){e=i;break}}
 if(e<0)return Promise.reject(new Error('zip'));
 n=ur16(b,e+10);p=ur32(b,e+16);
 for(k=0;k<n&&ur32(b,p)===0x02014b50;k++){
  var m=ur16(b,p+10),cs=ur32(b,p+20),nl=ur16(b,p+28),xl=ur16(b,p+30),cl=ur16(b,p+32),lo=ur32(b,p+42),nm=dec.decode(b.subarray(p+46,p+46+nl));
  p+=46+nl+xl+cl;
  if(!/^xl\/(worksheets\/sheet1\.xml|sharedStrings\.xml)$/.test(nm))continue;
  var s=lo+30+ur16(b,lo+26)+ur16(b,lo+28),raw=b.subarray(s,s+cs);
  jobs.push((m===0?Promise.resolve(raw):m===8?inflate(raw):Promise.reject(new Error('zip'))).then((function(nm){return function(d){out[nm]=dec.decode(d)}})(nm)))}
 return Promise.all(jobs).then(function(){return out})}
function readCells(x){var P=new DOMParser(),sh=[],doc,cells={};
 if(x['xl/sharedStrings.xml']){doc=P.parseFromString(x['xl/sharedStrings.xml'],'application/xml');
  [].forEach.call(doc.getElementsByTagName('si'),function(si){sh.push([].map.call(si.getElementsByTagName('t'),function(t){return t.textContent}).join(''))})}
 doc=P.parseFromString(x['xl/worksheets/sheet1.xml'],'application/xml');
 if(doc.getElementsByTagName('parsererror').length)throw new Error('xml');
 [].forEach.call(doc.getElementsByTagName('c'),function(c){var ref=c.getAttribute('r'),t=c.getAttribute('t'),v,q;if(!ref)return;
  if(t==='inlineStr')v=[].map.call(c.getElementsByTagName('t'),function(z){return z.textContent}).join('');
  else{q=c.getElementsByTagName('v')[0];v=q?q.textContent:'';if(t==='s')v=sh[parseInt(v,10)]||''}
  cells[ref]=String(v).trim()});
 return cells}
function readSheet(cells){var info={name:'',code:'',zone:'',subject:'',rows:[]},r,hdr=0,a;
 for(r=1;r<=40;r++){a=(cells['A'+r]||'').toLowerCase();
  if(a==='examiner')info.name=cells['B'+r]||'';
  else if(a==='sheet code')info.code=cells['B'+r]||'';
  else if(a==='zone')info.zone=cells['B'+r]||'';
  else if(a==='subject')info.subject=cells['B'+r]||'';
  else if(a==='s/n'&&/exam\s*number/i.test(cells['C'+r]||'')){hdr=r;break}}
 if(!hdr||!info.code)return null;
 for(r=hdr+1;r<=hdr+R.length+300;r++){var ex=cells['C'+r],sc=cells['E'+r],f;
  if(!ex)continue;
  if(sc&&/^\d+(\.\d+)?$/.test(sc)){f=Math.round(parseFloat(sc)*10)/10;if(f>=0&&f<=100)sc=String(f);else sc=''}else sc='';
  info.rows.push([ex,sc])}
 return info}
function nameKey(s){return String(s).toLowerCase().replace(/[^a-z0-9\u00c0-\uffff ]+/g,' ').split(/\s+/).filter(Boolean).sort().join(' ')}
function mergeIn(info){var me=$('exName').value.trim(),byE={},filled=0,same=0,kept=0,none=0,blank=0;
 if(info.code!==D.code){toast('err','That Excel is for a different sheet','It is for: '+([info.zone,info.subject].filter(Boolean).join(' \u00b7 ')||'unknown')+'\nThis page is for: '+[S.zone,S.subject].filter(Boolean).join(' \u00b7 ')+'\nChoose the Excel you downloaded from this same sheet.',7000);return}
 if(!info.name||nameKey(info.name)!==nameKey(me)){toast('err','That Excel belongs to another examiner','Name in the file: '+(info.name||'(none)')+'\nName on this page: '+me+'\nType the same name as in the file, then load it again.',7000);return}
 R.forEach(function(r){byE[nz(r.exam)]=r.exam});
 info.rows.forEach(function(q){var k=byE[nz(q[0])];
  if(!k){none++;return}
  if(!q[1]){blank++;return}
  if(!SC[k]){SC[k]=q[1];filled++}
  else if(SC[k]===q[1])same++;
  else kept++});
 if(filled)draw();
 var L=[];if(filled)L.push(filled+' new score'+(filled===1?'':'s')+' filled in');
 if(same)L.push(same+' already the same here');
 if(kept)L.push(kept+' already had a different score here (yours kept, not overwritten)');
 if(none)L.push(none+' exam number'+(none===1?'':'s')+' not on this sheet (skipped)');
 if(!filled){toast('warn','Nothing new to add',(L.join('\n')||'The file has no scores.')+'\nEvery score in that Excel is already here or blank.',6500);return}
 note('Earlier work loaded \u00b7 '+filled+' new score'+(filled===1?'':'s')+' filled in.',false,9000);
 toast('ok','Earlier work loaded',L.join('\n')+'\nDownload Excel again to keep the combined work.',7000);save()}
function loadPrev(file){
 var bad=function(){toast('err','Could not read that file','Choose the .xlsx file that this Score Sheet gave you when you pressed Download Excel.',6000)};
 var fr=new FileReader();
 fr.onerror=bad;
 fr.onload=function(){unzip(fr.result).then(function(x){if(!x['xl/worksheets/sheet1.xml'])throw new Error('zip');var info=readSheet(readCells(x));if(!info)throw new Error('fmt');mergeIn(info)}).catch(bad)};
 fr.readAsArrayBuffer(file)}
ld.addEventListener('click',function(){
 if(!nmOk()){toast('err','Please type your name first','Type your name in the Examiner box (the same name you used before), then press Load previous work.',4500);$('exName').focus();return}
 ldf.value='';ldf.click()});
ldf.addEventListener('change',function(){var f=ldf.files&&ldf.files[0];if(f)loadPrev(f)});
