/* Arabiyyah - aplikasi: status, tampilan, kuis, hadiah, sertifikat */
const G=['linear-gradient(135deg,#d6f2e4,#8fd0b0)','linear-gradient(135deg,#fdeec8,#f2b987)','linear-gradient(135deg,#f6d9ea,#c9a6e6)','linear-gradient(135deg,#d3e9fb,#9fb0ea)','linear-gradient(135deg,#fbd9d4,#e8a0a0)','linear-gradient(135deg,#e1d9fb,#a99be3)'];
const REF=`<details class="ref"><summary>📚 Dasar penyusunan materi</summary><p>Urutan tema mengikuti pola buku ajar Arab untuk penutur asing: salam & perkenalan lebih dulu, lalu kata penunjuk, kata tanya, angka, keluarga & benda sekitar, kemudian sifat, kata kerja, dan percakapan.</p><p><b>Rujukan urutan tema:</b> Al-‘Arabiyyah Bayna Yadayk (Al-Fauzan dkk., Arabic for All), unit pertama bertema salam & perkenalan; Alif Baa (Georgetown University Press), unit 1 memuat Greetings and Introductions; ‘Arabiyyat al-Naas (Younes dkk., Routledge), perkenalan dan angka di unit awal; Syarifah (2020), “Analisis Seleksi dan Gradasi Materi Buku Teks Al-Arabiyyah baina Yadaik”, <i>Sustainable: Jurnal Kajian Mutu Pendidikan</i> 3(1), terindeks di portal Garuda, yang menyimpulkan seleksi materinya memenuhi prinsip seleksi dan gradasinya secara umum memenuhi prinsip gradasi.</p><p>Level B2 dan C1 ditambahkan sebagai fondasi (pola kata kerja, nahwu, kosakata berita dan akademik); level C2 belum ada karena butuh banyak bacaan otentik. Label A1 sampai C1 hanyalah perkiraan berdasarkan CEFR. Kosakata dan kalimat disusun mandiri dan belum ditinjau pakar bahasa Arab.</p></details>`;
let DP;addEventListener('beforeinstallprompt',e=>{e.preventDefault();DP=e;if(document.querySelector('.hero'))home()});
const rmInst=()=>document.querySelectorAll('.inst').forEach(e=>e.remove());
addEventListener('appinstalled',()=>{DP=null;rmInst()});
function instal(){if(!DP)return;DP.prompt();DP.userChoice.then(()=>{DP=null;rmInst()}).catch(()=>{})}
// ===== STATE =====
function keep(){try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}}
const D0=()=>({xp:0,streak:0,last:"",stars:{},name:"",av:"🦉",goal:20,wr:{},ans:0,cor:0,day:{d:"",xp:0},claim:"",full:"",certs:{}});let S=D0();
try{const s=localStorage.getItem('arabiyyah3');if(s)S=Object.assign(S,JSON.parse(s))}catch(e){}
const save=()=>{try{localStorage.setItem('arabiyyah3',JSON.stringify(S))}catch(e){}};
const $=document.getElementById('app'),sh=a=>[...a].sort(()=>Math.random()-.5);
const tp=(extra='')=>`<div class="top"><span class="logo">Arabiyyah</span><span><span class="pill">🔥 ${cs()}</span> <span class="pill">⭐ ${S.xp}</span>${DP?'<button class="pill inst" onclick="instal()">⬇️ Pasang</button>':''}</span></div>`;
// ===== SUARA: mesin suara bawaan perangkat; tombol hanya muncul bila ada suara Arab =====
const vcs=()=>{try{return speechSynthesis.getVoices().filter(v=>/^ar/i.test(v.lang))}catch(e){return[]}};
const canSay=()=>'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window&&vcs().length>0;
function speak(t){if(!canSay())return;try{speechSynthesis.cancel();const v=vcs().sort((a,b)=>(b.localService-a.localService)||((/SA/i.test(b.lang))-(/SA/i.test(a.lang))))[0],u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=.8;speechSynthesis.speak(u)}catch(e){}}
const spk=t=>canSay()?`<button class="spk" onclick="speak(this.dataset.t)" data-t="${esc(t)}" aria-label="Dengarkan pengucapan">🔊</button>`:'';
try{speechSynthesis.getVoices()}catch(e){}
// ===== SHELL: navigasi, halaman, hadiah =====
const WEB='https://kurniapedia.my.id',ALLI=U.flatMap(u=>u.it),AV=['🦉','🐪','🌙','⭐','🕌','📖'];
const today=()=>new Date().toDateString(),esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function addXp(n){if(S.day.d!==today())S.day={d:today(),xp:0};S.xp+=n;S.day.xp+=n}
function cs(){const y=new Date(Date.now()-864e5).toDateString();return S.last===today()||S.last===y?S.streak:0}
const done=()=>U.filter(u=>S.stars[u.t]).length,lvl=()=>Math.floor(S.xp/200)+1,acc=()=>S.ans?Math.round(S.cor/S.ans*100)+'%':'–',lvAll=n=>LV[n].u.every(u=>S.stars[u[0]]);
const BD=[
{id:'f',e:'🌟',n:'Langkah Pertama',d:'Selesaikan 1 pelajaran',t:()=>done()>=1},
{id:'s3',e:'🔥',n:'Rajin',d:'Streak 3 hari',t:()=>cs()>=3},
{id:'s7',e:'🏆',n:'Konsisten',d:'Streak 7 hari',t:()=>cs()>=7},
{id:'x1',e:'💎',n:'100 XP',d:'Kumpulkan 100 XP',t:()=>S.xp>=100},
{id:'x5',e:'🚀',n:'500 XP',d:'Kumpulkan 500 XP',t:()=>S.xp>=500},
{id:'x15',e:'👑',n:'1.500 XP',d:'Kumpulkan 1.500 XP',t:()=>S.xp>=1500},
{id:'st',e:'⭐',n:'Bintang Sempurna',d:'3 bintang di 10 pelajaran',t:()=>U.filter(u=>S.stars[u.t]===3).length>=10},
{id:'ac',e:'🎯',n:'Akurat',d:'Akurasi 90% (min. 50 jawaban)',t:()=>S.ans>=50&&S.cor/S.ans>=.9},
{id:'a1',e:'🌱',n:'Lulus Pemula',d:'Tuntaskan level A1',t:()=>lvAll(0)},
{id:'a2',e:'🌿',n:'Lulus Dasar',d:'Tuntaskan level A2',t:()=>lvAll(1)},
{id:'cv',e:'🗣️',n:'Pembicara',d:'Tuntaskan Percakapan',t:()=>lvAll(3)},
{id:'c1',e:'🎓',n:'Lulus C1',d:'Tuntaskan level C1',t:()=>lvAll(5)}];
let NB='';const newB=b0=>{const n=BD.filter(b=>b.t()&&!b0.includes(b.id));return n.length?'<br><b>🏅 Lencana baru: '+n.map(b=>b.e+' '+b.n).join(', ')+'</b>':''};
const unl=i=>i===0||!!S.stars[U[i-1].t];
function nextU(){const i=U.findIndex((u,k)=>!S.stars[u.t]&&unl(k));return i<0?null:{i,u:U[i]}}
function wotd(){const w=ALLI.filter(x=>!x.a.includes(' ')),d=new Date();return w[(d.getFullYear()*372+d.getMonth()*31+d.getDate())%w.length]}
function chest(){return S.claim!==today()?'<button class="btn g" style="margin:12px 0" onclick="claim()">🎁 Ambil hadiah harian (+20 XP)</button>':'<div class="card" style="text-align:center"><small>Hadiah harian hari ini sudah diambil ✅</small></div>'}
function claim(){if(S.claim===today())return;addXp(20);S.claim=today();save();render()}
const TABS=[['beranda','🏠','Beranda'],['belajar','📚','Belajar'],['kuis','🎯','Kuis'],['hadiah','🎁','Hadiah'],['profil','👤','Profil']];
const SV=b=>`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" focusable="false">${b}</svg>`;
const ICO={
beranda:SV('<path class="f" d="M4.5 20v-7.2C4.5 9 8 7.2 12 4.2c4 3 7.5 4.8 7.5 8.6V20z"/><path d="M12 4.2V2.6"/><path class="a" d="M12 1.2l.5 1.1 1.1.4-1.1.4-.5 1.1-.5-1.1-1.1-.4 1.1-.4z" stroke-width="1"/><path d="M2.8 20h18.4"/><path d="M10 20v-3.2a2 2 0 0 1 4 0V20"/>'),
belajar:SV('<path class="f" d="M12 6.8C9.8 5.1 6.6 4.6 3.2 5.1v13c3.4-.5 6.6 0 8.8 1.7 2.2-1.7 5.4-2.2 8.8-1.7v-13c-3.4-.5-6.6 0-8.8 1.7z"/><path d="M12 6.8v13"/><path class="a" d="M16.2 9.2l.6 1.3 1.4.2-1 1 .3 1.4-1.3-.7-1.3.7.3-1.4-1-1 1.4-.2z" stroke-width="1.1"/>'),
kuis:SV('<path class="f" d="M12 2.5l2.2 2.9 3.6-.5-.5 3.6 2.9 2.2-2.9 2.2.5 3.6-3.6-.5L12 21.5l-2.2-2.9-3.6.5.5-3.6L3.8 13.3l2.9-2.2-.5-3.6 3.6.5z" transform="translate(0 -.5)"/><circle class="a" cx="12" cy="11.8" r="2.3"/>'),
hadiah:SV('<rect class="f" x="3.5" y="9" width="17" height="11" rx="2"/><path d="M2.8 9h18.4v-0.1"/><path d="M12 9v11"/><path class="a" d="M12 9C9.5 9 7.6 7.9 7.8 6.2 8 4.6 10.3 4.5 12 9zM12 9c2.5 0 4.4-1.1 4.2-2.8C16 4.6 13.7 4.5 12 9z"/>'),
profil:SV('<path class="f" d="M4.5 21.2V11c0-3.6 3.2-6.4 7.5-8.8 4.3 2.4 7.5 5.2 7.5 8.8v10.2z"/><circle class="a" cx="12" cy="10.6" r="2.6"/><path d="M7.4 21.2c.4-3.2 2.3-4.9 4.6-4.9s4.2 1.7 4.6 4.9"/>')};
const MAILI='<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false" style="vertical-align:-3px;margin-right:5px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7.5l8 6 8-6"/></svg>';
const FOOT=`<footer class="foot"><div>Crafted with <span class="hrt" role="img" aria-label="cinta">♥</span> by <a href="${WEB}" target="_blank" rel="noopener"><b>Kurniapedia</b></a> 2026</div><div><a class="mail" href="mailto:admin@kurniapedia.my.id">${MAILI}admin@kurniapedia.my.id</a></div></footer>`;
// ===== TEMA: terang / gelap / otomatis (mengikuti perangkat) =====
const TK='arabiyyah-theme',mq=matchMedia('(prefers-color-scheme: dark)');
let TH='auto';try{const t=localStorage.getItem(TK);if(t==='light'||t==='dark')TH=t}catch(e){}
function applyTheme(){const d=TH==='dark'||(TH==='auto'&&mq.matches);document.documentElement.dataset.theme=d?'dark':'light';const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=d?'#1b1530':'#7a3f9d'}
function setTheme(v){TH=v;try{localStorage.setItem(TK,v)}catch(e){}applyTheme();document.querySelectorAll('.seg button').forEach(b=>{const on=b.dataset.v===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)})}
try{mq.addEventListener('change',()=>{if(TH==='auto')applyTheme()})}catch(e){}
applyTheme();
const SVI=b=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">${b}</svg>`;
const THI={light:SVI('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/>'),dark:SVI('<path d="M20 14.2A8.2 8.2 0 1 1 9.8 4a6.7 6.7 0 0 0 10.2 10.2z"/><path class="a" d="M17 3.6l.5 1.1 1.1.5-1.1.5-.5 1.1-.5-1.1-1.1-.5 1.1-.5z" stroke-width="1"/>'),auto:SVI('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 1 0-17z" fill="currentColor" stroke="none"/>')};
const themeCard=()=>`<div class="card"><b>Tampilan</b><div class="seg" role="group" aria-label="Pilih tema">${[['light','Terang'],['dark','Gelap'],['auto','Otomatis']].map(([v,t])=>`<button data-v="${v}" class="${TH===v?'on':''}" aria-pressed="${TH===v}" onclick="setTheme('${v}')">${THI[v]}<span>${t}</span></button>`).join('')}</div><small style="display:block;margin-top:8px">Otomatis mengikuti pengaturan terang/gelap di perangkatmu.</small></div>`
let TAB='beranda',SUB=null;
function nav(t){TAB=t;SUB=null;render()}
function sub(p){SUB=p;render()}
function home(){render()}
function render(){document.body.classList.remove('focus');scrollTo(0,0);
 $.innerHTML=tp()+(SUB?PAGES[SUB]():VIEW[TAB]());
 if(SUB==='sertifikat')drawNow();document.getElementById('nav').innerHTML=TABS.map(t=>`<button class="${t[0]===TAB?'on':''}"${t[0]===TAB?' aria-current="page"':''} onclick="nav('${t[0]}')">${ICO[t[0]]}${t[2]}</button>`).join('')}
