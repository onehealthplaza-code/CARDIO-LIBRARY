{
const LANG=document.documentElement.lang==="en"?"en":"id";
const I18N={
id:{titles:"judul",of:"dari",untitled:"(judul kosong di katalog sumber)",all:{part:"Semua bagian",cat:"Semua kategori",lvl:"Semua level",fmt:"Semua format",aud:"Semua sasaran"},
 part:"Bagian",my:"Daftar saya",rm:"Hapus filter",title:"Judul",fmt:"Format",lvl:"Level",save:"Simpan",saveX:"Simpan",
 none:"Tidak ada judul yang cocok. Coba kata kunci lain, atur ulang filter, atau tanyakan ke Asisten AI.",prev:"‹ Sebelumnya",next:"Berikutnya ›",page:(a,b)=>`Halaman ${a} dari ${b}`,
 close:"Tutup",cat:"Kategori",aud:"Sasaran asli",status:"Status",entry:"Entri katalog — belum dikembangkan dan ditelaah klinis",entryMat:"Materi edukasi tersedia (Bahasa Indonesia dan Inggris)",matBadge:"📖 Materi",read:"📖 Baca materi",matTitle:"Judul materi",matOnly:"Ada materi",matAll:n=>`Lihat ${n} judul bermateri di katalog`,
 saved:"★ Tersimpan",toSave:"☆ Simpan ke daftar",copyRef:"Salin referensi",copyLink:"Salin tautan",copied:"Tersalin ✓",copyFail:"Gagal menyalin",seeAll:c=>`Lihat semua ${c}`,askAbout:"Tanya AI tentang judul ini",
 near:"Judul berdekatan dalam kategori yang sama",audLbl:"sasaran",catName:"Katalog Kurikulum v2.0",loading:k=>`Memuat katalog… ${k} KB`,loadFail:"Katalog gagal dimuat. Buka situs ini melalui server web (bukan langsung dari berkas), lalu muat ulang.",
 csvHdr:["No.","Kode katalog","Judul","Bagian kurikulum","Kategori","Format","Sasaran asli","Level kurikulum"],csvName:"katalog-kardiovaskular",csvOk:"Tersimpan ✓",csvCopied:"CSV disalin ke papan klip",csvFail:"Ekspor gagal",csvNo:"Dibatalkan",
 topics:"topik",beat:(p,n,c)=>`Bagian ${p}: ${n}, ${c} judul`,
 ai:{fab:"Tanya AI",head:"Asisten Katalog AI",sub:"Mencari langsung di 10.000 judul",newc:"Baru",close:"Tutup",ph:"Tanya apa saja tentang katalog…",send:"Kirim",stop:"Stop",
  hello:"Halo! Saya bisa mencari judul, menghitung koleksi, menyusun jalur belajar, dan menerapkan filter di katalog. Kode judul yang saya sebut bisa diklik untuk membuka kartunya.",
  sugs:["Susun jalur belajar gagal jantung untuk perawat, dari dasar ke lanjut","Judul apa yang cocok untuk pasien hipertensi dan keluarganya?","Berapa judul L5 riset di tiap bagian kurikulum?","Tampilkan semua modul interaktif tentang ekokardiografi di katalog","Bandingkan koleksi aritmia dan elektrofisiologi","Apa saja edisi dwibahasa Inggris–Indonesia untuk penyakit jantung bawaan?"],
  note:"Jawaban AI disusun dari data katalog dan bisa keliru. Judul adalah entri katalog, bukan nasihat medis.",
  think:"Berpikir",searching:q=>`Mencari “${q}”`,counting:"Menghitung koleksi",showing:"Menerapkan filter di katalog",opening:c=>`Membuka ${c}`,
  local:"Mode pencarian lokal: AI aktif saat situs dibuka di Claude. Di sini asisten menampilkan judul yang paling cocok.",
  localRes:(n,q)=>`Ditemukan ${n} judul untuk “${q}”. Berikut yang paling cocok:`,localNone:q=>`Tidak ada judul yang cocok dengan “${q}”. Coba kata kunci bahasa Inggris, misalnya “heart failure” atau “echocardiography”.`,localMore:"Lihat semuanya di katalog",localPartial:q=>`Tidak ada judul yang memuat semua kata “${q}”. Judul yang paling mendekati:`,
  err:{rate_limited:"Terlalu banyak permintaan atau batas penggunaan tercapai. Coba lagi sebentar lagi.",refused:"Pertanyaan ini tidak bisa dijawab. Coba ubah pertanyaannya.",session_expired:"Sesi Anda berakhir. Silakan masuk lagi ke Claude.",empty_completion:"AI tidak memberi jawaban. Coba pertanyaan yang lebih sederhana.",prompt_too_large:"Percakapan terlalu panjang. Klik “Baru” untuk memulai ulang.",off:"AI tidak tersedia di tampilan ini, jadi asisten beralih ke mode pencarian lokal.",other:"Terjadi gangguan. Jawaban terhenti — silakan coba lagi."},
  stopped:"(dihentikan)",cut:"(jawaban terpotong — minta bagian yang lebih kecil)"}},
en:{titles:"titles",of:"of",untitled:"(title missing in the source catalogue)",all:{part:"All parts",cat:"All categories",lvl:"All levels",fmt:"All formats",aud:"All audiences"},
 part:"Part",my:"My list",rm:"Remove filter",title:"Title",fmt:"Format",lvl:"Level",save:"Save",saveX:"Save",
 none:"No titles match. Try another keyword, reset the filters, or ask the AI assistant.",prev:"‹ Previous",next:"Next ›",page:(a,b)=>`Page ${a} of ${b}`,
 close:"Close",cat:"Category",aud:"Original audience",status:"Status",entry:"Catalogue entry — not yet developed or clinically reviewed",entryMat:"Learning page available (English and Bahasa Indonesia)",matBadge:"📖 Page",read:"📖 Read the page",matTitle:"Page title",matOnly:"Has content",matAll:n=>`Show the ${n} titles with content in the catalogue`,
 saved:"★ Saved",toSave:"☆ Save to my list",copyRef:"Copy reference",copyLink:"Copy link",copied:"Copied ✓",copyFail:"Copy failed",seeAll:c=>`See all ${c}`,askAbout:"Ask AI about this title",
 near:"Nearby titles in the same category",audLbl:"audience",catName:"Revised Curriculum Catalogue v2.0",loading:k=>`Loading catalogue… ${k} KB`,loadFail:"The catalogue could not load. Open this site through a web server (not directly from the file), then reload.",
 csvHdr:["No.","Catalogue code","Title","Curriculum part","Category","Format","Original audience","Curriculum level"],csvName:"cardiovascular-catalogue",csvOk:"Saved ✓",csvCopied:"CSV copied to clipboard",csvFail:"Export failed",csvNo:"Cancelled",
 topics:"topics",beat:(p,n,c)=>`Part ${p}: ${n}, ${c} titles`,
 ai:{fab:"Ask AI",head:"AI Catalogue Assistant",sub:"Searches all 10,000 titles directly",newc:"New",close:"Close",ph:"Ask anything about the catalogue…",send:"Send",stop:"Stop",
  hello:"Hi! I can find titles, count the collection, build learning pathways and apply filters to the catalogue. Any title code I mention can be clicked to open its card.",
  sugs:["Build a heart failure learning pathway for nurses, from basic to advanced","Which titles suit patients with hypertension and their families?","How many L5 research titles are in each curriculum part?","Show all interactive modules on echocardiography in the catalogue","Compare the arrhythmia and electrophysiology collections","Which English–Indonesian bilingual editions cover congenital heart disease?"],
  note:"AI answers are built from catalogue data and can be wrong. Titles are catalogue entries, not medical advice.",
  think:"Thinking",searching:q=>`Searching “${q}”`,counting:"Counting the collection",showing:"Applying filters to the catalogue",opening:c=>`Opening ${c}`,
  local:"Local search mode: the AI works when this site is opened in Claude. Here the assistant shows the best-matching titles.",
  localRes:(n,q)=>`Found ${n} titles for “${q}”. Best matches:`,localNone:q=>`No titles match “${q}”. Try English keywords such as “heart failure” or “echocardiography”.`,localMore:"See them all in the catalogue",localPartial:q=>`No title contains every word of “${q}”. Closest matches:`,
  err:{rate_limited:"Too many requests or a usage limit was reached. Please try again shortly.",refused:"This question can't be answered. Try rephrasing it.",session_expired:"Your session expired. Please sign in to Claude again.",empty_completion:"The AI gave no answer. Try a simpler question.",prompt_too_large:"The conversation is too long. Click “New” to start over.",off:"AI isn't available in this view, so the assistant switched to local search mode.",other:"Something went wrong and the answer stopped — please try again."},
  stopped:"(stopped)",cut:"(answer cut short — ask for a smaller part)"}}};
const T=I18N[LANG];
const PARTS=[
 ["I",{id:"Ilmu Dasar Kardiovaskular",en:"Basic Cardiovascular Sciences"},{id:"Ilmu dasar",en:"Basic sciences"},"--p1",[["AN","Cardiovascular Anatomy",45],["EM","Embryology and Developmental Biology",8],["HS","Histology and Cardiovascular Cell Biology",11],["FI","Cardiovascular Physiology",30],["PF","Pathophysiology of Cardiovascular Disease",26],["IM","Cardiovascular Immunology and Inflammation",18],["GE","Genetics and Precision Cardiology",10],["PS","Psychocardiology and Psychosocial Aspects",19]]],
 ["II",{id:"Pencegahan dan Faktor Risiko",en:"Prevention and Risk Factors"},{id:"Pencegahan",en:"Prevention"},"--p2",[["FR","Risk Factors and Prevention",27]]],
 ["III",{id:"Penyakit Kardiovaskular",en:"Cardiovascular Diseases"},{id:"Penyakit",en:"Diseases"},"--p3",[["CAD","Coronary Artery Disease",20],["HF","Heart Failure",11],["CM","Cardiomyopathies, Myocardial and Pericardial Disease",17],["VHD","Valvular Heart Disease",12],["AR","Arrhythmias and Conduction Disorders",16],["VA","Aortic and Vascular Disease",22],["HT","Hypertension and Pulmonary Circulation",14],["CHD","Congenital Heart Disease",14]]],
 ["IV",{id:"Diagnostik dan Terapi",en:"Diagnostics and Therapeutics"},{id:"Diagnostik & terapi",en:"Diagnostics & therapy"},"--p4",[["DX","Cardiovascular Diagnostics and Imaging",30],["IC","Interventional Cardiology",46],["EP","Electrophysiology and Cardiac Devices",15],["CS","Cardiovascular Surgery",12],["PH","Cardiovascular Pharmacology",36],["EM2","Cardiovascular Emergencies",9]]],
 ["V",{id:"Populasi Khusus, Rehabilitasi dan Perawatan",en:"Special Populations, Rehabilitation, and Care"},{id:"Populasi khusus",en:"Special populations"},"--p5",[["SP","Special Populations in Cardiology",14],["RH","Rehabilitation, Nursing, and Continuing Care",13]]],
 ["VI",{id:"Riset, Pendidikan dan Sistem Kesehatan",en:"Research, Education, and Health Systems"},{id:"Riset & sistem",en:"Research & systems"},"--p6",[["RS","Research, Education, and Health Systems",28]]]];
const PN=i=>PARTS[i][1][LANG],PC=i=>`var(${PARTS[i][3]})`;
const LV=[["L1",{id:"Publik / Pasien",en:"Public / Patient"},{id:"Literasi untuk masyarakat dan pasien",en:"Public and patient literacy"},"#17785f"],
 ["L2",{id:"Dasar / Pelajar",en:"Foundational / Learner"},{id:"Mahasiswa dan pembelajar tahap awal",en:"Students and foundational learners"},"#2d6fd0"],
 ["L3",{id:"Klinis Umum / Tim",en:"General Clinical / Team"},{id:"Praktik klinis umum dan tim perawatan",en:"General clinical practice and care teams"},"#7a48c4"],
 ["L4",{id:"Spesialis / Lanjut",en:"Specialty / Advanced"},{id:"Spesialis, fellowship dan praktik lanjut",en:"Specialty, fellowship and advanced practice"},"#c8183a"],
 ["L5",{id:"Riset / Kepemimpinan",en:"Research / Leadership"},{id:"Riset, pendidikan, kepemimpinan dan kebijakan",en:"Research, education, leadership and policy"},"#99600a"],
 ["X",{id:"Lintas level / Internasional",en:"Cross-level / International"},{id:"Edisi dwibahasa dan internasional",en:"Bilingual and international editions"},"#0a7770"],
 ["?",{id:"Perlu ditinjau",en:"Review audience"},{id:"Penetapan sasaran pembaca perlu ditinjau",en:"Audience assignment needs review"},"#7d6f76"]];
const LVN=i=>LV[i][1][LANG];
const CAT={},catPart={};PARTS.forEach((p,pi)=>p[4].forEach(c=>{CAT[c[0]]=c;catPart[c[0]]=pi}));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtN=n=>n.toLocaleString(LANG==="en"?"en-US":"id-ID");
let D=null,items=[],byCode=new Map(),view=[],page=0;const PER=40;
let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem("cdl-saved")||"[]"))}catch(e){}
const persist=()=>{try{localStorage.setItem("cdl-saved",JSON.stringify([...saved]))}catch(e){}$("nSaved").textContent=saved.size};
$("nSaved").textContent=saved.size;