const VIEW={
beranda:()=>{const n=nextU(),g=S.day.d===today()?S.day.xp:0,pc=Math.min(100,Math.round(g/S.goal*100)),w=wotd();
 return `<div class="hero"><div class="greet ar" style="text-align:left" lang="ar">أَهْلًا وَسَهْلًا</div><p><b>Halo, ${esc(S.name||'Sahabat')}! ${S.av}</b><br>Level ${lvl()} · ${S.xp} XP</p><div class="bar"><i style="width:${(S.xp%200)/2}%"></i></div></div>
<div class="card"><b>🎯 Target hari ini</b><div class="prog" style="margin:8px 0"><i style="width:${pc}%"></i></div><small>${g} / ${S.goal} XP${pc>=100?' · tercapai! 🎉':''}</small></div>
${n?`<button class="btn" onclick="learn(${n.i})">▶ Lanjutkan: ${n.u.t}</button>`:'<div class="card">🎉 Semua pelajaran sudah selesai!</div>'}${motiv()}
<div class="stats"><div><b>${done()}/${U.length}</b><small>Pelajaran</small></div><div><b>${cs()} 🔥</b><small>Streak</small></div><div><b>${acc()}</b><small>Akurasi</small></div></div>
<div class="card"><b>📅 Kata hari ini</b><div class="ar" style="font-size:38px;text-align:center">${w.a}</div><div style="text-align:center"><b>${w.i}</b> <small>${w.r}</small></div></div>${chest()}`},
belajar:()=>{let h='<h2 style="margin-top:0">Peta belajar</h2>',idx=0;
 LV.forEach((l,li)=>{h+=`<h2>${l.e} ${l.n} <small>${l.u.filter(u=>S.stars[u[0]]).length}/${l.u.length}</small></h2>`;
  l.u.forEach(()=>{const i=idx++,u=U[i],lock=!unl(i),s=S.stars[u.t]||0;
   h+=`<button class="unit" ${lock?'disabled':''} onclick="learn(${i})"><span class="ic" style="background:${G[li]}">${lock?'🔒':u.e}</span><span><b>${i+1}. ${u.t}</b><small>${u.it.length} materi</small></span><span class="st">${s?'⭐'.repeat(s):''}</span></button>`})});
 return h},
kuis:()=>{const dn=U.filter(u=>S.stars[u.t]),n=dn.flatMap(u=>u.it).length,wr=Object.keys(S.wr).length,b=(ic,g,t,d,f,off)=>`<button class="unit" ${off?'disabled':''} onclick="${f}"><span class="ic" style="background:${G[g]}">${ic}</span><span><b>${t}</b><small>${d}</small></span></button>`;
 return `<h2 style="margin-top:0">Pusat Kuis</h2>${n<4?'<div class="tip">Selesaikan minimal 1 pelajaran di tab Belajar untuk membuka kuis.</div><br>':''}`
 +b('🎲',1,'Kuis Acak','10 soal dari materi yang sudah kamu pelajari',"mix('acak')",n<4)
 +b('⚡',5,'Kuis Cepat','5 soal singkat',"mix('cepat')",n<4)
 +b('🛠️',4,'Latihan Kesalahan',wr?wr+' kata perlu diulang':'Belum ada kesalahan',"mix('salah')",!wr)
 +'<h2>Kuis per level</h2>'+LV.map((l,li)=>{const c=dn.filter(u=>u.lv===l.n).flatMap(u=>u.it).length;return b(l.e,li,l.n,c>=4?c+' materi siap diuji':'Selesaikan pelajaran level ini dulu',`mix('lv',${li})`,c<4)}).join('')},
hadiah:()=>`<h2 style="margin-top:0">Hadiah</h2><div class="card"><b>Level ${lvl()}</b><div class="prog" style="margin:8px 0"><i style="width:${(S.xp%200)/2}%"></i></div><small>${S.xp%200} / 200 XP menuju level ${lvl()+1}</small></div>${chest()}${certList()}<h2>🏅 Lencana (${BD.filter(b=>b.t()).length}/${BD.length})</h2><div class="bd">${BD.map(b=>{const k=b.t();return `<div class="b ${k?'':'lk'}"><span>${k?b.e:'🔒'}</span><b>${b.n}</b><small>${b.d}</small></div>`}).join('')}</div>`,
profil:()=>{const lk=(p,t,d)=>`<button class="unit" onclick="sub('${p}')"><span><b>${t}</b><small>${d}</small></span><span class="st">›</span></button>`;
 return `<h2 style="margin-top:0">Profil & Pengaturan</h2><div class="card"><div style="font-size:46px;text-align:center">${S.av}</div><label><b>Nama panggilan</b><input maxlength="20" value="${esc(S.name)}" placeholder="Nama kamu" onchange="setName(this.value)"></label><label style="display:block;margin-top:12px"><b>Nama pada sertifikat</b><input maxlength="40" value="${esc(S.full)}" placeholder="Nama lengkap" onchange="setFull(this.value)"></label><div class="chips">${AV.map(a=>`<button class="av ${a===S.av?'on':''}" onclick="setAv('${a}')">${a}</button>`).join('')}</div></div>
<div class="card"><label><b>Target harian (XP)</b><input type="number" inputmode="numeric" min="5" max="1000" step="5" value="${S.goal}" onchange="setGoal(this)"></label><small style="display:block;margin-top:8px">Isi sendiri sesuai kemampuanmu (5–1000 XP per hari). Satu pelajaran biasanya menghasilkan sekitar 60–110 XP.</small></div>
${themeCard()}<h2>Informasi</h2>${lk('tentang','Tentang Arabiyyah','Versi 1.0 dan dasar materi')}${lk('privasi','Kebijakan Privasi','Data apa yang disimpan')}${lk('syarat','Syarat Penggunaan','Aturan memakai aplikasi')}
${bkCard()}<h2>Data</h2><button class="btn g" onclick="rst(this)">🗑️ Hapus semua data</button><small style="display:block;margin-top:8px">Menghapus nama, progres, XP, dan lencana dari perangkat ini.</small><p style="text-align:center;font-size:12px;color:var(--mu);margin:18px 0 0">Arabiyyah v1.0</p>${FOOT}`}};
// ===== CADANGAN: kode teks yang bisa disalin/ditempel; divalidasi ketat saat dipulihkan =====
const enc=o=>{let t='';for(const c of new TextEncoder().encode(JSON.stringify(o)))t+=String.fromCharCode(c);return 'ARB1.'+btoa(t)};
const dec=t=>{t=String(t).trim();if(t.indexOf('ARB1.')!==0)throw 0;const r=atob(t.slice(5).replace(/\s/g,''));return JSON.parse(new TextDecoder().decode(Uint8Array.from(r,c=>c.charCodeAt(0))))};
function clean(o){if(!o||typeof o!=='object')throw 0;
 const d=D0(),n=(v,lo,hi,df)=>{v=Math.round(Number(v));return Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):df},t=(v,m)=>typeof v==='string'?v.slice(0,m):'',ts=new Set(U.map(u=>u.t)),ar=new Set(ALLI.map(x=>x.a));
 d.xp=n(o.xp,0,1e7,0);d.streak=n(o.streak,0,36500,0);d.last=t(o.last,40);d.name=t(o.name,20);d.full=t(o.full,40);d.av=AV.includes(o.av)?o.av:d.av;d.goal=n(o.goal,5,1000,20);
 d.ans=n(o.ans,0,1e7,0);d.cor=Math.min(d.ans,n(o.cor,0,1e7,0));d.claim=t(o.claim,40);
 Object.entries(o.stars&&typeof o.stars==='object'?o.stars:{}).forEach(([k,v])=>{if(ts.has(k)&&[1,2,3].includes(v))d.stars[k]=v});
 Object.keys(o.wr&&typeof o.wr==='object'?o.wr:{}).forEach(k=>{if(ar.has(k))d.wr[k]=1});
 if(o.day&&typeof o.day==='object')d.day={d:t(o.day.d,40),xp:n(o.day.xp,0,1e6,0)};
 Object.entries(o.certs&&typeof o.certs==='object'?o.certs:{}).forEach(([k,v])=>{if(/^[0-5]$/.test(k)&&/^\d{4}-\d{2}-\d{2}$/.test(v))d.certs[k]=v});
 return d}
async function cpBk(b){const c=enc(S);try{await navigator.clipboard.writeText(c);b.textContent='✅ Kode tersalin'}catch(e){const r=document.getElementById('rs');r.value=c;r.select();b.textContent='Salin manual dari kotak di bawah'}setTimeout(()=>{if(b.isConnected)b.textContent='📋 Salin kode cadangan'},3500)}
let rsPend=null;
function rsBk(b){const m=document.getElementById('rsm');let d;
 try{d=clean(dec(document.getElementById('rs').value))}catch(e){rsPend=null;m.textContent='Kode tidak valid. Pastikan seluruh kode tersalin, dimulai dari ARB1.';return}
 const info=d.xp+' XP, '+U.filter(u=>d.stars[u.t]).length+' pelajaran selesai';
 if(!rsPend||rsPend.k!==document.getElementById('rs').value){rsPend={k:document.getElementById('rs').value};m.textContent='Kode berisi '+info+'. Ketuk lagi untuk mengganti progres di perangkat ini.';b.textContent='⚠️ Ketuk lagi untuk memulihkan';return}
 rsPend=null;S=d;save();render()}
function bkCard(){const ios=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const hint=standalone()?'':`<div class="card"><b>📲 Pasang di layar utama</b><small style="display:block;margin-top:6px">${ios?'Di Safari, ketuk ikon Bagikan lalu pilih “Tambahkan ke Layar Utama”. Aplikasi yang terpasang lebih aman dari penghapusan data otomatis oleh Safari.':DP?'Ketuk tombol ⬇️ Pasang di bagian atas halaman.':'Buka menu browser lalu pilih “Pasang aplikasi” atau “Tambahkan ke layar utama”.'}</small></div>`;
 return hint+`<h2>Cadangan progres</h2><div class="card"><small style="display:block;margin-bottom:10px">Progres hanya tersimpan di perangkat ini. Salin kodenya dan simpan (misalnya kirim ke dirimu sendiri) untuk memindahkan atau mengamankannya.</small><button class="btn g" onclick="cpBk(this)">📋 Salin kode cadangan</button><label style="margin-top:12px"><b>Pulihkan dari kode</b><textarea id="rs" rows="3" placeholder="Tempel kode cadangan di sini" oninput="rsPend=null"></textarea></label><button class="btn g" style="margin-top:10px" onclick="rsBk(this)">♻️ Pulihkan</button><small id="rsm" role="status" style="display:block;margin-top:8px"></small></div>`}