/* ---------- ECG strip ---------- */
let partCounts=[3055,450,3030,2601,450,414];
const svg=$("ecg");
function drawECG(){
  const W=svg.clientWidth,H=svg.clientHeight;if(!W)return;
  const base=H*.66,max=Math.max(...partCounts),seg=W/6,amp=H*.52,small=W<520;let d=`M0 ${base}`,labels="";
  partCounts.forEach((n,i)=>{
    const x=i*seg,h=amp*(.28+.72*n/max),c=x+seg*.5,col=PC(i);
    d+=` L${x+seg*.16} ${base} Q${x+seg*.22} ${base-H*.07} ${x+seg*.28} ${base} L${c-seg*.06} ${base} L${c-seg*.03} ${base+H*.06} L${c} ${base-h} L${c+seg*.04} ${base+H*.11} L${c+seg*.08} ${base} L${x+seg*.66} ${base} Q${x+seg*.76} ${base-H*.12} ${x+seg*.86} ${base} L${x+seg} ${base}`;
    const ly=Math.max(base-h-12,16);
    labels+=`<g class="beat" tabindex="0" role="button" data-part="${i}" aria-label="${esc(T.beat(PARTS[i][0],PN(i),fmtN(n)))}"><rect class="hit" x="${x}" y="0" width="${seg}" height="${H}" fill="transparent" rx="12"/><text class="n" x="${c+8}" y="${ly}" style="fill:${col}">${PARTS[i][0]}</text>${small?"":`<text x="${c+8}" y="${ly+18}">${fmtN(n)}</text><text x="${x+seg*.08}" y="${H-8}" style="fill:${col}">${esc(PARTS[i][2][LANG])}</text>`}</g>`;
  });
  const stops=PARTS.map((p,i)=>`<stop offset="${(i+.5)/6}" stop-color="${getComputedStyle(document.documentElement).getPropertyValue(p[3]).trim()||"#c8183a"}"/>`).join("");
  svg.setAttribute("viewBox",`0 0 ${W} ${H}`);
  svg.innerHTML=`<defs><linearGradient id="tg" x1="0" x2="${W}" y1="0" y2="0" gradientUnits="userSpaceOnUse">${stops}</linearGradient></defs>${labels}<path class="trace" d="${d}" stroke="url(#tg)" pointer-events="none"/><path class="sweep" d="${d}" stroke="url(#tg)" pointer-events="none"/><circle class="spark" r="5"><animateMotion dur="7s" begin="2.4s" repeatCount="indefinite" path="${d}"/></circle>`;
  const p=svg.querySelector(".trace");p.style.setProperty("--len",Math.ceil(p.getTotalLength()));svg.querySelector(".sweep").style.setProperty("--len",Math.ceil(p.getTotalLength()));
}
const stripRO=new ResizeObserver(drawECG);stripRO.observe($("strip"));
const pickPart=e=>{const g=e.target.closest(".beat");if(!g)return;setF({part:g.dataset.part,cat:""});go()};
svg.addEventListener("click",pickPart);svg.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();pickPart(e)}});