function setName(v){S.name=v.trim().slice(0,20);save()}
function setAv(a){S.av=a;save();render()}
function setGoal(e){let v=Math.round(Number(e.value));if(!(v>=5))v=e.value===''||!isFinite(v)?20:5;v=Math.min(1000,v);S.goal=v;e.value=v;save()}
let rc=0;function rst(b){if(!rc){rc=1;b.textContent='⚠️ Ketuk lagi untuk menghapus semua data';setTimeout(()=>{rc=0;if(b.isConnected)b.textContent='🗑️ Hapus semua data'},4000)}else{rc=0;S=D0();save();render()}}
function mix(m,a){const dn=U.filter(u=>S.stars[u.t]);let its=dn.flatMap(u=>u.it),n=10;
 if(m==='cepat')n=5;if(m==='salah'){its=ALLI.filter(x=>S.wr[x.a])}
 if(m==='lv')its=dn.filter(u=>u.lv===LV[a].n).flatMap(u=>u.it);
 if(!its.length)return;
 document.body.classList.add('focus');its=sh(its).slice(0,n);
 const qs=its.map(x=>({x,t:x.a.split(' ').length>=3&&Math.random()<.6?3:Math.floor(Math.random()*2)})),sm=its.filter(x=>x.a.split(' ').length<=2);
 if(sm.length>=4)qs.splice(Math.min(3,qs.length),0,{m:sh(sm).slice(0,4)});
 Q={i:-1,h:5,miss:0,ok:0,n:qs.length,queue:qs,done:0,ans:false};ask()}
const BK='<button class="btn g" style="margin-bottom:12px" onclick="nav(\'profil\')">← Kembali</button>',LNK=`<a href="${WEB}" target="_blank" rel="noopener"><b>Kurniapedia</b></a>`;
const PAGES={
tentang:()=>BK+`<div class="card doc"><h3 style="margin-top:0">Arabiyyah</h3><p>Aplikasi belajar bahasa Arab untuk orang Indonesia, dikemas seperti game dan kuis. Belajar dari sapaan dan perkenalan sampai fondasi tingkat B2 dan C1, lengkap dengan percakapan sehari-hari.</p><h3>Fitur</h3><ul><li>${U.length} pelajaran dan ${ALLI.length} butir materi dalam 6 level</li><li>Latihan: pilihan ganda dua arah, susun kalimat, dan mencocokkan</li><li>Target harian, streak, XP, level pemain, dan lencana</li><li>Latihan Kesalahan untuk mengulang kata yang masih salah</li><li>Suara pengucapan (muncul bila perangkatmu punya suara Arab) dan kode cadangan progres</li><li>Bisa dipasang sebagai aplikasi (PWA) dan dipakai offline setelah dibuka sekali</li></ul><h3>Dasar materi</h3>${REF.replace('<details class="ref">','<details class="ref" open>')}<h3>Catatan</h3><p>Pelajaran dimulai dari sapaan, jadi sebaiknya kamu sudah dapat membaca huruf Arab (hijaiyah) dan harakat dasar. Transliterasi Latin ditampilkan pada kata, tetapi tidak pada kalimat.</p><p>Materi disusun mandiri dan belum ditinjau pakar bahasa Arab. Jika menemukan kekeliruan, mohon beri tahu kami lewat situs di bawah ini agar bisa diperbaiki.</p><h3>Pembuat</h3><p>Dibuat oleh ${LNK} · <a href="${WEB}" target="_blank" rel="noopener">kurniapedia.my.id</a><br>Versi 1.0 · Desember 2026</p></div>`,
privasi:()=>BK+`<div class="card doc"><h3 style="margin-top:0">Kebijakan Privasi</h3><p><small>Berlaku sejak 5 Desember 2026</small></p><p>Arabiyyah tidak meminta akun, email, nomor telepon, atau data identitas lain. Kamu bisa memakai semua fitur tanpa mendaftar.</p><h3>1. Data yang disimpan di perangkatmu</h3><p>Nama panggilan (opsional), nama untuk sertifikat (opsional), avatar, target harian, serta progres belajar: bintang, XP, streak, statistik jawaban, dan daftar kata yang perlu diulang. Semua ini disimpan di penyimpanan lokal browser (localStorage) pada perangkatmu dan tidak dikirim ke server kami.</p><h3>2. Layanan pihak ketiga</h3><ul><li><b>Google Fonts:</b> font dimuat dari server Google, sehingga Google dapat menerima alamat IP dan informasi browser sesuai kebijakan privasi Google.</li><li><b>Penyedia hosting</b> (saat ini Cloudflare Pages) dapat mencatat data teknis standar seperti alamat IP dan waktu akses untuk keamanan dan operasional.</li><li><b>Suara pengucapan:</b> memakai mesin suara bawaan perangkat atau browser kamu. Pada sebagian perangkat, mesin suara dapat memproses teks lewat layanan daring milik penyedia perangkat; teks itu tidak dikirim ke server kami.</li></ul><p>Versi ini tidak memasang iklan, pelacak, maupun analitik pihak ketiga.</p><h3>3. Cookie dan cache</h3><p>Aplikasi tidak memakai cookie. Aplikasi memakai localStorage dan cache browser (service worker) agar bisa dibuka tanpa internet.</p><h3>4. Anak-anak</h3><p>Aplikasi ini dapat dipakai pelajar dari berbagai usia dan tidak sengaja mengumpulkan data pribadi anak. Kami menyarankan pendamping mengingatkan anak agar memakai nama panggilan, bukan nama lengkap.</p><h3>5. Menghapus data</h3><p>Buka Profil lalu pilih “Hapus semua data”, atau hapus data situs ini lewat pengaturan browser. Kode cadangan dibuat di perangkatmu dan hanya berpindah jika kamu sendiri yang menyalin dan membagikannya; hapus salinan kode itu jika tidak diperlukan. Perlu diingat, siapa pun yang memakai perangkat dan browser yang sama dapat melihat progresmu.</p><h3>6. Perubahan kebijakan</h3><p>Jika kelak ditambahkan fitur seperti akun, penyimpanan awan, atau analitik, kebijakan ini akan diperbarui sebelum fitur tersebut aktif.</p><h3>7. Kontak</h3><p>Pertanyaan tentang privasi dapat disampaikan melalui ${LNK} (<a href="${WEB}" target="_blank" rel="noopener">kurniapedia.my.id</a>).</p></div>`,
syarat:()=>BK+`<div class="card doc"><h3 style="margin-top:0">Syarat Penggunaan</h3><p><small>Berlaku sejak 4 Desember 2026</small></p><p>Dengan memakai Arabiyyah, kamu menyetujui syarat berikut.</p><h3>1. Penggunaan</h3><p>Aplikasi disediakan gratis untuk belajar pribadi dan nonkomersial. Kamu tidak diperkenankan menyalin, menjual, atau menyebarluaskan ulang materi atau kode aplikasi tanpa izin tertulis, serta tidak boleh mengganggu atau menyalahgunakan layanan.</p><h3>2. Isi materi</h3><p>Materi disusun mandiri untuk tujuan belajar dan belum ditinjau pakar. Kami berusaha akurat, tetapi tidak menjamin materi bebas dari kesalahan. Aplikasi ini bukan pengganti guru atau lembaga bahasa; untuk pelafalan dan tata bahasa yang mendalam, belajarlah bersama pengajar.</p><h3>3. Hak cipta</h3><p>© 2026 ${LNK}. Nama buku dan lembaga yang disebut sebagai rujukan adalah milik masing-masing pemiliknya dan tidak berafiliasi dengan aplikasi ini.</p><h3>4. Progres dan data</h3><p>Progres tersimpan di perangkatmu dan dapat hilang jika data browser dihapus atau perangkat diganti. Kamu bertanggung jawab atas data di perangkatmu sendiri.</p><h3>5. Tanpa jaminan dan batasan tanggung jawab</h3><p>Layanan diberikan apa adanya tanpa jaminan tertentu. Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian yang timbul dari penggunaan atau ketidakmampuan menggunakan aplikasi.</p><h3>6. Perubahan</h3><p>Kami dapat mengubah aplikasi dan syarat ini sewaktu-waktu. Penggunaan lanjutan berarti kamu menerima perubahan tersebut.</p><h3>7. Hukum yang berlaku</h3><p>Syarat ini tunduk pada hukum Republik Indonesia.</p><h3>8. Kontak</h3><p>Hubungi kami melalui ${LNK} (<a href="${WEB}" target="_blank" rel="noopener">kurniapedia.my.id</a>).</p></div>`};
// ===== Motivasi & sertifikat =====
const MOT=[
['Bismillah. Mulailah dari satu kata hari ini, Allah memudahkan langkah yang konsisten.',''],
['Dan katakanlah: “Ya Tuhanku, tambahkanlah ilmu kepadaku.” (QS. Thaha: 114)','وَقُلْ رَبِّ زِدْنِي عِلْمًا'],
['Sesungguhnya bersama kesulitan ada kemudahan. (QS. Al-Insyirah: 6)','إِنَّ مَعَ الْعُسْرِ يُسْرًا'],
['Sesungguhnya Kami menurunkannya sebagai Al-Qur’an berbahasa Arab agar kamu memahaminya. (QS. Yusuf: 2)','إِنَّا أَنزَلْنَاهُ قُرْآنًا عَرَبِيًّا لَعَلَّكُمْ تَعْقِلُونَ'],
['Siapa menempuh jalan untuk mencari ilmu, Allah mudahkan baginya jalan menuju surga. (HR. Muslim)','مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ'],
['Amal yang paling dicintai Allah adalah yang paling terus-menerus, meski sedikit. (HR. Bukhari dan Muslim)','أَحَبُّ الْأَعْمَالِ إِلَى اللَّهِ أَدْوَمُهَا وَإِنْ قَلَّ'],
['Sebaik-baik kalian adalah yang belajar Al-Qur’an dan mengajarkannya. (HR. Bukhari)','خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ'],
['Ya Tuhanku, lapangkanlah dadaku dan mudahkanlah urusanku. (QS. Thaha: 25–26)','رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي'],
['Manusia hanya memperoleh apa yang telah diusahakannya. (QS. An-Najm: 39)','وَأَنْ لَيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَى'],
['Apabila engkau telah membulatkan tekad, bertawakallah kepada Allah. (QS. Ali ‘Imran: 159)','فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ'],
['Niatkan belajar bahasa Arab untuk memahami Al-Qur’an dan sunnah, maka lelahmu bernilai ibadah, insya Allah.',''],
['Salah itu tanda kamu sedang belajar. Ulangi, lalu mohon kemudahan kepada Allah.',''],
['Pepatah Arab: siapa bersungguh-sungguh, ia akan mendapatkan.','مَنْ جَدَّ وَجَدَ']];
let MI=0;
function motiv(){const d=new Date(),m=MOT[(d.getFullYear()*372+d.getMonth()*31+d.getDate()+MI)%MOT.length],c=cs();
 return `<div class="card mot" id="mot"><b>Semangat Belajar</b><p>${c>=2?`Hebat! Kamu sudah belajar ${c} hari berturut-turut. `:''}${m[0]}</p>${m[1]?`<div class="ar mar">${m[1]}</div>`:''}<button class="lnk" onclick="nextMot()">Pesan lain ›</button></div>`}