/* ---------- filters ---------- */
const F={q:"",part:"",cat:"",lvl:"",fmt:"",aud:"",sort:"no",saved:false,mat:false};let K=[];
function opts(sel,list,all){sel.innerHTML=`<option value="">${esc(all)}</option>`+list.map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join("")}
function catOpts(){const ps=F.part===""?PARTS:[PARTS[+F.part]];opts($("fCat"),ps.flatMap(p=>p[4].map(c=>[c[0],`${c[0]} — ${c[1]}`])),T.all.cat);$("fCat").value=F.cat}
opts($("fPart"),PARTS.map((p,i)=>[i,`${p[0]}. ${PN(i)}`]),T.all.part);
opts($("fLvl"),LV.map((l,i)=>[i,`${l[0].length===2?l[0]+" ":""}${LVN(i)}`]),T.all.lvl);catOpts();
function setF(o){Object.assign(F,o);if(o.cat&&o.part===undefined)F.part=String(catPart[o.cat]);syncUI()}
function syncUI(){$("q").value=F.q;$("fPart").value=F.part;catOpts();$("fLvl").value=F.lvl;$("fFmt").value=F.fmt;$("fAud").value=F.aud;$("fSort").value=F.sort;$("fSaved").checked=F.saved;$("fMat").checked=F.mat}
const go=()=>{apply();$("catalog").scrollIntoView()};
[["q","q","input"],["fPart","part","change"],["fCat","cat","change"],["fLvl","lvl","change"],["fFmt","fmt","change"],["fAud","aud","change"],["fSort","sort","change"]].forEach(([id,k,ev])=>$(id).addEventListener(ev,e=>{F[k]=e.target.value;if(k==="part")F.cat="";if(k==="cat"&&F.cat)F.part=String(catPart[F.cat]);syncUI();apply()}));
$("fSaved").addEventListener("change",e=>{F.saved=e.target.checked;apply()});
$("fMat").addEventListener("change",e=>{F.mat=e.target.checked;apply()});
$("reset").addEventListener("click",()=>{setF({q:"",part:"",cat:"",lvl:"",fmt:"",aud:"",sort:"no",saved:false,mat:false});apply()});
$("heroSearch").addEventListener("submit",e=>{e.preventDefault();setF({q:$("q0").value.trim()});go()});
$("toggleRail").addEventListener("click",e=>{const o=$("rail").classList.toggle("open");e.currentTarget.setAttribute("aria-expanded",o)});

const terms=q=>String(q||"").toLowerCase().split(/\s+/).filter(Boolean);
function match(it,f){
  const pc=f.part===""||f.part==null?null:PARTS[+f.part][4];
  return (!pc||pc.some(c=>c[0]===it.cat))&&(!f.cat||it.cat===f.cat)&&(f.lvl===""||f.lvl==null||it.l===+f.lvl)&&(f.fmt===""||f.fmt==null||it.f===+f.fmt)&&(f.aud===""||f.aud==null||it.a===+f.aud)&&(!f.saved||saved.has(it.code))&&(!f.mat||!!it.k);
}
function apply(){
  if(!D)return;
  const ts=terms(F.q);
  view=items.filter(it=>match(it,F)&&ts.every(t=>it.s.includes(t)));
  if(F.sort==="az")view.sort((a,b)=>a.t.localeCompare(b.t));else if(F.sort==="za")view.sort((a,b)=>b.t.localeCompare(a.t));
  page=0;render();chips();
}
function chips(){
  const c=[];
  if(F.q)c.push(["q",`“${F.q}”`]);
  if(F.part!==""&&!F.cat)c.push(["part",`${T.part} ${PARTS[+F.part][0]}`,PC(+F.part)]);
  if(F.cat)c.push(["cat",`${F.cat} — ${CAT[F.cat][1]}`,PC(catPart[F.cat])]);
  if(F.lvl!=="")c.push(["lvl",LVN(+F.lvl),LV[+F.lvl][3]]);
  if(F.fmt!=="")c.push(["fmt",D.formats[+F.fmt]]);
  if(F.aud!=="")c.push(["aud",D.audiences[+F.aud]]);
  if(F.saved)c.push(["saved",T.my,"var(--p5)"]);
  if(F.mat)c.push(["mat",T.matOnly,"var(--p2)"]);
  $("chips").innerHTML=c.map(([k,t,col])=>`<button class="chip" type="button" data-k="${k}" ${col?`style="--cc:${col}"`:""} aria-label="${esc(T.rm)} ${esc(t)}">${esc(t)}</button>`).join("");
  $("chips").style.marginBottom=c.length?"12px":"0";
}
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;const k=b.dataset.k;if(k==="saved")F.saved=false;else if(k==="mat")F.mat=false;else if(k==="cat"){F.cat="";F.part=""}else F[k]="";syncUI();apply()});
const lvBadge=l=>`<span class="lv" style="--lc:${LV[l][3]}">${LV[l][0].length===2?LV[l][0]:esc(LVN(l))}</span>`;
function render(){
  const n=view.length,pages=Math.max(1,Math.ceil(n/PER)),s=page*PER,rows=view.slice(s,s+PER);
  $("count").textContent=n===items.length?`${fmtN(n)} ${T.titles}`:`${fmtN(n)} ${T.of} ${fmtN(items.length)} ${T.titles}`;
  $("exportCsv").disabled=!n;
  $("results").innerHTML=n?`<table><thead><tr><th style="width:52px"><span class="hide-s">No.</span></th><th>${T.title}</th><th class="hide-s">${T.fmt}</th><th>${T.lvl}</th><th style="width:40px"><span class="hide-s">${T.save}</span></th></tr></thead><tbody>${rows.map(it=>`<tr data-i="${it.i}" style="--pc:${PC(catPart[it.cat])}"><td class="code no">${it.i+1}</td><td><div class="tt">${esc(it.t)}</div><span class="cc">${esc(it.code)}</span>${it.k?` <span class="mb">${T.matBadge}</span>`:""} <span class="mute" style="font-size:14px">· ${esc(D.audiences[it.a])}</span>${it.k?`<div class="mt" lang="id">${esc(it.k.title)}</div>`:""}</td><td class="hide-s">${esc(D.formats[it.f])}</td><td>${lvBadge(it.l)}</td><td><button class="star" type="button" data-code="${esc(it.code)}" aria-pressed="${saved.has(it.code)}" aria-label="${T.saveX} ${esc(it.code)}">${saved.has(it.code)?"★":"☆"}</button></td></tr>`).join("")}</tbody></table>`:`<p class="empty">${esc(T.none)}</p>`;
  $("pager").innerHTML=n>PER?`<button class="btn" type="button" data-p="${page-1}" ${page?"":"disabled"}>${T.prev}</button><span class="mute">${T.page(page+1,fmtN(pages))}</span><button class="btn" type="button" data-p="${page+1}" ${page<pages-1?"":"disabled"}>${T.next}</button>`:"";
}
$("pager").addEventListener("click",e=>{const b=e.target.closest("button[data-p]");if(!b||b.disabled)return;page=+b.dataset.p;render();$("count").scrollIntoView({block:"center"})});
function toggleSave(code){saved.has(code)?saved.delete(code):saved.add(code);persist()}
$("results").addEventListener("click",e=>{
  const st=e.target.closest(".star");
  if(st){toggleSave(st.dataset.code);const on=saved.has(st.dataset.code);st.setAttribute("aria-pressed",on);st.textContent=on?"★":"☆";return}
  const tr=e.target.closest("tr[data-i]");if(tr)openItem(+tr.dataset.i);
});