function nextMot(){MI++;document.getElementById('mot').outerHTML=motiv()}
const CODES=['A1','A2','B1','PC','B2','C1'];let CERT=0;
function setFull(v){S.full=v.trim().slice(0,40);save();const b=document.getElementById('dl');if(b)b.disabled=!S.full}
function certList(){return '<h2>Sertifikat</h2>'+LV.map((l,li)=>{const ok=lvAll(li),r=l.u.filter(u=>!S.stars[u[0]]).length;
 return `<button class="unit" ${ok?'':'disabled'} onclick="openCert(${li})"><span class="ic" style="background:${G[li]}">${ok?'🎓':'🔒'}</span><span><b>${l.n}</b><small>${ok?'Sertifikat siap diunduh':'Selesaikan '+r+' pelajaran lagi'}</small></span><span class="st">${ok?'›':''}</span></button>`}).join('')}
function openCert(li){CERT=li;sub('sertifikat')}
PAGES.sertifikat=()=>`<button class="btn g" style="margin-bottom:12px" onclick="nav('hadiah')">← Kembali</button><h2 style="margin-top:0">Sertifikat ${LV[CERT].n}</h2>${S.full?'':'<div class="tip">Isi nama lengkapmu di Profil agar tercetak di sertifikat.<br><button class="lnk" onclick="nav(\'profil\')">Buka Profil ›</button></div>'}<canvas id="cv" class="cert" width="1600" height="1130"></canvas><button class="btn" style="margin-top:12px" id="dl" onclick="dlCert()" ${S.full?'':'disabled'}>Unduh sertifikat (PNG)</button><small style="display:block;margin-top:8px">Penghargaan penyelesaian belajar mandiri di Arabiyyah, bukan ijazah atau sertifikasi resmi.</small>`;
function drawNow(){const c=document.getElementById('cv');if(c)drawCert(c,CERT)}
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function dlCert(){const c=document.getElementById('cv'),fn='Sertifikat-Arabiyyah-'+CODES[CERT]+'.png';c.toBlob(async b=>{
 try{const f=new File([b],fn,{type:'image/png'});if(standalone()&&navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Sertifikat Arabiyyah'});return}}catch(e){if(e&&e.name==='AbortError')return}
 const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)})}
async function drawCert(c,li){
 const x=c.getContext&&c.getContext('2d');if(!x)return;
 try{await Promise.all(['700 60px "Reem Kufi"','700 60px "Poppins"','600 24px "Plus Jakarta Sans"','400 24px "Plus Jakarta Sans"'].map(f=>document.fonts.load(f)))}catch(e){}
 const W=1600,H=1130,L=LV[li],n=L.u.length,m=L.u.reduce((a,u)=>a+u[3].split(';').length,0),av=(L.u.reduce((a,u)=>a+(S.stars[u[0]]||0),0)/n).toFixed(1).replace('.',','),nm=S.full||'Nama Lengkap',code=CODES[li];
 if(S.full&&!S.certs[li]){S.certs[li]=new Date().toISOString().slice(0,10);save()}
 const iso=S.certs[li]||new Date().toISOString().slice(0,10),dt=new Date(iso+'T12:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'}),
 no='ARB-'+code+'-'+iso.replace(/-/g,'')+'-'+[...nm+li].reduce((a,ch)=>(a*31+ch.charCodeAt(0))>>>0,7).toString(36).toUpperCase().slice(-4).padStart(4,'0'),
 SF='"Reem Kufi","Poppins",sans-serif',SS='"Plus Jakarta Sans",system-ui,sans-serif',PL='#4a2a6a',GD='#b8923a',MU='#5c5470';
 c.width=W;c.height=H;
 let g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#fffdf8');g.addColorStop(1,'#f6eddc');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle=PL;x.lineWidth=10;x.strokeRect(40,40,W-80,H-80);x.strokeStyle=GD;x.lineWidth=3;x.strokeRect(62,62,W-124,H-124);x.lineWidth=1.5;x.strokeRect(76,76,W-152,H-152);
 [[62,62],[W-62,62],[62,H-62],[W-62,H-62]].forEach(([a,b])=>{x.save();x.translate(a,b);x.rotate(Math.PI/4);x.fillStyle=GD;x.fillRect(-13,-13,26,26);x.fillStyle='#fffdf8';x.fillRect(-6,-6,12,12);x.restore()});
 const T=(t,y,f,col,sp,cx)=>{x.font=f;x.fillStyle=col;x.textAlign='center';if('letterSpacing' in x)x.letterSpacing=sp||'0px';x.fillText(t,cx===undefined?W/2:cx,y)};
 T('ARABIYYAH',185,'600 32px '+SS,GD,'12px');
 T('Sertifikat',295,'700 104px '+SF,PL,'2px');
 T('PENYELESAIAN BELAJAR BAHASA ARAB',348,'600 23px '+SS,MU,'7px');
 x.fillStyle=GD;x.fillRect(W/2-170,385,140,3);x.fillRect(W/2+30,385,140,3);x.save();x.translate(W/2,386.5);x.rotate(Math.PI/4);x.fillRect(-8,-8,16,16);x.restore();
 T('Diberikan kepada',460,'400 28px '+SS,MU,'1px');
 let fs=88;x.font='700 '+fs+'px '+SF;while(x.measureText(nm).width>1150&&fs>40){fs-=4;x.font='700 '+fs+'px '+SF}
 T(nm,570,'700 '+fs+'px '+SF,'#2e2a4d','0px');
 x.fillStyle=GD;x.fillRect(W/2-440,600,880,3);
 T('telah menyelesaikan seluruh pelajaran pada level',675,'400 29px '+SS,MU,'0px');
 T(L.n,752,'700 56px '+SF,PL,'1px');
 T(n+' pelajaran  ·  '+m+' materi  ·  rata-rata '+av+' dari 3 bintang',806,'400 25px '+SS,MU,'0px');
 const sx=W/2,sy=905,rg=x.createRadialGradient(sx-20,sy-20,8,sx,sy,72);rg.addColorStop(0,'#f4dea4');rg.addColorStop(1,GD);
 x.fillStyle=rg;x.beginPath();x.arc(sx,sy,70,0,7);x.fill();x.strokeStyle='#fffdf8';x.lineWidth=3;x.beginPath();x.arc(sx,sy,58,0,7);x.stroke();
 T(code,sy+14,'700 40px '+SF,PL,'0px');
 const col=(cx,top,bot)=>{x.fillStyle=PL;x.fillRect(cx-170,sy+12,340,2);T(top,sy-6,'600 27px '+SF,'#2e2a4d','0px',cx);T(bot,sy+48,'600 19px '+SS,MU,'3px',cx)};
 col(330,dt,'TANGGAL TERBIT');col(W-330,'Kurniapedia','PENGEMBANG ARABIYYAH');
 T('No. '+no,1010,'600 20px '+SS,GD,'3px');
 T('Penghargaan penyelesaian belajar mandiri di Arabiyyah  ·  kurniapedia.my.id',1040,'400 17px '+SS,MU,'0px');
}
// ===== LEARN =====
function learn(i){scrollTo(0,0);document.body.classList.add('focus');const u=U[i];
  $.innerHTML=tp()+`<button class="btn g" onclick="home()" style="margin-bottom:14px">← Kembali</button><h2 style="margin-top:0">${u.lv} · ${u.t}</h2><div class="tip">💡 ${u.tip}</div><div class="grid">${u.it.map(x=>`<div class="fc">${spk(x.a)}<div class="ar">${x.a}</div><b>${x.i}</b><small>${x.r}</small></div>`).join('')}</div><button class="btn" onclick="start(${i})">Mulai Kuis 🎮</button>`;
}
// ===== QUIZ =====
let Q;
const hd=()=>`<div class="top"><button class="pill" onclick="home()">✕</button><div class="prog"><i style="width:${Q.done/Q.n*100}%"></i></div><span class="pill">❤️ ${Q.h}</span></div>`;
const isSent=x=>x.a.split(' ').length>=3;
function distract(x,f,n){const seen=new Set([x[f]]),out=[],own=Q.i>=0?U[Q.i].it:[],learned=U.filter(u=>S.stars[u.t]).flatMap(u=>u.it);
 const take=(pool,same)=>{for(const p of sh(pool)){if(out.length>=n)return;if(seen.has(p[f])||(same&&isSent(p)!==isSent(x)))continue;seen.add(p[f]);out.push(p[f])}};
 take(own,true);take(learned,true);take(ALLI,true);take(ALLI,false);return out}
function start(i){const u=U[i],its=sh(u.it).slice(0,8),
 qs=its.map(x=>({x,t:x.a.split(' ').length>=3&&Math.random()<.6?3:Math.floor(Math.random()*2)})),
 sm=u.it.filter(x=>x.a.split(' ').length<=2);
 if(sm.length>=4)qs.splice(Math.min(3,qs.length),0,{m:sh(sm).slice(0,4)});
 Q={i,h:5,miss:0,ok:0,n:qs.length,queue:qs,done:0,ans:false};ask()}
function ask(){scrollTo(0,0);
 if(Q.h<=0)return end(false);if(!Q.queue.length)return end(true);
 const c=Q.c=Q.queue[0];Q.ans=false;
 if(c.m)return match(c.m);if(c.t===3)return arrange();
 const f=Q.f=c.t===1?'a':'i';
 let o=sh([c.x[f],...distract(c.x,f,3)]);
 const q=c.t===0?`<div class="ar">${c.x.a}</div>${spk(c.x.a)}<br><small>Apa artinya?</small>`:`<div class="t">${c.x.i}</div><small>Pilih tulisan Arabnya</small>`;
 $.innerHTML=hd()+`<div class="q">${q}</div>`+o.map(v=>`<button class="opt ${f==='a'?'ar':''}" data-v="${v.replace(/"/g,'&quot;')}" onclick="pick(this)">${v}</button>`).join('')+'<div id="fb" role="status" aria-live="polite"></div>';
 }