/* ---------- CSV export ---------- */
let dlNs=null;if(window.claude&&typeof claude.use==="function")claude.use("downloads").then(d=>{dlNs=d}).catch(()=>{});
const csvCell=v=>{v=String(v);if(/^[=+\-@\t\r]/.test(v))v="'"+v;return /[",\n\r;]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
function buildCsv(){
  const rows=[T.csvHdr];
  for(const it of view){const pi=catPart[it.cat];rows.push([it.i+1,it.code,it.t,`${PARTS[pi][0]}. ${PN(pi)}`,`${it.cat} — ${CAT[it.cat][1]}`,D.formats[it.f],D.audiences[it.a],D.levels[it.l]])}
  return "﻿"+rows.map(r=>r.map(csvCell).join(",")).join("\r\n")+"\r\n";
}
function csvName(){
  const d=new Date(),z=n=>String(n).padStart(2,"0"),tag=[F.cat||(F.part!==""?"part-"+PARTS[+F.part][0]:""),F.q&&F.q.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,30)].filter(Boolean).join("_");
  return `${T.csvName}${tag?"_"+tag:""}_${d.getFullYear()}-${z(d.getMonth()+1)}-${z(d.getDate())}.csv`;
}
$("exportCsv").addEventListener("click",async e=>{
  const b=e.currentTarget,label=b.textContent;if(!D||!view.length)return;
  const data=buildCsv(),filename=csvName(),done=m=>{b.textContent=m;setTimeout(()=>{b.textContent=label},2500)};
  if(dlNs){try{await dlNs.save({filename,data});done(T.csvOk)}catch(err){done(T.csvNo)}return}
  if(window.claude){try{await navigator.clipboard.writeText(data);done(T.csvCopied)}catch(err){done(T.csvFail)}return}
  try{const u=URL.createObjectURL(new Blob([data],{type:"text/csv;charset=utf-8"})),a=document.createElement("a");a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);done(T.csvOk)}catch(err){done(T.csvFail)}
});

/* ---------- title dialog ---------- */
function openItem(i){
  const it=items[i],pi=catPart[it.cat],c=CAT[it.cat];
  const rel=items.filter(x=>x.cat===it.cat&&x.i!==i&&Math.abs(x.i-i)<=4).slice(0,6);
  const ref=`${it.code} — ${it.t}. ${D.formats[it.f]}; ${T.audLbl}: ${D.audiences[it.a]}; ${D.levels[it.l]}. ANDYTA Cardiovascular Digital Library, ${T.catName}.`;
  $("dlg").style.setProperty("--pc",PC(pi));$("dlg").dataset.code=it.code;
  $("dlg").innerHTML=`<div class="dhd"><span class="code">${esc(it.code)} · No. ${it.i+1}</span><button type="button" id="dClose">${T.close}</button></div><div class="dlg">
  <h2 id="dTitle" style="font-size:26px">${esc(it.t)}</h2>
  <dl><dt>${T.part}</dt><dd>${PARTS[pi][0]}. ${esc(PN(pi))}</dd><dt>${T.cat}</dt><dd>${esc(it.cat)} — ${esc(c[1])}</dd><dt>${T.fmt}</dt><dd>${esc(D.formats[it.f])}</dd><dt>${T.aud}</dt><dd>${esc(D.audiences[it.a])}</dd><dt>${T.lvl}</dt><dd>${lvBadge(it.l)} ${esc(LVN(it.l))}</dd>${it.k?`<dt>${T.matTitle}</dt><dd lang="id">${esc(it.k.title)}</dd>`:""}<dt>${T.status}</dt><dd style="font-weight:400">${it.k?T.entryMat:T.entry}</dd></dl>
  ${it.k?`<p style="margin:0 0 14px"><a class="btn pri" href="${kHref(it.k)}">${T.read}</a></p>`:""}
  <div class="acts"><button class="btn" type="button" id="dSave">${saved.has(it.code)?T.saved:T.toSave}</button><button class="btn" type="button" id="dCopy">${T.copyRef}</button><button class="btn" type="button" id="dLink">${T.copyLink}</button><button class="btn" type="button" id="dCat">${esc(T.seeAll(it.cat))}</button><button class="btn" type="button" id="dAsk" style="background:var(--grad);color:#fff;border:0">✦ ${T.askAbout}</button></div>
  ${rel.length?`<div><h3 style="margin-bottom:6px">${T.near}</h3><ul class="rel">${rel.map(r=>`<li><button type="button" data-i="${r.i}"><span class="cc">${esc(r.code)}</span> ${esc(r.t)}</button></li>`).join("")}</ul></div>`:""}</div>`;
  $("dClose").onclick=()=>$("dlg").close();
  const link=location.href.split("#")[0]+"#"+itemHash(it.code);
  if(location.hash!=="#"+itemHash(it.code)){try{history.replaceState(null,"","#"+itemHash(it.code))}catch(e){}}
  $("dLink").onclick=async e=>{try{await navigator.clipboard.writeText(link);e.target.textContent=T.copied}catch(err){e.target.textContent=T.copyFail}};
  $("dSave").onclick=e=>{toggleSave(it.code);e.target.textContent=saved.has(it.code)?T.saved:T.toSave;render()};
  $("dCopy").onclick=async e=>{try{await navigator.clipboard.writeText(ref);e.target.textContent=T.copied}catch(err){e.target.textContent=T.copyFail}};
  $("dCat").onclick=()=>{$("dlg").close();setF({cat:it.cat});go()};
  $("dAsk").onclick=()=>{$("dlg").close();openChat();ask(LANG==="en"?`Tell me about ${it.code} “${it.t}”: who it is for, where it sits in the curriculum, and what to study before and after it.`:`Jelaskan ${it.code} “${it.t}”: untuk siapa, posisinya dalam kurikulum, dan apa yang sebaiknya dipelajari sebelum dan sesudahnya.`)};
  $("dlg").querySelectorAll(".rel button").forEach(b=>b.onclick=()=>openItem(+b.dataset.i));
  if(!$("dlg").open)$("dlg").showModal();
}
$("dlg").addEventListener("click",e=>{if(e.target===$("dlg"))$("dlg").close()});
$("dlg").addEventListener("close",()=>{if(/^#(judul|title)-/.test(location.hash)){try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}});
const itemHash=code=>(LANG==="en"?"title-":"judul-")+code.toLowerCase();

/* ---------- curriculum + levels ---------- */
function buildSections(catCount,lvCount){
  const mx=Math.max(...Object.values(catCount)),lmx=Math.max(...lvCount);
  $("parts").innerHTML=PARTS.map((p,pi)=>{const tot=p[4].reduce((s,c)=>s+catCount[c[0]],0);return `<div class="part" style="--pc:${PC(pi)}"><h3><span class="pn">${p[0]}</span>${esc(PN(pi))} <small>${fmtN(tot)} ${T.titles}</small></h3>${p[4].map(c=>`<button class="row" type="button" data-cat="${c[0]}"><span><b>${c[0]}</b> — ${esc(c[1])} <small>· ${c[2]} ${T.topics}</small></span><span class="track"><span class="fill" style="width:${catCount[c[0]]/mx*100}%"></span></span><span class="num">${fmtN(catCount[c[0]])}</span></button>`).join("")}</div>`}).join("");
  $("levels").innerHTML=LV.map((l,i)=>`<button class="lvl" type="button" data-l="${i}" style="--lc:${l[3]}"><b>${l[0]==="X"?"L×":l[0]==="?"?"—":l[0]}</b><span class="k">${esc(LVN(i))}</span><span class="mute">${esc(l[2][LANG])}</span><span class="bar2"><i style="width:${lvCount[i]/lmx*100}%"></i></span><span>${fmtN(lvCount[i])} ${T.titles}</span></button>`).join("");
}
$("parts").addEventListener("click",e=>{const b=e.target.closest(".row");if(b){setF({cat:b.dataset.cat});go()}});
$("levels").addEventListener("click",e=>{const b=e.target.closest(".lvl");if(b){setF({lvl:b.dataset.l});go()}});
const kHref=k=>esc(k.file)+(LANG==="en"?"?lang=en":"?lang=id"),kTitle=k=>LANG==="en"&&k.en?k.en:k.title,kLang=k=>LANG==="en"&&k.en?"en":"id";
function buildMat(){
  const g=$("mgrid");if(!K.length){$("materi").hidden=true;return}
  g.innerHTML=K.map(k=>{const it=byCode.get(k.code),pi=catPart[it.cat];return `<a class="mcard" href="${kHref(k)}" style="--pc:${PC(pi)}"><span class="mhd"><span class="cc">${esc(k.code)}</span>${lvBadge(it.l)}<span class="mute">${esc(D.formats[it.f])}</span></span><span class="mrow">${k.cover?`<img class="mcov" src="${esc(k.cover)}" alt="" width="320" height="320" loading="lazy" decoding="async">`:`<span class="mcov mcov0" aria-hidden="true">${esc(k.code.split("-")[0])}</span>`}<span class="mtx"><b lang="${kLang(k)}">${esc(kTitle(k))}</b>${LANG==="en"?`<span class="men" lang="id">${esc(k.title)}</span>`:""}<span class="md" lang="id">${esc(k.desc.length>150?k.desc.slice(0,147).replace(/\s+\S*$/,"")+"…":k.desc)}</span></span></span><span class="mgo">${T.read} →</span></a>`}).join("")+`<button class="btn mall" type="button" id="matAll">${esc(T.matAll(K.length))}</button>`;
  $("matAll").onclick=()=>{setF({q:"",part:"",cat:"",lvl:"",fmt:"",aud:"",sort:"no",saved:false,mat:true});go()};
}
function fromHash(){
  if(!D)return;
  const t=location.hash.match(/^#(?:judul|title)-([a-z0-9]+-\d{4})$/i);
  if(t){const it=byCode.get(t[1].toUpperCase());if(it&&!($("dlg").open&&$("dTitle")&&$("dlg").dataset.code===it.code))openItem(it.i);return}
  const m=location.hash.match(/^#(?:kategori|category)-([a-z0-9]+)$/i);if(m&&CAT[m[1].toUpperCase()]){setF({cat:m[1].toUpperCase()});apply()}
}
window.addEventListener("hashchange",fromHash);

/* ================= AI assistant ================= */
const A=T.ai;
let sampleP=null,toolsOK=false,aiMode="pending";   // pending | ai | local
if(window.claude&&typeof claude.use==="function"){
  sampleP=claude.use("sample").then(async s=>{if(!s){aiMode="local";return null}aiMode="ai";try{const l=await s.limits();toolsOK=!!l.tools}catch(e){}return s}).catch(()=>{aiMode="local";return null});
}else aiMode="local";
const chat=document.createElement("section");chat.className="chat";chat.hidden=true;chat.setAttribute("aria-label",A.head);
chat.innerHTML=`<div class="chd"><svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><path d="M1 13h7l3-9 4 16 3-11 2 4h9" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg><span class="t"><b>${A.head}</b><small>${A.sub}</small></span><button type="button" id="cNew">${A.newc}</button><button type="button" id="cClose" aria-label="${A.close}">✕</button></div>
<div class="mode" id="cMode" hidden>${A.local}</div><div class="msgs" id="cMsgs" aria-live="polite"></div>
<form class="cin" id="cForm"><textarea id="cIn" rows="1" placeholder="${esc(A.ph)}" aria-label="${esc(A.ph)}"></textarea><button type="submit" id="cSend">${A.send}</button></form><div class="cnote">${A.note}</div>`;
const fab=document.createElement("button");fab.type="button";fab.className="fab";fab.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"/><path d="M7 11h3l1.5-3 2 5 1.5-2H17" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg><span class="lbl">${A.fab}</span>`;fab.setAttribute("aria-label",A.fab);
document.body.append(chat,fab);
const msgs=$("cMsgs"),cin=$("cIn");
let turns=[],busy=null;
try{turns=JSON.parse(sessionStorage.getItem("cdl-chat-"+LANG)||"[]").filter(t=>t&&t.role&&t.content)}catch(e){turns=[]}
const keep=()=>{try{sessionStorage.setItem("cdl-chat-"+LANG,JSON.stringify(turns.slice(-20)))}catch(e){}};
function openChat(){chat.hidden=false;fab.hidden=true;if(!msgs.childElementCount)paintAll();setTimeout(()=>cin.focus(),50)}
function closeChat(){chat.hidden=true;fab.hidden=false;fab.focus()}
fab.onclick=openChat;$("cClose").onclick=closeChat;
$("aiHero")&&$("aiHero").addEventListener("click",()=>{openChat();const q=$("q0").value.trim();if(q)ask(q)});
chat.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("dlg").open)closeChat()});
$("cNew").onclick=()=>{busy&&busy.abort();turns=[];keep();paintAll()};
cin.addEventListener("input",()=>{cin.style.height="auto";cin.style.height=Math.min(cin.scrollHeight,140)+"px"});
cin.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("cForm").requestSubmit()}});
$("cForm").addEventListener("submit",e=>{e.preventDefault();if(busy){busy.abort();return}const q=cin.value.trim();if(q){cin.value="";cin.style.height="";ask(q)}});