function fbk(r,c){document.getElementById('fb').innerHTML=`<div class="fb ${r?'ok':'no'}"><p>${r?'✅ Benar! Mantap!':'❌ Kurang tepat'}</p><div class="ar" style="font-size:26px;text-align:right">${c.x.a}</div>${spk(c.x.a)}<div style="margin-bottom:10px"><b>${c.x.i}</b> <small>${c.x.r}</small></div><button class="btn" onclick="ask()">Lanjut</button></div>`;document.getElementById('fb').scrollIntoView({block:'nearest',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
function fin(r,c){Q.queue.shift();S.ans++;if(r){S.cor++;delete S.wr[c.x.a]}else S.wr[c.x.a]=1;save();if(r){Q.done++;Q.ok++}else{Q.h--;Q.miss++;Q.queue.push({x:c.x,t:c.t===3?1:1-c.t})}fbk(r,c)}
function pick(b){if(Q.ans)return;Q.ans=true;const c=Q.c,r=b.dataset.v===c.x[Q.f];document.querySelectorAll('.opt').forEach(o=>{if(o.dataset.v===c.x[Q.f])o.classList.add('ok')});if(!r)b.classList.add('no');fin(r,c)}
// susun kalimat
function arrange(){scrollTo(0,0);const w=Q.c.x.a.split(' ');Q.w=w;Q.sel=[];Q.bank=sh(w.map((t,k)=>({t,k})));Q.ans=false;drawA()}
function drawA(){const c=Q.c,ch=(b,f)=>`<button class="chip" onclick="${f}(${b.k})">${b.t}</button>`;
 $.innerHTML=hd()+`<div class="q"><div class="t">${c.x.i}</div><small>Susun kalimat Arab yang benar</small></div><div class="ans ar">${Q.sel.map(b=>ch(b,'us')).join('')}</div><div class="bank ar">${Q.bank.filter(b=>!Q.sel.includes(b)).map(b=>ch(b,'sl')).join('')}</div><button class="btn" ${Q.sel.length===Q.w.length?'':'disabled'} onclick="chk()">Periksa</button><div id="fb" role="status" aria-live="polite"></div>`}
function sl(k){Q.sel.push(Q.bank.find(b=>b.k===k));drawA()}
function us(k){Q.sel=Q.sel.filter(b=>b.k!==k);drawA()}
function chk(){if(Q.ans)return;Q.ans=true;const c=Q.c,r=Q.sel.map(b=>b.t).join(' ')===c.x.a;document.querySelector('.btn').style.display='none';document.querySelectorAll('.chip').forEach(x=>x.disabled=true);fin(r,c)}
// mencocokkan
function match(m){Q.m=m;Q.mA=sh([0,1,2,3]);Q.mI=sh([0,1,2,3]);Q.mp=null;Q.md=[];drawM()}
function drawM(){const m=Q.m,d=i=>Q.md.includes(i);
 $.innerHTML=hd()+`<div class="q"><div class="t">Cocokkan pasangan</div><small>Ketuk tulisan Arab, lalu artinya</small></div><div class="mg"><div>${Q.mA.map(i=>`<button class="opt ar ${d(i)?'ok':''} ${Q.mp===i?'sel':''}" ${d(i)?'disabled':''} onclick="ma(${i})">${m[i].a}</button>`).join('')}</div><div>${Q.mI.map(i=>`<button class="opt ${d(i)?'ok':''}" ${d(i)?'disabled':''} onclick="mi(${i})">${m[i].i}</button>`).join('')}</div></div>`}
function ma(i){Q.mp=i;drawM()}
function mi(j){if(Q.mp===null)return;if(Q.mp===j){Q.md.push(j);S.ans++;S.cor++;delete S.wr[Q.m[j].a]}else{Q.h--;Q.miss++;S.ans++;S.wr[Q.m[Q.mp].a]=1}Q.mp=null;save();
 if(Q.h<=0)return end(false);
 if(Q.md.length===4){Q.queue.shift();Q.done++;Q.ok+=2;return ask()}drawM()}
function end(win){scrollTo(0,0);document.body.classList.remove('focus');const B0=BD.filter(b=>b.t()).map(b=>b.id);NB='';
  const s=win?(Q.miss===0?3:Q.miss<=2?2:1):0,xp=win?Q.ok*10+s*5:0;
  if(win){keep();if(Q.i>=0)S.stars[U[Q.i].t]=Math.max(S.stars[U[Q.i].t]||0,s);addXp(xp);
    const d=new Date().toDateString();if(S.last!==d){const y=new Date(Date.now()-864e5).toDateString();S.streak=S.last===y?S.streak+1:1;S.last=d}save();NB=newB(B0)}
  const nxt=win&&Q.i>=0&&Q.i+1<U.length;
  $.innerHTML=tp()+`<div class="center"><div class="big">${win?'🎉':'💔'}</div><h2 style="font-size:24px;color:var(--tx);text-transform:none">${win?'Pelajaran selesai!':'Nyawa habis'}</h2><p>${win?`${'⭐'.repeat(s)} · +${xp} XP${NB}`:'Tenang, ulangi materinya dulu lalu coba lagi.'}</p><br>${nxt?`<button class="btn" onclick="learn(${Q.i+1})">Pelajaran berikutnya →</button><br>`:''}<button class="btn g" onclick="${win||Q.i<0?'home()':`learn(${Q.i})`}">${win||Q.i<0?'Selesai':'Pelajari lagi'}</button></div>`;
}
home();
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