/* mini markdown: escape first, then structure; codes become buttons */
function md(src){
  const inline=s=>esc(s).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>").replace(/`([^`]+)`/g,"<code>$1</code>").replace(/\b([A-Z]{2,3}2?-\d{4})\b/g,(m,c)=>{const it=byCode.get(c);return it?`<button type="button" class="kc" data-i="${it.i}" style="--pc:${PC(catPart[it.cat])}" title="${esc(it.t)}">${c}</button>`:m});
  let out="",list=null;
  const close=()=>{if(list){out+=`</${list}>`;list=null}};
  for(const raw of src.split("\n")){
    const l=raw.trimEnd();let m;
    if(!l.trim()){close();continue}
    if(m=l.match(/^#{1,4}\s+(.*)/)){close();out+=`<h4>${inline(m[1])}</h4>`}
    else if(m=l.match(/^\s*[-*•]\s+(.*)/)){if(list!=="ul"){close();out+="<ul>";list="ul"}out+=`<li>${inline(m[1])}</li>`}
    else if(m=l.match(/^\s*\d+[.)]\s+(.*)/)){if(list!=="ol"){close();out+="<ol>";list="ol"}out+=`<li>${inline(m[1])}</li>`}
    else{close();out+=`<p>${inline(l)}</p>`}
  }
  close();return out;
}
msgs.addEventListener("click",e=>{const k=e.target.closest(".kc");if(k){openItem(+k.dataset.i);return}const s=e.target.closest(".sugs button");if(s)ask(s.textContent)});
function bubble(role,html,cls=""){const d=document.createElement("div");d.className=`m ${role} ${cls}`;d.innerHTML=html;msgs.append(d);msgs.scrollTop=msgs.scrollHeight;return d}
function paintAll(){
  msgs.innerHTML="";$("cMode").hidden=aiMode!=="local";
  bubble("a",`<p>${esc(A.hello)}</p>`);
  if(!turns.length){const cols=["--p1","--p2","--p3","--p4","--p5","--p6"];const s=document.createElement("div");s.className="sugs";s.innerHTML=A.sugs.map((t,i)=>`<button type="button" style="--sc:var(${cols[i]})">${esc(t)}</button>`).join("");msgs.append(s)}
  for(const t of turns)t.role==="user"?bubble("u",esc(t.content)):bubble("a",md(t.content));
}
function setBusy(ctl){busy=ctl;const b=$("cSend");b.textContent=ctl?A.stop:A.send;b.classList.toggle("stop",!!ctl)}

/* tools that Claude may call: run here, over the loaded catalogue */
const norm=s=>String(s||"").trim().toLowerCase();
function filt(inp){
  const f={part:"",cat:"",lvl:"",fmt:"",aud:""};
  if(inp.part!=null&&inp.part!==""){const i=PARTS.findIndex(p=>norm(p[0])===norm(inp.part)||norm(p[1].en)===norm(inp.part));if(i<0)throw new Error("Unknown part. Use I, II, III, IV, V or VI.");f.part=String(i)}
  if(inp.category){const c=String(inp.category).toUpperCase().trim();if(!CAT[c])throw new Error("Unknown category code. Valid: "+Object.keys(CAT).join(", "));f.cat=c}
  if(inp.level){const v=norm(inp.level);const i=v.startsWith("cross")?5:v.startsWith("review")?6:LV.findIndex(l=>norm(l[0])===v.slice(0,2));if(i<0)throw new Error("Unknown level. Use L1–L5, cross or review.");f.lvl=String(i)}
  if(inp.format){const i=D.formats.findIndex(x=>norm(x)===norm(inp.format));if(i<0)throw new Error("Unknown format. Valid: "+D.formats.join(", "));f.fmt=String(i)}
  if(inp.audience){const i=D.audiences.findIndex(x=>norm(x)===norm(inp.audience));if(i<0)throw new Error("Unknown audience. Valid: "+D.audiences.join(", "));f.aud=String(i)}
  return f;
}
function find(inp){
  const f=filt(inp),ts=terms(inp.query),pool=items.filter(it=>match(it,f));
  if(!ts.length)return{list:pool,mode:"all"};
  const all=pool.filter(it=>ts.every(t=>it.s.includes(t)));
  if(all.length>=10||ts.length<2)return{list:all,mode:"all words",exact:all.length};
  const seen=new Set(all),sc=pool.filter(it=>!seen.has(it)).map(it=>[it,ts.reduce((n,t)=>n+(it.s.includes(t)?1:0),0)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]||a[0].i-b[0].i);
  return{list:all.concat(sc.map(x=>x[0])),mode:`${all.length} titles contain every word; after them come partial matches ranked by words matched`,exact:all.length};
}
const rec=it=>({code:it.code,title:it.t,...(it.k?{learning_page_id:it.k.title}:{}),category:it.cat,format:D.formats[it.f],audience:D.audiences[it.a],level:D.levels[it.l]});
let statusEl=null;const status=t=>{if(!statusEl)return;const s=document.createElement("span");s.textContent=t;statusEl.append(s);msgs.scrollTop=msgs.scrollHeight};
const FILTER_PROPS={query:{type:"string",description:"Space-separated ENGLISH keywords matched against titles and codes (titles are English). Optional."},part:{type:"string",description:"Curriculum part: I, II, III, IV, V or VI"},category:{type:"string",description:"Category code, e.g. HF, AN, IC, EM2"},level:{type:"string",description:"L1, L2, L3, L4, L5, cross or review"},format:{type:"string",description:"Exact format name, e.g. Textbook, Interactive Module"},audience:{type:"string",description:"Exact original audience name, e.g. Nurses, General Public"}};
const TOOLS=[
 {name:"search_catalog",description:"Search the 10,000-title catalogue. Returns total matches and up to `limit` titles (code, title, category, format, audience, level). Use several searches with different English keywords when a topic has synonyms.",
  inputSchema:{type:"object",properties:{...FILTER_PROPS,limit:{type:"integer",description:"Max titles to return, 1–40 (default 20)"},offset:{type:"integer",description:"Skip this many results, for paging"}}},
  execute(inp){status(A.searching(inp.query||inp.category||inp.format||"…"));const{list,mode}=find(inp);const lim=Math.max(1,Math.min(40,+inp.limit||20)),off=Math.max(0,+inp.offset||0);const ex=find(inp).exact;return{total:list.length,exact_matches:ex??list.length,match:mode,returned:Math.min(lim,Math.max(0,list.length-off)),titles:list.slice(off,off+lim).map(rec)}}},
 {name:"count_titles",description:"Count titles matching optional filters, grouped by part, category, level, format or audience. Returns the total and the group counts (largest first). Use it for any 'how many' or comparison question.",
  inputSchema:{type:"object",properties:{...FILTER_PROPS,group_by:{type:"string",enum:["part","category","level","format","audience"]}}},
  execute(inp){status(A.counting);const{list}=find(inp);const g=inp.group_by,out={total:list.length};if(g){const m={};for(const it of list){const k=g==="part"?PARTS[catPart[it.cat]][0]:g==="category"?it.cat:g==="level"?D.levels[it.l]:g==="format"?D.formats[it.f]:D.audiences[it.a];m[k]=(m[k]||0)+1}out.groups=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,40)}return out}},
 {name:"show_in_catalogue",description:"Set the page's catalogue filters so the viewer sees the matching list on the page (and can export it as CSV). Use it when the viewer asks to show, list or open results in the catalogue. Returns the number of titles shown.",
  inputSchema:{type:"object",properties:FILTER_PROPS},
  execute(inp){status(A.showing);const f=filt(inp);setF({q:String(inp.query||"").trim(),...f,sort:"no",saved:false,mat:false});apply();return{shown:view.length}}},
 {name:"open_title",description:"Open one title's catalogue card on the page for the viewer. Input: code.",inputSchema:{type:"object",properties:{code:{type:"string"}},required:["code"]},
  execute(inp){const it=byCode.get(String(inp.code||"").toUpperCase().trim());if(!it)throw new Error("No title with that code");status(A.opening(it.code));setTimeout(()=>openItem(it.i),300);return{opened:it.code,title:it.t}}}];

function rules(){
  const cats=PARTS.map(p=>`Part ${p[0]} ${p[1].en}: `+p[4].map(c=>`${c[0]} ${c[1]} (${items.filter(x=>x.cat===c[0]).length})`).join("; ")).join("\n");
  const cur=[F.q&&`keyword "${F.q}"`,F.part!==""&&`part ${PARTS[+F.part][0]}`,F.cat&&`category ${F.cat}`,F.lvl!==""&&`level ${D.levels[+F.lvl]}`,F.fmt!==""&&`format ${D.formats[+F.fmt]}`,F.aud!==""&&`audience ${D.audiences[+F.aud]}`].filter(Boolean).join(", ")||"none";
  return `You are the AI assistant of the "ANDYTA Cardiovascular Digital Library" website, a curriculum catalogue of 10,000 cardiovascular education TITLES (catalogue entries; the books/modules themselves are not yet written or clinically reviewed).
Reply in ${LANG==="en"?"English":"Bahasa Indonesia"} unless the viewer writes in another language — then use theirs. Be concise and well structured: short paragraphs, bullet or numbered lists, **bold** for key words, ### for small headings. No tables.
Ground every claim about the collection in tool results${toolsOK?"":" or in the CATALOGUE EXCERPT below"}; never invent titles or codes. When you mention a title, always write its exact code (e.g. HF-0012) — the page turns codes into clickable cards. Titles are in English: search with English keywords (translate the viewer's words; try synonyms, e.g. "hypertension" and "blood pressure").
For learning pathways, order titles by level L1→L5 and from foundational categories (Part I) to clinical ones, 5–10 titles, one line on why each.
You may explain general cardiology concepts briefly for orientation, but you do not give personal medical advice; suggest seeing a clinician for personal health questions.
${toolsOK?"Use the tools: search_catalog to find titles, count_titles for numbers and comparisons, show_in_catalogue when the viewer wants the list on the page, open_title to open one card. Prefer few, well-chosen calls.":""}
CATALOGUE STRUCTURE (category code, name, title count):
${cats}
Levels: L1 Public / Patient; L2 Foundational / Learner; L3 General Clinical / Team; L4 Specialty / Advanced; L5 Research / Leadership; Cross-level / International (bilingual English–Indonesian editions); Review audience assignment.
Formats: ${D.formats.join(", ")}.
Audiences: ${D.audiences.join(", ")}.
The viewer's current catalogue filters: ${cur} (${view.length} titles shown).`;
}
function excerpt(q){const{list}=find({query:q.toLowerCase().replace(/[^a-z0-9\s-]/g," ")});return list.slice(0,60).map(it=>`${it.code} | ${it.t} | ${D.formats[it.f]} | ${D.audiences[it.a]} | ${D.levels[it.l]}`).join("\n")}

function localAnswer(q,el){
  const{list,exact}=find({query:q});const ex=exact??list.length;
  if(!list.length){el.innerHTML=`<p>${esc(A.localNone(q))}</p>`;return}
  el.innerHTML=`<p>${esc(ex?A.localRes(fmtN(ex),q):A.localPartial(q))}</p><ul>${list.slice(0,8).map(it=>`<li>${md(it.code).replace(/^<p>|<\/p>$/g,"")} ${esc(it.t)}</li>`).join("")}</ul>${ex?`<button class="btn" type="button" style="margin-top:8px">${esc(A.localMore)}</button>`:""}`;
  if(ex)el.querySelector(".btn").onclick=()=>{setF({q,part:"",cat:"",lvl:"",fmt:"",aud:"",saved:false});go();if(innerWidth<600)closeChat()};
}
async function ask(q){
  if(busy||!D)return;
  const pre=msgs.querySelector(".sugs");pre&&pre.remove();
  bubble("u",esc(q));
  const el=bubble("a",`<div class="status"></div><div class="body"><span class="think"><i></i><i></i><i></i> ${A.think}</span></div>`);
  statusEl=el.querySelector(".status");const body=el.querySelector(".body");
  const sample=sampleP?await sampleP:null;
  if(!sample){$("cMode").hidden=false;statusEl.remove();localAnswer(q,body);return}
  turns.push({role:"user",content:q});keep();
  const ctl=new AbortController();setBusy(ctl);
  let hist=turns.slice(-12);if(hist[0].role!=="user")hist=hist.slice(1);
  let first=rules();if(!toolsOK)first+=`\n\nCATALOGUE EXCERPT for the latest question (code | title | format | audience | level):\n${excerpt(q)||"(no keyword matches)"}`;
  const input=[{role:"user",content:first+"\n\n--- The conversation with the viewer follows. ---"},...hist];
  let raf=0,txt="";const paint=()=>{raf=0;body.innerHTML=md(txt);msgs.scrollTop=msgs.scrollHeight};
  try{
    const r=await sample(input,{cache:false,signal:ctl.signal,modelTier:"default",...(toolsOK?{tools:TOOLS}:{}),onText:({text})=>{txt=text;if(!raf)raf=requestAnimationFrame(paint)}});
    txt=r.text;paint();if(r.truncated)body.insertAdjacentHTML("beforeend",`<p class="mute">${A.cut}</p>`);
    turns.push({role:"assistant",content:r.text});keep();
  }catch(e){
    cancelAnimationFrame(raf);const code=e&&e.code;
    if(code==="cancelled"){txt=e.text||"";body.innerHTML=md(txt)+`<p class="mute">${A.stopped}</p>`;if(txt)turns.push({role:"assistant",content:txt+" "+A.stopped})}
    else if(["not_granted","sampling_disabled","not_declared","capability_disabled","capability_removed","tools_unavailable"].includes(code)){
      if(code==="tools_unavailable"){toolsOK=false}else{aiMode="local";sampleP=null;$("cMode").hidden=false}
      turns.pop();el.classList.add("err");body.innerHTML=`<p>${esc(A.err.off)}</p>`;if(code!=="tools_unavailable"){const l=bubble("a","");localAnswer(q,l)}
    }else{
      el.classList.add("err");body.innerHTML=(code!=="refused"&&e&&e.text?md(e.text):"")+`<p>${esc(A.err[code]||A.err.other)}</p>`;
      turns.pop();
    }
    keep();
  }finally{setBusy(null);statusEl=null;if(!statusEl&&el.querySelector(".status")&&!el.querySelector(".status").childElementCount)el.querySelector(".status").remove()}
}

/* ---------- load data with progress ---------- */
(async()=>{
  const kp=fetch("konten.json").then(r=>r.ok?r.json():[]).catch(()=>[]);
  try{
    const res=await fetch("data.json");if(!res.ok)throw new Error(res.status);const rd=res.body.getReader();let got=0,chunks=[];
    for(;;){const{done,value}=await rd.read();if(done)break;chunks.push(value);got+=value.length;$("loadMsg").textContent=T.loading((got/1024).toFixed(0))}
    D=JSON.parse(await new Blob(chunks).text());
  }catch(err){$("results").innerHTML=`<p class="empty">${esc(T.loadFail)}</p>`;$("count").textContent="";return}
  const catCount={},lvCount=LV.map(()=>0);
  items=D.items.map(([code,t,f,a,l],i)=>{t=t||T.untitled;const cat=code.split("-")[0];catCount[cat]=(catCount[cat]||0)+1;lvCount[l]++;return{i,code,t,f,a,l,cat,s:(code+" "+t).toLowerCase()}});
  items.forEach(it=>byCode.set(it.code,it));
  K=(await kp).filter(k=>byCode.has(k.code));for(const k of K){const it=byCode.get(k.code);it.k=k;it.s+=" "+k.title.toLowerCase()}
  $("nMat").textContent=K.length;buildMat();
  partCounts=PARTS.map(p=>p[4].reduce((s,c)=>s+catCount[c[0]],0));drawECG();
  opts($("fFmt"),D.formats.map((f,i)=>[i,f]),T.all.fmt);opts($("fAud"),D.audiences.map((f,i)=>[i,f]),T.all.aud);
  buildSections(catCount,lvCount);syncUI();apply();fromHash();
})();

/* ---------- 3D beating heart (particles) ---------- */
(()=>{
  const cv=$("heart");if(!cv||!cv.getContext)return;
  const ctx=cv.getContext("2d"),RM=matchMedia("(prefers-reduced-motion: reduce)"),N=innerWidth<600?900:1500;
  // points on a puffy heart surface + inner core, with a 3D position and a colour stop (0 top → 1 tip)
  const P=[];
  for(let i=0;i<N;i++){
    const t=Math.random()*Math.PI*2,u=Math.random()*2-1,core=i%5===0,r=core?Math.random()*.85:Math.sqrt(1-u*u);
    const x=16*Math.sin(t)**3,y=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);
    P.push({x:x*r/17,y:-(y+2)*r/17,z:(core?u*.5:u)*.55*(1-Math.abs(x)/22),c:Math.min(1,Math.max(0,(-y+12)/30)),s:core?.7:1});
  }
  // orbit rings: one per curriculum part
  const R=PARTS.map((p,i)=>({tilt:.35+i*.42,spin:i*1.1,rad:1.18+(i%3)*.1,sp:(i%2?1:-1)*(.25+i*.05),n:44}));
  const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
  const lerp=(a,b,t)=>a.map((v,k)=>Math.round(v+(b[k]-v)*t));
  const A=[255,64,96],B=[243,92,170],C=[140,92,246],col=t=>t<.5?lerp(A,B,t*2):lerp(B,C,(t-.5)*2);
  let W=0,H=0,dpr=1,run=false,raf=0,t0=performance.now(),tx=0,ty=0,rx=0,ry=0;
  const size=()=>{dpr=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr};
  // lub-dub: two quick pulses per beat at 72 bpm
  const beat=s=>{const ph=(s%(60/72))/(60/72);const g=(c,w)=>Math.exp(-(((ph-c)/w)**2));return g(.08,.05)+.55*g(.28,.05)};
  function frame(now){
    const s=(now-t0)/1000,b=beat(s),sc=Math.min(W,H)*.36*(1+.07*b);
    rx+=(tx-rx)*.06;ry+=(ty-ry)*.06;
    const ay=Math.sin(s*.45)*1.05+ry,ax=-.12+rx,cy=Math.cos(ay),sy=Math.sin(ay),cx=Math.cos(ax),sx=Math.sin(ax),ox=W/2,oy=H/2,fov=3.2;
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
    const dark=matchMedia("(prefers-color-scheme: dark)").matches;
    // glow
    const gl=ctx.createRadialGradient(ox,oy,0,ox,oy,sc*1.5);gl.addColorStop(0,`rgba(255,70,110,${.16+.22*b})`);gl.addColorStop(1,"rgba(255,70,110,0)");ctx.fillStyle=gl;ctx.fillRect(0,0,W,H);
    const out=[];
    const proj=(x,y,z,c,s0,a0,rgb)=>{const X=x*cy+z*sy,Z0=-x*sy+z*cy,Y=y*cx-Z0*sx,Z=y*sx+Z0*cx,k=fov/(fov+Z);out.push([ox+X*sc*k,oy+Y*sc*k,Z,s0*k,a0,rgb||col(c)])};
    for(const p of P)proj(p.x,p.y,p.z,p.c,p.s*(1.25+.6*b),1);
    R.forEach((r,i)=>{const ct=Math.cos(r.tilt),st=Math.sin(r.tilt),c=css(PARTS[i][3])||"#c8183a",rgb=c.startsWith("#")?[1,3,5].map(k=>parseInt(c.slice(k,k+2),16)):[200,24,58];
      for(let j=0;j<r.n;j++){const a=j/r.n*Math.PI*2+s*r.sp+r.spin,x=Math.cos(a)*r.rad,z0=Math.sin(a)*r.rad;proj(x,z0*st,z0*ct,0,j===0?3.4:1.1,j===0?1:.5,rgb)}});
    out.sort((a,b)=>b[2]-a[2]);
    ctx.globalCompositeOperation=dark?"lighter":"source-over";
    for(const [x,y,z,r,a,c] of out){ctx.globalAlpha=Math.max(.12,Math.min(1,(.95-z*.75)*a));ctx.fillStyle=`rgb(${c[0]},${c[1]},${c[2]})`;ctx.beginPath();ctx.arc(x,y,Math.max(.6,r),0,6.283);ctx.fill()}
    ctx.globalAlpha=1;ctx.globalCompositeOperation="source-over";
    if(run)raf=requestAnimationFrame(frame);
  }
  const start=()=>{if(run||RM.matches)return;run=true;raf=requestAnimationFrame(frame)};
  const stop=()=>{run=false;cancelAnimationFrame(raf)};
  let vis=true;
  new IntersectionObserver(e=>{vis=e[0].isIntersecting;vis&&!document.hidden?start():stop()}).observe(cv);
  document.addEventListener("visibilitychange",()=>document.hidden?stop():vis&&start());
  new ResizeObserver(()=>{size();if(!run)frame(performance.now())}).observe(cv);
  RM.addEventListener("change",()=>RM.matches?(stop(),frame(t0)):start());
  cv.parentElement.addEventListener("pointermove",e=>{const r=cv.getBoundingClientRect();ty=((e.clientX-r.left)/r.width-.5)*1.2;tx=((e.clientY-r.top)/r.height-.5)*.8});
  cv.parentElement.addEventListener("pointerleave",()=>{tx=ty=0});
  const go3=()=>{size();RM.matches?frame(t0+120):start()};
  document.readyState==="complete"?go3():addEventListener("load",go3);
})();

/* ---------- 3D tilt on cards ---------- */
if(matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches){
  document.addEventListener("pointermove",e=>{const c=e.target.closest(".mcard,.part,.lvl");if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*7}deg) rotateX(${-y*7}deg) translateY(-3px)`;c.style.setProperty("--mx",`${(x+.5)*100}%`);c.style.setProperty("--my",`${(y+.5)*100}%`)});
  document.addEventListener("pointerout",e=>{const c=e.target.closest(".mcard,.part,.lvl");if(c&&!c.contains(e.relatedTarget))c.style.transform=""});
}
}
