'use strict';
{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ls={g(k,d){try{return JSON.parse(localStorage.getItem('th2.'+k))??d}catch{return d}},s(k,v){try{localStorage.setItem('th2.'+k,JSON.stringify(v));return true}catch{toast('!');return false}},r(k){try{localStorage.removeItem('th2.'+k)}catch{}}};
const S={tab:'today',cat:'route',ph:'basic',lang:ls.g('lang','he'),trip:ls.g('trip',null),items:ls.g('items',{}),checks:ls.g('checks',{}),cash:ls.g('cash',''),med:ls.g('med',{}),rate:ls.g('rate','9.8'),baht:'100',txt:'',recent:ls.g('recent',[]),tr:ls.g('tr',{}),q:'',nosr:ls.g('nosr',{})};
let imgs={},lastOver=null,rec=null;
const ix=()=>({he:0,en:1,th:2})[S.lang],L=a=>a?E(a[ix()]):'',U=k=>E(UI[k][ix()]),raw=k=>UI[k][ix()];
const now=()=>window.__now?+new Date(window.__now):Date.now();

const IC={home:'M3 11 12 4l9 7v9h-6v-6H9v6H3z',route:'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM16 7h-5a3.500 3.500 0 0 0 0 7h2a3.500 3.500 0 0 1 0 7H8',chat:'M4 4h16v12H9l-5 4zM8 9h8M8 12h5',show:'M7 2h10v20H7zM11 18h2',docs:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
globe:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z',aim:'M12 18a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM12 2v4M12 18v4M2 12h4M18 12h4',bus:'M4 5h16v12H4zM4 11h16M7 17v2M17 17v2M8 14h.01M16 14h.01',alert:'M12 3 2 20h20zM12 10v4M12 17v.01',car:'M4 16v-4l2-5h12l2 5v4zM4 16v3M20 16v3M7 13h.01M17 13h.01',bowl:'M3 11h18a9 9 0 0 1-6 8H9a9 9 0 0 1-6-8zM9 7V4M13 7V3',bed:'M3 18V6M3 14h18v4M21 14v-2a3 3 0 0 0-3-3H9v5',ship:'M3 15h18l-3 5H6zM6 15V9h12v6M12 9V4',bike:'M6 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM9 16h5l3-8h-3M7 10h5',bag:'M5 8h14l1 13H4zM9 8V6a3 3 0 0 1 6 0v2',plus:'M12 5v14M5 12h14',plane:'M10 14 3 12l1-2 7 0 4-6h2l-1 6 4 0 1 2-5 1-3 6h-2z',shield:'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4',coin:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9 8h4a2 2 0 0 1 0 4H9zM9 12h5a2 2 0 0 1 0 4H9zM11 6v12',bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11z',pin:'M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',play:'M4 9v6h4l5 4V5L8 9zM17 9a4 4 0 0 1 0 6',mic:'M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zM6 11a6 6 0 0 0 12 0M12 17v4',phone:'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',check:'M5 12l5 5 9-10',cam:'M4 8h4l2-3h4l2 3h4v11H4zM12 16a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',heart:'M12 20s-8-5-8-11a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 6-8 11-8 11z',keys:'M3 6h18v12H3zM7 10h.01M12 10h.01M17 10h.01M8 14h8',right:'M5 12h14M13 6l6 6-6 6',left:'M19 12H5M11 6l-6 6 6 6',up:'M12 19V5M6 11l6-6 6 6',down:'M12 5v14M6 13l6 6 6-6',walk:'M13 5a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM9 21l3-6-2-3 1-5 3 3 3 1M12 15l3 2 1 4M11 7l-3 2-1 3',x:'M6 6l12 12M18 6 6 18'};
const ic=k=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const go=()=>S.lang==='he'?ic('left'):ic('right');
const map=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
const ext='target="_blank" rel="noopener noreferrer"';
const B=(a,k,txt,cls='',icon='')=>`<button class="btn ${cls}" data-a="${a}" data-k="${E(k)}">${icon?ic(icon):''}${txt}</button>`;
const langs=()=>`<div class="lang" role="group" aria-label="Language">${[['he','עב'],['en','EN'],['th','ไทย']].map(l=>`<button data-a="lang" data-k="${l[0]}" aria-pressed="${S.lang===l[0]}">${l[1]}</button>`).join('')}</div>`;
const bar=()=>`<div class="bar">${langs()}<button class="sosb" data-a="sos">${ic('alert')}${U('sos')}</button></div>`;
const obar=(l=1)=>`<div class="bar"><button class="btn l" data-a="close">${S.lang==='he'?ic('right'):ic('left')}${U('back')}</button>${l?langs():''}</div>`;
const tag=k=>k==='res'?`<span class="tag">${U('reserved')}</span>`:k==='ok'?`<span class="tag">${U('booked')}</span>`:k==='need'?`<span class="tag x">${U('missing')}</span>`:`<span class="tag w">${U('planned')}</span>`;
const dm=d=>d?`<span class="ltr">${+d.slice(8)}.${+d.slice(5,7)}</span>`:'';
const toast=m=>{const t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),4200)};

/* ---------- כניסה ---------- */
const un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function unlock(code){
 const r=await fetch('trip.enc.json',{cache:'no-cache'}).catch(()=>fetch('trip.enc.json'));const j=await r.json();
 if(S.trip&&S.trip.v===j.v)return true;
 const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(code.trim().toLowerCase()),'PBKDF2',false,['deriveKey']);
 const key=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(j.s),iterations:j.n},k,{name:'AES-GCM',length:256},false,['decrypt']);
 const t=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un(j.iv)},key,un(j.d))));
 t.v=j.v;S.trip=t;ls.s('trip',t);ls.s('code',code);return true}

/* ---------- מסמכים, רק בטלפון ---------- */
const idb=new Promise(r=>{try{const q=indexedDB.open('th2-docs',1);q.onupgradeneeded=()=>q.result.createObjectStore('d');q.onsuccess=()=>r(q.result);q.onerror=()=>r(null)}catch{r(null)}});
const tx=async(m,f)=>{const d=await idb;if(!d)throw Error('idb');return new Promise((r,j)=>{const t=d.transaction('d',m),q=f(t.objectStore('d'));t.oncomplete=()=>r(q?.result);t.onerror=t.onabort=()=>j(t.error)})};
const setImgs=(k,bufs)=>{(imgs[k]||[]).forEach(u=>URL.revokeObjectURL(u));imgs[k]=bufs.map(b=>URL.createObjectURL(new Blob([b],{type:'image/jpeg'})))};
const loadImgs=async()=>{try{for(const[k]of S.trip.docs){const b=await tx('readonly',s=>s.get(k));if(b)setImgs(k,b)}draw()}catch{}};
const shrink=async f=>{const u=URL.createObjectURL(f),i=new Image;i.src=u;await i.decode();const k=Math.min(1,2400/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);const b=await new Promise((r,j)=>c.toBlob(b=>b?r(b):j(Error('blob')),'image/jpeg',.88));return b.arrayBuffer()};
const keep=()=>navigator.storage?.persist?.().catch(()=>{});

/* ---------- קול ותרגום ---------- */
let voices=[];const lv=()=>{try{voices=speechSynthesis.getVoices()}catch{}};lv();try{speechSynthesis.onvoiceschanged=lv}catch{}
const TAG={he:'he-IL',en:'en-US',th:'th-TH'};
const voice=(t,l)=>{try{const u=new SpeechSynthesisUtterance(t);u.lang=TAG[l];const v=voices.find(v=>v.lang.replace('_','-').startsWith(l==='he'?'he':l));if(v)u.voice=v;u.rate=l==='th'?.88:1;speechSynthesis.cancel();speechSynthesis.speak(u)}catch{}};
const quiet=()=>{try{speechSynthesis.cancel()}catch{}try{rec?.abort()}catch{}rec=null};
const male=t=>t.replace(/ดิฉัน|ฉัน/g,'ผม').replace(/ค่ะ/g,'ครับ').replace(/คะ(?=$|[\s?!.,])/g,'ครับ');
const all=Object.values(PHRASES).flatMap(p=>p.p).concat(REPLIES,DIRS);
const sayable=Object.values(PHRASES).flatMap(p=>p.p);
const norm=t=>t.trim().replace(/[?!.,״"]/g,'').replace(/\s+/g,' ').toLowerCase();
const I3={he:0,en:1,th:2};
const parts=t=>{const out=[];let c='';for(const w of t.split(/(?<=[\s.?!])/)){const s=[...w];while(new Blob([c+s.join('')]).size>440){if(c){out.push(c);c=''}else{out.push(s.splice(0,120).join(''))}}c+=s.join('')}if(c.trim())out.push(c);return out};
async function translate(text,a,b){
 text=text.trim();if(a===b)return text;
 const hit=all.find(p=>norm(p[I3[a]])===norm(text));if(hit)return hit[I3[b]];
 const key=a+b+text;if(S.tr[key])return S.tr[key];
 if(!navigator.onLine)throw Error('net');
 let out='';
 for(const p of parts(text)){
  const ac=new AbortController,t=setTimeout(()=>ac.abort(),12000);
  let j;try{j=await(await fetch('https://api.mymemory.translated.net/get?langpair='+a+'|'+b+'&q='+encodeURIComponent(p),{signal:ac.signal,credentials:'omit'})).json()}finally{clearTimeout(t)}
  const mt=(j.matches||[]).find(m=>/^Machine Translation/i.test(m.reference||'')||m['created-by']==='MT');
  if(j.quotaFinished||/MYMEMORY WARNING/.test(j.responseData?.translatedText||'')||+j.responseStatus===429)throw Error('quota');
  if(+j.responseStatus!==200)throw Error('net');
  const x=new DOMParser().parseFromString(mt?.translation||j.responseData.translatedText,'text/html').body.textContent;if(!x)throw Error('net');out+=(out?' ':'')+x}
 if(b==='th')out=male(out);
 const e=Object.entries(S.tr).slice(-150);e.push([key,out]);S.tr=Object.fromEntries(e);ls.s('tr',S.tr);return out}
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const noSR=l=>{S.nosr[l]=1;ls.s('nosr',S.nosr)};
const canSR=l=>SR&&!S.nosr[l];
const mute={};
function hear(l,on,done,fail){quiet();let my,w,t='',err='';
 const dead=()=>{if(rec!==my)return;rec=null;try{my.abort()}catch{}if(t)done(t);else{/* אולי חלון האישור עדיין פתוח: לא זוכרים את זה, ורק אחרי פעמיים עוברים להקלדה עד הפתיחה הבאה */if((mute[l]=(mute[l]||0)+1)>1)S.nosr={...S.nosr,[l]:1};fail('silent')}},alive=()=>{clearTimeout(w);w=setTimeout(()=>{try{my.stop()}catch{}w=setTimeout(dead,2500)},15000)};
 try{my=rec=new SR;my.lang=TAG[l];my.interimResults=true;my.maxAlternatives=1;my.onstart=my.onaudiostart=alive;my.onresult=e=>{if(rec!==my)return;alive();t=[...e.results].map(r=>r[0].transcript).join('');on(t)};my.onerror=e=>{err=e.error};my.onend=()=>{clearTimeout(w);if(rec!==my)return;rec=null;if(t)done(t);else{if(/not-allowed|language|audio-capture/.test(err))noSR(l);fail(err)}};my.start();w=setTimeout(dead,12000)}catch(e){rec=null;noSR(l);fail('start')}}

/* ---------- עזרי טיול ---------- */
const T_=()=>S.trip,mine=t=>Object.entries(S.items).filter(([,x])=>x.type===t).sort((a,b)=>(a[1].from||'9').localeCompare(b[1].from||'9'));
const evs=()=>[...T_().flights,T_().bus].sort((a,b)=>new Date(a.at)-new Date(b.at));
const until=at=>{const m=Math.max(0,Math.round((new Date(at)-now())/6e4));const f=(n,u)=>S.lang==='he'?(u==='days'&&n===2?'עוד יומיים':`עוד ${n} ${raw(u)}`):`${raw('inn')} ${n} ${raw(u)}`;if(m<90)return f(m,'mins');if(m<720)return S.lang==='he'?`עוד ${Math.floor(m/60)}:${String(m%60).padStart(2,'0')} ${raw('hours')}`:`${raw('inn')} ${Math.floor(m/60)}:${String(m%60).padStart(2,'0')} ${raw('hours')}`;const h=Math.floor(m/60);return h<48?f(h,'hours'):f(Math.round(h/24),'days')};
const guide=()=>{const g=T_().guides.find(g=>new Date(g.to)>now());return g&&(!g.from||new Date(g.from)<=now())?g:null};
const steps=()=>{const T=T_(),o=[];let head=[];const lab=x=>`${+x.slice(8,10)}.${+x.slice(5,7)}`;
 T.guides.forEach(g=>{let l=null;g.s.forEach(s=>{if(s[2]){l={at:+new Date(s[2]),d:lab(s[2]),h:s[0],t:L(s[1]),sub:head,p:T.pts[s[3]]};head=[];o.push(l)}else(l?l.sub:head).push(L(s[1]))})});
 T.legs.slice(2).forEach(l=>o.push({at:+new Date(l.from+'T14:00+07:00'),d:lab(l.from),h:'',t:L(l.t),sub:l.x?[L(l.x)]:[],p:T.pts[l.pt],leg:l,plan:l.s!=='ok'}));
 mine('hotels').forEach(([id,x])=>{if(x.from)o.push({at:+new Date(x.from+'T15:00+07:00'),d:lab(x.from),h:'',t:E(x.name),name:x.name,sub:x.addr?[E(x.addr)]:[],own:id,q:x.addr||x.name,p:x.ll?{ll:x.ll,q:x.addr||x.name,z:15.8,i:'bed',card:'my:'+id,n:[x.name,x.name,x.name]}:null})});
 return o.sort((a,b)=>a.at-b.at)};
const curStep=a=>{let c=0;a.forEach((s,k)=>{if(s.at<=now())c=k});return c};
/* צעדי היום עם סימון מה קורה עכשיו */
const stepsHtml=(g,on)=>{const t=g.s.map(s=>s[2]?+new Date(s[2]):0);let c=-1;t.forEach((x,k)=>{if(x&&x<=now())c=k});let nx=t.findIndex((x,k)=>k>c&&x);if(nx<0)nx=t.length;return `<ol class="steps">${g.s.map((s,k)=>`<li class="${!on||c<0?'':k<c?'past':k<nx?'cur':''}"><b>${s[0]}</b><span>${L(s[1])}</span></li>`).join('')}</ol>`};
let mapOn=false,mapM=null;
const openMap=async at=>{if(mapOn)return;mapOn=true;toast(raw('mapload'));try{if(!T_().pts)await unlock(ls.g('code',''));mapM||=await import('./map.js');$('toast').classList.remove('on');wake(true);mapM.open({T:T_,E,U,raw,now,until,steps,curStep,map,toast,keep,lang:S.lang,t:a=>a[ix()],ic:k=>ic(k==='back'?(S.lang==='he'?'right':'left'):k==='fwd'?(S.lang==='he'?'left':'right'):k),card:k=>k==='air'?A.air():k.startsWith('my:')?A.myaddr(k.slice(3)):A.addr(k),hotels:()=>A.cat('hotels'),keepLL:(id,ll)=>{S.items={...S.items,[id]:{...S.items[id],ll}};ls.s('items',S.items)},closed:()=>{mapOn=false;wake(false);draw()}},at)}catch(e){$('mapv')?.remove();document.body.style.overflow='';wake(false);mapOn=false;mapM=null;toast(raw('noNetMap'));console.error(e)}};
const mapCard=()=>`<button class="mapc" data-a="map"><span>${U('mapt')}<small>${U('maps')}</small></span><i>${ic('globe')}</i></button>`;
const openG=()=>T_().tasks.filter(g=>!g.until||new Date(g.until)>now());
const tasks=()=>openG().flatMap(g=>g.l).concat(mine('todo').map(([id,x])=>[id,[x.name,x.name,x.name]]));
const nt=n=>n===1?L(['לילה אחד','1 night','1 คืน']):n+' '+U('nights');
const hot=id=>T_().hotels.find(h=>h.id===id)||(id===T_().bus.id?T_().bus:null);
const pbtn=k=>imgs[k]?B('img',k,U('proof'),'l','docs'):'';
const live=f=>now()>=+new Date(f.at)&&now()<+new Date(f.end);
const arc=(f,p)=>{const u=1-p,x=u*u*8+2*u*p*70+p*p*132,y=u*u*40+2*u*p*-14+p*p*40,dx=2*u*62+2*p*62,dy=2*u*-54+2*p*54,sh=f.id==='lom';return `<svg class="arc" viewBox="0 0 140 48" aria-hidden="true"><path class="a0" d="M8 40Q70-14 132 40"/><path class="a1" pathLength="100" stroke-dasharray="${(p*100).toFixed(1)} 200" d="M8 40Q70-14 132 40"/><circle cx="8" cy="40" r="3.500"/><circle cx="132" cy="40" r="3.500"/><g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${sh?0:(Math.atan2(dy,dx)*180/Math.PI).toFixed(1)}) translate(-12 -12)"><path class="${sh?'sh':'pl'}" d="${sh?IC.ship:PL}"/></g></svg>`};
const PL='M22 12c0-.9-.9-1.600-2-1.600h-5L9.700 2.500H7.500l2.500 7.900H5.400L3.700 8H2l1.100 4L2 16h1.700l1.700-2.400H10l-2.500 7.900h2.200l5.300-7.900h5c1.100 0 2-.7 2-1.600z';
const fly=(f,p=.09)=>`<div class="fly ${f.as?'w':''}"><span><b>${f.as?L(f.as):f.a}</b><small dir="auto">${L(f.ac)}</small></span>${arc(f,p)}<span><b>${f.bs?L(f.bs):f.b}</b><small dir="auto">${L(f.bc)}</small></span></div><div class="rw ltr" style="font-weight:800;font-size:21px"><span dir="ltr">${f.ta}</span><span dir="ltr">${f.tb}${f.plus?' <small style="font-weight:500">+1</small>':''}</span></div>`;
const stay=h=>`<article class="it"><div class="hd"><div><h3 class="ltr">${E(h.n)}</h3><p class="m">${L(h.city)}, ${h.from?dm(h.from)+' – '+dm(h.to):L(h.d)+' '+h.ta}</p></div>${tag('ok')}</div><p>${L(h.i)}</p><p class="m" dir="auto">${E(S.lang==='th'?h.th:h.en)}</p><div class="act">${B('addr',h.id,U('driver'),'','car')}<a class="btn l" ${ext} href="${map(h.q||h.en)}">${ic('pin')}${U('map')}</a><a class="btn l" href="tel:${h.tel.replace(/ /g,'')}">${ic('phone')}${U('call')}</a>${pbtn(h.doc)}</div></article>`;
const own=([id,x])=>`<article class="it"><div class="hd"><div><h3 dir="auto">${E(x.name)}</h3><p class="m">${dm(x.from)}${x.to?' – '+dm(x.to):''}</p></div>${tag(x.paid?'res':'plan')}</div>${x.note?`<p dir="auto" style="white-space:pre-line">${E(x.note)}</p>`:''}${x.addr?`<p class="m" dir="auto">${E(S.lang==='th'&&x.addrTh||x.addr)}</p>`:''}<div class="act">${x.addr||x.addrTh?B('myaddr',id,U('driver'),'','car')+`<a class="btn l" ${ext} href="${map(x.addr||x.addrTh)}">${ic('pin')}${U('map')}</a>`:''}${x.tel?`<a class="btn l" href="tel:${E(x.tel.replace(/[^+\d]/g,''))}">${ic('phone')}${U('call')}</a>`:''}${B('edit',id,U('edit'),'l')}</div></article>`;
const pic=id=>(T_().legs.find(l=>l.hotel===id||l.by===id&&id!=='lom')||{}).img||(id==='lom'?'krabi':'samui');
const addb=t=>B('new',t,U('add'),'l w','plus');

/* ---------- מסכים ---------- */
const TABS=[['today','home'],['trip','route'],['talk','chat'],['show','show'],['docs','docs']];
const V={
today(){
 const ev=evs(),cur=ev.find(live),n=cur||ev.find(e=>new Date(e.at)>now()),g=guide(),left=tasks().filter(t=>!S.checks[t[0]]).length,d=new Date(now()+7*36e5).toISOString().slice(0,10);
 const leg=now()>=+new Date(T_().flights.find(f=>f.b==='BKK').end)&&T_().legs.filter(l=>l.from<=d).pop(),img=cur&&cur.id!=='lom'?'flight':leg&&d<=T_().home?leg.img:'hero';
 const p=cur?Math.min(.94,Math.max(.09,(now()-new Date(cur.at))/(new Date(cur.end)-new Date(cur.at)))):.09;
 const todo=openG().flatMap(g=>g.l).filter(c=>!S.checks[c[0]]);
 const hr=new Date(now()+7*36e5).getUTCHours(),on=x=>x.from&&x.from<=d&&(x.to?d<x.to||d===x.to&&hr<13:d===x.from),far=n&&!cur&&leg&&d<T_().home&&new Date(n.at)-now()>1728e5;
 const hs=far?[...T_().hotels.map(h=>['addr',h.id,h]),...mine('hotels').map(([id,x])=>['myaddr',id,x])].filter(h=>on(h[2])).sort((a,b)=>a[2].from.localeCompare(b[2].from)).pop():null,h=hs&&hs[2];
 const nx=far?`<p class="nx">${U('next')}: ${L(n.d)}, <bdi>${n.a}</bdi> – <bdi>${n.b}</bdi>, ${E(until(n.at))}</p>`:'';
 const st=!far?'':h?`<div class="up"><div class="rw"><span style="font-weight:700">${L(['ישנים כאן','Staying here','ที่พัก'])}</span>${h.to?`<span class="pill">${U('until')} ${dm(h.to)}</span>`:''}</div><h2 dir="auto" class="hn">${E(h.n||h.name)}</h2><p dir="auto">${E(S.lang==='th'&&(h.th||h.addrTh)||h.en||h.addr)}</p><div class="act">${h.en||h.addr||h.addrTh?B(hs[0],hs[1],U('driver'),'','car'):''}${h.tel?`<a class="btn" href="tel:${E(h.tel.replace(/[^+\d]/g,''))}">${ic('phone')}${U('call')}</a>`:''}</div>${nx}</div>`
  :`<div class="up"><h2 style="font-size:26px">${L(['אין מלון להלילה','No hotel for tonight','ยังไม่มีที่พักคืนนี้'])}</h2><div class="act">${B('new','hotels',U('addhotel'),'p','plus').replace('data-a',`data-from="${d}" data-a`)}</div>${nx}</div>`;
 const say=`<button class="say" data-a="tab" data-k="talk"><span>${U('talkh')}<small>${U('talkgo')}</small></span>${ic('chat')}</button>`;
 const pl=`<h2>${U('where')}</h2><div class="sits">${SITS.map(x=>`<button data-a="${x[0]==='gate'?'sub':'sit'}" data-k="${x[0]}"><i>${ic(x[1])}</i>${L(x[2])}</button>`).join('')}</div>`;
 const tk=!n?'':left?`<div class="rw hh"><h2>${U('left')}</h2><b class="cnt">${left}</b></div><div class="list">${todo.slice(0,3).map(c=>ck(c[0],c[1],c[2])).join('')}<button data-a="cat" data-k="todo"><span><b>${U('todo')}</b></span>${go()}</button></div>`:`<div class="done">${ic('check')}<b>${U('alldone')}</b></div>`;
 return `<header class="hero"><div class="ph" style="background-image:url(img/${img}.jpg)"></div>${bar()}<h1>${cur?U('onway'):leg&&d<T_().home?L(leg.t):U('app')}</h1><p>${E(T_().range)}</p></header>
 <section class="tick">${st?st:n?`<div class="up"><div class="rw"><span style="font-weight:700">${cur?U('onway'):U('next')}: ${L(n.d)}</span><span class="pill">${cur?U('lands')+' ':''}${E(until(cur?n.end:n.at))}</span></div>${fly(n,p)}<p class="ref ltr">${n.n} · ${n.ref}</p></div>`:`<div class="up"><h2>${U('over')}</h2></div>`}
 <div class="dn">${g?`<div class="rw"><h2>${U('nowdo')}: ${L(g.t)}</h2><b class="clk" dir="ltr">${new Date(now()).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'})}</b></div>${stepsHtml(g,1)}<div class="act">${g.go==='gate'?B('sub','gate',U('officer'),'l','shield')+B('addr','ks',U('driver'),'l','car'):g.go?B('addr',g.go,U('driver'),'l','car'):''}${B('guides','',U('allsteps'),'l')}</div>`:`<div class="act">${B('cat','route',U('route'),'l','route')}${B('guides','',U('allsteps'),'l')}</div>`}</div></section>
 <section class="sec">${mapCard()}${now()<+new Date(ev[0].at)?tk+pl+say:pl+say+tk}
 <div class="two"><button class="tile" data-a="money">${ic('coin')}<span>${U('money')}<small class="ltr" style="text-align:start">฿100 = ₪${E(S.rate)}</small></span></button>
 <button class="tile" data-a="tips">${ic('bulb')}<span>${U('tips')}</span></button></div></section>`},
trip(){const t=T_(),day=new Date(now()+7*36e5).toISOString().slice(0,10);
 const C=[['route','route','route'],['flights','flights','plane'],['hotels','hotels','bed'],['moves','moves','ship'],['places','places','pin'],['todo','todo','check']];
 const b={
 route:()=>`${mapCard()}<div class="route">${t.legs.map(l=>{const h=l.hotel&&hot(l.hotel),m=mine('hotels').filter(([,x])=>x.from&&x.from>=l.from&&x.from<l.to),s=l.s==='ok'||m.some(([,x])=>x.paid)?'ok':l.s;return `<div class="stop ${s}${l.to<=day?' past':l.from<=day?' here':''}"><div class="it"><div class="photo" style="background-image:url(img/${l.img}.jpg)"><span>${L(l.t)}<small>${dm(l.from)} – ${dm(l.to)} · <bdi>${nt(Math.round((new Date(l.to)-new Date(l.from))/864e5))}</bdi></small></span></div><div class="bd"><div>${l.from<=day&&l.to>day?`<span class="tag here">${U('here')}</span> `:''}${tag(s==='ok'&&l.s!=='ok'?'res':s)}</div>${l.by?`<button class="mini" data-a="cat" data-k="moves">${ic('ship')}<span>${L(t.bus.title)}<small>${L(t.bus.d)}, ${t.bus.ta}</small></span></button>`:''}${h?`<button class="mini" data-a="stay" data-k="${h.id}">${ic('bed')}<span>${E(h.n)}<small>${L(h.city)}</small></span></button>`:''}${m.map(([id,x])=>`<button class="mini" data-a="edit" data-k="${id}">${ic('bed')}<span dir="auto">${E(x.name)}<small>${dm(x.from)}</small></span></button>`).join('')}${l.x?`<p class="m">${L(l.x)}</p>`:''}${!h?`<div class="act">${B('new','hotels',U('addhotel'),s==='need'?'p':'l','plus').replace('data-a',`data-from="${l.from}" data-to="${l.to}" data-a`)}</div>`:''}</div></div></div>`}).join('')}</div>`,
 flights:()=>t.flights.map(f=>`<article class="it"><div class="hd"><div><h3>${L(f.d)}</h3><p class="m ltr" style="text-align:start">${f.n} · ${f.ref}</p></div>${tag('ok')}</div>${fly(f)}<p>${L(f.i)}</p>${imgs[f.doc]?`<div class="act">${pbtn(f.doc)}</div>`:''}</article>`).join('')+`<p class="m">${L(t.bagnote)}</p>`+mine('flights').map(own).join('')+addb('flights'),
 hotels:()=>t.hotels.map(stay).join('')+mine('hotels').map(own).join('')+addb('hotels'),
 moves:()=>stay(t.bus)+mine('moves').map(own).join('')+addb('moves')+`<h2>${U('missing')}</h2><div class="list">${t.needs.map(n=>`<div><span>${L(n[1])}</span><b class="ltr" style="flex:none">${n[0]}</b></div>`).join('')}</div>`,
 places:()=>t.places.map(p=>`<div class="list"><div class="photo" style="border-radius:0;background-image:url(img/${p.k}.jpg)"><span>${L(p.t)}</span></div>${p.p.map(x=>`<a ${ext} href="${map(x[0]+', '+p.t[1])}"><span><b>${L(x[1])}</b></span>${ic('pin')}</a>`).join('')}</div>`).join('')+mine('places').map(own).join('')+addb('places')+`<p class="m">${U('ideas')}</p>`,
 todo:()=>t.tasks.map(g=>`<h2>${L(g.g)}</h2><div class="list">${g.l.map(c=>ck(c[0],c[1],c[2])).join('')}</div>`).join('')+(mine('todo').length?`<div class="list">${mine('todo').map(([id,x])=>ck(id,[x.name,x.name,x.name],'',1)).join('')}</div>`:'')+addb('todo')};
 return `<div class="pg">${bar()}<h1>${U('trip')}</h1><div class="chips">${C.map(c=>`<button data-a="cat" data-k="${c[0]}" aria-pressed="${S.cat===c[0]}">${ic(c[2])}${U(c[1])}</button>`).join('')}</div>${b[S.cat]()}</div>`},
talk(){
 const q=norm(S.q),ph=q?sayable.filter(p=>[0,1,2].some(i=>norm(p[i]).includes(q))):PHRASES[S.ph].p;
 return `<div class="pg">${bar()}<h1>${U('talkh')}</h1><section class="talkbox"><textarea id="txt" dir="auto" enterkeyhint="send" maxlength="500" aria-label="${U('talkh')}" placeholder="${U('talkp')}">${E(S.txt)}</textarea><div class="act">${canSR(S.lang)?`<button class="btn l" id="micb" data-a="micme" style="min-width:64px" aria-label="${U('speak')}">${ic('mic')}</button>`:''}<button class="btn p" id="go" style="flex:1" data-a="talk">${S.lang==='th'?'แปล':U('talkgo')}</button></div><p id="terr" class="m" role="status" hidden></p></section>
 <div class="act">${B('listen','',U('listen'),'l','chat')}${B('photo','',U('photo'),'l','cam')}</div>
 ${S.recent.length&&!q?`<h2>${U('recent')}</h2><div class="list">${S.recent.slice(0,3).map((r,i)=>`<button data-a="again" data-k="${i}"><span><b dir="auto">${E(r[0])}</b><small dir="auto">${E(r[1])}</small></span>${ic('play')}</button>`).join('')}</div>`:''}
 <h2>${U('ready')}</h2><div class="chips">${Object.entries(PHRASES).map(([k,p])=>`<button data-a="ph" data-k="${k}" aria-pressed="${!q&&S.ph===k}">${ic(p.i)}${L(p.t)}</button>`).join('')}</div>
 <input id="q" type="search" value="${E(S.q)}" placeholder="${U('search')}" aria-label="${U('search')}"><div class="list" id="phl">${phl(ph)}</div><p class="m">${U('privacy')}</p></div>`},
show(){const t=T_(),own=Object.entries(S.items).filter(([,x])=>x.addr||x.addrTh),th=k=>`<i class="th" style="background-image:url(img/${k}.jpg)"></i>`;return `<div class="pg">${bar()}<h1>${U('showh')}</h1><p class="m">${U('showp')}</p>
 <button class="say sea" data-a="sub" data-k="gate"><span>${U('officer')}<small>${U('officersub')}</small></span>${ic('shield')}</button>
 <h2>${U('taxi2')}</h2><div class="list pics">${[...t.hotels,t.bus].map(h=>`<button data-a="addr" data-k="${h.id}">${th(pic(h.id))}<span><b class="ltr">${E(h.n)}</b><small>${L(h.city)}</small></span>${ic('car')}</button>`).join('')}${own.map(([id,x])=>`<button data-a="myaddr" data-k="${id}">${th('samui')}<span><b dir="auto">${E(x.name)}</b>${x.from?`<small>${dm(x.from)}</small>`:''}</span>${ic('car')}</button>`).join('')}<button data-a="air">${th('flight')}<span><b>${L(['שדה התעופה סוברנבומי','Suvarnabhumi Airport','สนามบินสุวรรณภูมิ'])}</b><small>${L(['בנגקוק','Bangkok','กรุงเทพฯ'])}</small></span>${ic('plane')}</button></div>
 <h2>${U('resv')}</h2><div class="list">${resvs()}</div>
 <h2>${U('medcard')}</h2><div class="act">${B('med','',U('medcard'),'p','heart')}${B('medf','',U('fill'),'l')}</div><p class="m">${U('medp')}</p></div>`},
docs(){const any=Object.keys(imgs).length;return `<div class="pg">${bar()}<h1>${U('docs')}</h1><p class="m">${U('docsp')}</p>${any?'':B('pack','',U('pack'),'p w','docs')+`<p class="m" style="margin-top:-6px">${U('packp')}</p>`}
 <div class="two">${T_().docs.map(([k,n])=>imgs[k]?`<button class="it dc" data-a="img" data-k="${k}"><img src="${imgs[k][0]}" alt=""><b>${L(n)}</b></button>`:`<button class="dc no" data-a="pick" data-k="${k}">${ic('plus')}<b>${L(n)}</b><small>${U('addimg')}</small></button>`).join('')}</div>
 ${B('check','',U('check'),'l w','check')}${any?B('pack','',U('pack'),'l w','docs'):''}</div>`}};
const resvs=()=>[...T_().hotels,T_().bus].map(h=>`<button data-a="resv" data-k="${h.id}"><span><b class="ltr">${E(h.n)}</b><small>${h.from?dm(h.from)+' – '+dm(h.to):L(h.d)}</small></span>${ic('docs')}</button>`).join('')+mine('hotels').map(([id,x])=>`<button data-a="myresv" data-k="${id}"><span><b dir="auto">${E(x.name)}</b><small>${dm(x.from)}${x.to?' – '+dm(x.to):''}</small></span>${ic('docs')}</button>`).join('');
/* איפה אתה עכשיו: כל מה שצריך במקום אחד */
const SITS=[['taxi','car',['מונית','Taxi','แท็กซี่']],['hotel','bed',['מלון','Hotel','โรงแรม']],['food','bowl',['מסעדה','Eating','ร้านอาหาร']],['shop','bag',['קניות','Shopping','ซื้อของ']],['gate','shield',['ביקורת גבולות','Border','ตม.']],['move','ship',['מעבורת','Ferry','เรือ']],['bike','bike',['קטנוע','Scooter','มอเตอร์ไซค์']],['med','heart',['רופא','Doctor','หมอ']]];
const drivers=()=>[...T_().hotels,T_().bus].map(h=>`<button data-a="addr" data-k="${h.id}"><span><b class="ltr">${E(h.n)}</b><small>${L(h.city)}</small></span>${ic('car')}</button>`).join('')+Object.entries(S.items).filter(([,x])=>x.addr||x.addrTh).map(([id,x])=>`<button data-a="myaddr" data-k="${id}"><span><b dir="auto">${E(x.name)}</b></span>${ic('car')}</button>`).join('')+`<button data-a="air"><span><b>${L(['שדה התעופה סוברנבומי','Suvarnabhumi Airport','สนามบินสุวรรณภูมิ'])}</b></span>${ic('plane')}</button>`;
const TOP={taxi:()=>`<h2>${U('goto')}</h2><div class="list">${drivers()}</div>`,hotel:()=>`<h2>${U('resv')}</h2><div class="list">${resvs()}</div>`,move:()=>`<div class="list">${`<button data-a="resv" data-k="lom"><span><b class="ltr">${E(T_().bus.n)}</b><small>${L(T_().bus.d)}, ${T_().bus.ta}</small></span>${ic('docs')}</button>`}</div>`,food:()=>B('photo','',U('photo'),'l w','cam'),shop:()=>B('money','',U('money'),'l w','coin'),bike:()=>pbtn('idp'),med:()=>`<div class="act">${B('med','',U('medcard'),'p','heart')}<a class="btn" href="tel:1669">${ic('phone')}<span class="ltr">1669</span></a></div>`};
const ck=(id,t,url,ed)=>`<label class="ck ${S.checks[id]?'d':''}"><input type="checkbox" data-c="${id}" ${S.checks[id]?'checked':''}><span dir="auto">${L(t)}</span>${url?`<a ${ext} href="${url}">${U('link')}</a>`:''}${ed?`<button class="btn l" data-a="edit" data-k="${id}">${U('edit')}</button>`:''}</label>`;
const phl=a=>a.map(p=>`<button data-a="say" data-k="${all.indexOf(p)}"><span><b>${L(p)}</b>${S.lang==='th'?'':`<small lang="th">${E(p[2])}</small>`}</span>${ic('play')}</button>`).join('');
const enter=()=>{const v=$('v');v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter');clearTimeout(enter.t);enter.t=setTimeout(()=>v.classList.remove('enter'),700)};
function draw(){
 const r=document.documentElement;r.lang=S.lang;r.dir=S.lang==='he'?'rtl':'ltr';document.title=raw('app');
 if(!S.trip){$('n').hidden=true;$('v').style.padding=0;$('v').innerHTML=`<div class="lock"><div>${bar()}<h1 style="font-size:46px;margin-top:22px">${U('lockh')}</h1></div><form id="lockf"><p style="font-size:17px">${U('lockp')}</p>${navigator.standalone===false&&/iPhone/.test(navigator.userAgent)?`<p style="font-weight:700">${U('inst')}</p>`:''}<input id="code" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" aria-label="${U('code')}" placeholder="${U('code')}"><button class="btn p w" style="min-height:58px;font-size:20px" id="lockb">${U('open')}</button><p id="lerr" role="alert"></p></form></div>`;return}
 $('n').hidden=false;$('v').style.padding='';$('v').innerHTML=V[S.tab]();
 $('n').innerHTML=TABS.map(t=>`<button data-a="tab" data-k="${t[0]}" class="${t[0]==='talk'?'mid':''}" ${S.tab===t[0]?'aria-current="page"':''}>${ic(t[1])}${U(t[0])}</button>`).join('');
 $('v').querySelectorAll('.chips').forEach(c=>{const b=c.querySelector('[aria-pressed=true]');if(b){const r=b.getBoundingClientRect(),q=c.getBoundingClientRect();c.scrollLeft+=r.left+r.width/2-q.left-q.width/2}})}
let from=null;
const wake=async on=>{try{if(on){wake.l||=await navigator.wakeLock?.request('screen')}else{await wake.l?.release();wake.l=null}}catch{wake.l=null}};
const over=(html,cls='',re=null)=>{wake(cls==='big'||cls==='thai');lastOver=re;const o=$('over');o.dataset.in=o.hidden?'1':'';o.className=cls;o.innerHTML=`<div class="full">${html}</div>`;o.hidden=false;o.scrollTop=0;document.body.style.overflow='hidden'};
const shut=()=>{quiet();wake(mapOn);lastOver=null;conv=null;$('over').hidden=true;$('over').innerHTML='';document.body.style.overflow=mapOn?'hidden':'';if(!mapOn)draw()};

/* כרטיס גדול להצגה */
const sz=t=>t.length>150?'xs':t.length>70?'s':'';
let said=['','th'];
function card(big,rest,o={}){said=[big,o.l||'th'];over(`${obar(0)}<div class="cen"><p class="xl ${sz(big)}" dir="auto">${E(big.replace(/(\d)–(\d)/g,'$1\u2060–\u2060$2'))}</p>${rest.filter(Boolean).map(r=>`<p class="md" dir="auto">${E(r)}</p>`).join('')}</div>${o.mute?'':`<button class="btn p" style="min-height:62px;font-size:20px" data-a="voice">${ic('play')}${U('play')}</button>`}${o.more||''}${o.doc&&imgs[o.doc]?imgs[o.doc].map(u=>`<div data-a="zoom"><img class="doc" src="${u}" alt=""></div>`).join(''):''}`,'big',o.re||(()=>card(big,rest,o)))}
const put=f=>{f.up=from;from=f;f()};
const ride=(h,q)=>{const P=PHRASES.taxi.p,x=[P[0],P[1],P[5]];return `<div class="act4">${x.map(p=>B('say',all.indexOf(p),L(p),'l')).join('')}${h?.tel?`<a class="btn l" href="tel:${E(h.tel.replace(/[^+\d]/g,''))}">${ic('phone')}${U('call')}</a>`:''}${q?`<a class="btn l" ${ext} href="${map(q)}">${ic('pin')}${U('map')}</a>`:''}</div>`};

/* ---------- שיחה ---------- */
let conv=null;
const ASK={he:'he',en:'en',th:'he'};
function thai(){const c=conv;
 const P={ans:()=>`<div class="ans">${REPLIES.map((r,i)=>`<button data-a="rep" data-k="${i}">${r[2]}</button>`).join('')}</div>`,
 num:()=>`<div class="num" id="num">${c.num||'0'}</div><div class="ans u">${UNITS.map((u,i)=>`<button data-a="unit" data-k="${i}" aria-pressed="${c.unit===i}">${u[2]}</button>`).join('')}</div><div class="ans n ltr">${'123456789'.split('').map(n=>`<button data-a="dig" data-k="${n}">${n}</button>`).join('')}<button data-a="dig" data-k="x" aria-label="ลบ">⌫</button><button data-a="dig" data-k="0">0</button><button class="go" data-a="numok" style="font-size:20px">ตกลง</button></div>`,
 dir:()=>`<div class="ans">${DIRS.map((r,i)=>`<button data-a="dirr" data-k="${i}">${ic(r[3])}${r[2]}</button>`).join('')}</div>`,
 key:()=>`<textarea id="tht" lang="th" dir="ltr" ${c.native?'':'inputmode="none"'} placeholder="${c.native?'พิมพ์ หรือแตะไมค์บนแป้นพิมพ์':'พิมพ์คำตอบที่นี่'}">${E(c.typed)}</textarea>${c.native?'':kb()}<div class="ans"><button data-a="native">${c.native?'แป้นพิมพ์ในแอป':'แป้นพิมพ์โทรศัพท์'}</button><button class="go" data-a="thok">ส่งคำตอบ</button></div>`};
 lastOver=null;const o=$('over'),y=o.scrollTop,same=!o.hidden&&o.className==='thai';
 const h=`<div class="bar"><button class="btn" style="background:#ffffff24" data-a="close">${S.lang==='he'?ic('right'):ic('left')}${U('back')}</button><button class="btn" style="background:#ffffff24" data-a="voice">${ic('play')}ฟังเสียง</button></div>
 ${c.th?`<div class="q" lang="th"><p class="xl ${sz(c.th)}">${E(c.th)}</p></div><p class="hint" lang="th">นักท่องเที่ยวคนนี้พูดภาษาไทยไม่ได้<br>กรุณาอ่าน แล้วตอบด้านล่าง</p>`:`<div class="q" lang="th"><p class="xl s">สวัสดีครับ ผมพูดภาษาไทยไม่ได้<br>กรุณากดปุ่มด้านล่าง แล้วพูดหรือพิมพ์ได้เลยครับ</p></div>`}
 <button class="mic" id="micth" lang="th" data-a="micth">${canSR('th')?ic('mic')+'<span id="mict">แตะเพื่อพูด</span>':ic('keys')+'<span>แตะเพื่อพิมพ์คำตอบ</span>'}</button><p id="therr" class="hint" role="status" hidden></p>
 <div class="tabs" lang="th">${[['ans','คำตอบ'],['num','ราคา/เวลา'],['dir','บอกทาง'],['key','พิมพ์']].map(t=>`<button data-a="ctab" data-k="${t[0]}" aria-pressed="${c.tab===t[0]}">${t[1]}</button>`).join('')}</div><div lang="th" style="display:grid;gap:9px">${P[c.tab]()}</div>`;
 if(same){o.firstChild.innerHTML=h;o.scrollTop=y}else over(h,'thai');o.dataset.tab=c.tab;const t=$('tht');if(t)t.setSelectionRange(t.value.length,t.value.length)}
const KB=[['ๅ/-ภถุึคตจขช','+๑๒๓๔ู฿๕๖๗๘๙'],['ๆไำพะัีรนยบลฃ','๐"ฎฑธํ๊ณฯญฐ,ฅ'],['ฟหกดเ้่าสวง','ฤฆฏโฌ็๋ษศซ.'],['ผปแอิืทมใฝ','()ฉฮฺ์?ฒฬฦ']];
const kb=()=>`<div class="kb">${KB.map(r=>`<div>${[...r[conv.shift?1:0]].map(k=>`<button data-a="tk" data-k="${E(k)}">${/[\u0e31\u0e34-\u0e3a\u0e47-\u0e4e]/.test(k)?'◌'+k:E(k)}</button>`).join('')}</div>`).join('')}<div><button class="w" data-a="tk" data-k="shift" style="${conv.shift?'background:#d81e5b;color:#fff':''}">⇧</button><button class="w" style="flex:4" data-a="tk" data-k=" ">เว้นวรรค</button><button class="w" data-a="tk" data-k="del">⌫</button></div></div>`;
const startConv=(src,th)=>{const num=/เท่าไ|กี่|เมื่อไ/.test(th);conv={src,th,tab:num?'num':'ans',unit:/กี่โมง|เมื่อไ/.test(th)?5:/กี่ครั้ง/.test(th)?4:/นาน/.test(th)?1:0,num:'',typed:'',native:false,shift:false};said=[th||'สวัสดีครับ ผมพูดภาษาไทยไม่ได้ กรุณากดปุ่มด้านล่าง แล้วพูดหรือพิมพ์ได้เลยครับ','th'];thai();voice(...said)};
/* התשובה, בשפה של נתנאל */
function answer(txt,th,extra='',fail=0){const l=ASK[S.lang];quiet();const c=conv;said=[txt,l];over(`<div class="bar">${`<button class="btn l" data-a="backth">${S.lang==='he'?ic('right'):ic('left')}${U('again')}</button>`}${langs()}</div><div class="cen"><p class="m" style="font-size:18px">${U(fail?'notr':'reply')}</p><p class="xl ${fail?'xs':sz(txt)}" dir="auto">${E(txt)}</p>${extra?`<p class="md">${E(extra)}</p>`:''}<p class="md" style="color:var(--acc)" lang="th" dir="ltr">${E(th)}</p></div><button class="btn l" style="min-height:56px" data-a="voice">${ic('play')}${U('play')}</button><button class="btn p" style="min-height:64px;font-size:20px" data-a="more">${U('more')}</button><button class="btn l" style="min-height:52px" data-a="close">${U('end')}</button>`,'',()=>answer(txt,th,extra,fail));conv=c;if(!fail)voice(txt,l)}
async function heard(th){const c=conv,ok=()=>conv===c&&!$('over').hidden&&$('over').className==='thai',e=$('therr');e.hidden=false;e.textContent='กำลังแปล…';try{const he=await translate(th,'th',ASK[S.lang]);if(ok())answer(he,th)}catch(x){if(!ok())return;answer(raw(x.message==='quota'?'quota':'noNet'),th,'',1);$('over').querySelector('.cen').insertAdjacentHTML('beforeend',gt(th,'th','iw'))}}
const near=t=>{const w=norm(t).split(' ').filter(x=>x.length>2),k=sayable.map(p=>[w.filter(x=>norm(p[I3[ASK[S.lang]]]).includes(x)).length,p]).filter(x=>x[0]).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);return k.length?`<div class="list" style="margin-top:12px;color:var(--ink)">${phl(k)}</div>`:''};
const gt=(t,a,b)=>`<a class="btn l" ${ext} href="https://translate.google.com/?sl=${a}&tl=${b}&op=translate&text=${encodeURIComponent(t)}">${U('gt')}</a>`;

/* ---------- טופס ---------- */
function form(type,id,pre={}){const x={type,...S.items[id],...pre},ty=[['hotels','hotels'],['flights','flights'],['moves','moves'],['places','places'],['todo','todo']];
 const F=(k,t='text',v=x[k])=>`<label class="f">${U('f_'+k)}<input id="f-${k}" type="${t}" maxlength="300" dir="auto" value="${E(v)}"></label>`;
 over(`${obar()}<h1>${id?U('edit'):U('add')}</h1><label class="f">${U('f_type')}<select id="f-type">${ty.map(o=>`<option value="${o[0]}" ${x.type===o[0]?'selected':''}>${U(o[1])}</option>`).join('')}</select></label>${F('name')}<div class="two">${F('from','date')}${F('to','date')}</div>${F('addr')}<label class="f">${L(['הכתובת בתאית','Address in Thai','ที่อยู่ภาษาไทย'])}<input id="f-addrTh" lang="th" maxlength="400" value="${E(x.addrTh)}"></label>${B('toth','',U('toThai'),'l')}${F('tel','tel')}<label class="f">${U('f_note')}<textarea id="f-note" maxlength="1000" dir="auto">${E(x.note)}</textarea></label><label class="ck"><input type="checkbox" id="f-paid" ${x.paid?'checked':''}><b>${U('f_paid')}</b></label><p id="f-err" role="alert" style="color:var(--pk);font-weight:700"></p>${B('save',id||'',U('save'),'p w')}${id?B('del',id,U('del'),'l w'):''}`,'',()=>form(type,id,Object.fromEntries(['type','name','from','to','addr','addrTh','tel','note'].map(k=>[k,$('f-'+k)?.value]).concat([['paid',$('f-paid')?.checked]]))))}
const MF=['name','all','med','cond','blood','ins','kin'];

/* ---------- פעולות ---------- */
let docKey='';
const twice=(b,k,f)=>{if(!b.dataset.s){b.dataset.s=1;b.textContent=raw('sure');return}f()};
const A={
 lang(k){S.lang=k;ls.s('lang',k);const r=lastOver;draw();if(!$('over').hidden&&r)r()},
 tab(k){from=null;if(!$('over').hidden)shut();S.tab=k;S.q='';draw();enter();scrollTo(0,0)},cat(k){from=null;if(!$('over').hidden)shut();S.tab='trip';S.cat=k;draw();enter();scrollTo(0,0)},
 stay(k){over(obar()+stay(hot(k)),'',()=>A.stay(k))},
 ph(k){S.ph=k;S.q='';const y=scrollY;draw();scrollTo(0,y)},
 say(k){const p=all[k];startConv(p[I3[ASK[S.lang]]],p[2])},
 async talk(){const my=A.talk.n=(A.talk.n||0)+1,still=()=>my===A.talk.n&&S.tab==='talk'&&$('over').hidden&&!mapOn;const t=S.txt.trim();if(!t){$('txt').focus();return}try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch{}const b=$('go'),o=b.innerHTML;b.disabled=true;b.textContent=raw('translating');const from=/[\u0590-\u05ff]/.test(t)?'he':/[\u0e00-\u0e7f]/.test(t)?'th':'en';
  try{if(from==='th'){const he=await translate(t,'th',S.lang==='en'?'en':'he');if(!still())return;conv={src:'',th:'',tab:'ans',unit:0,num:'',typed:'',native:false,shift:false};S.txt='';answer(he,t);return}const th=(await translate(t,from,'th')).replace(/[?.!\s]+$/,'').replace(/(ครับ)?$/,'ครับ');S.recent=[[t,th],...S.recent.filter(r=>r[0]!==t)].slice(0,12);ls.s('recent',S.recent);if(!still())return;S.txt='';startConv(t,th)}
  catch(e){const m=$('terr');if(m){m.hidden=false;m.innerHTML=U(e.message==='quota'?'quota':'noNet')+'<br>'+gt(t,'iw','th')+near(t)}}
  if($('go')){$('go').disabled=false;$('go').innerHTML=o}},
 again(k){startConv(...S.recent[k])},listen(){startConv('','')},
 micme(){const b=$('micb');if(rec){rec.stop();return}b.classList.add('p');b.classList.remove('l');toast(raw('listening'));hear(S.lang,t=>{S.txt=t;if($('txt'))$('txt').value=t},t=>{S.txt=t;b.classList.remove('p');b.classList.add('l');A.talk()},()=>{b.classList.remove('p');b.classList.add('l');toast(raw('nomic'));if(S.nosr[S.lang])draw()})},
 micth(){if(!canSR('th')){conv.tab='key';conv.native=false;thai();$('tht').scrollIntoView({block:'center'});return}if(rec){rec.stop();return}quiet();$('micth').classList.add('on');$('mict').textContent='กำลังฟัง…';hear('th',t=>{if($('mict'))$('mict').textContent=t},t=>heard(t),()=>{if(!conv)return;if(S.nosr.th)conv.tab='key';thai();const e=$('therr');e.hidden=false;e.textContent=S.nosr.th?'ไมค์ใช้ไม่ได้ กรุณาพิมพ์คำตอบ':'ไม่ได้ยิน กรุณาลองอีกครั้ง'})},
 ctab(k){conv.typed=$('tht')?.value??conv.typed;conv.tab=k;thai()},
 rep(k){const r=REPLIES[k];answer(r[I3[ASK[S.lang]]],r[2])},dirr(k){const r=DIRS[k];answer(r[I3[ASK[S.lang]]],r[2])},
 unit(k){conv.unit=+k;thai()},dig(k){conv.num=k==='x'?conv.num.slice(0,-1):(conv.num+k).replace(/^0+(?=\d)/,'').slice(0,7);$('num').textContent=conv.num||'0'},
 numok(){if(!conv.num)return;const u=UNITS[conv.unit],v=conv.num;if(conv.unit===5){const h=v.length>2?v.slice(0,-2):v,m=v.length>2?v.slice(-2):'00';if(+h<24&&+m<60){answer(h+':'+m,h+':'+m+' น.');return}}const n=(+v).toLocaleString('en-US');answer(n+' '+u[I3[ASK[S.lang]]],n+' '+u[2],conv.unit===0?'≈ ₪'+ils(conv.num):'')},
 tk(k){const t=$('tht');if(k==='shift'){conv.typed=t.value;conv.shift=!conv.shift;thai();return}const s=t.selectionStart??t.value.length,e=t.selectionEnd??s;if(k==='del')t.setRangeText('',s===e?Math.max(0,s-1):s,e,'end');else t.setRangeText(k,s,e,'end');conv.typed=t.value;if(conv.shift){conv.shift=false;thai()}},
 native(){conv.typed=$('tht').value;conv.native=!conv.native;thai();if(conv.native)$('tht').focus()},
 thok(){const t=$('tht').value.trim();if(t)heard(t)},
 backth(){quiet();said=[conv.th||'','th'];$('over').className='';thai()},more(){from=null;shut();S.tab='talk';S.txt='';draw();scrollTo(0,0);$('txt').focus()},
 photo(){over(`${obar()}<div class="cen">${`<div>${ic('cam').replace('<svg','<svg style="width:72px;height:72px;color:var(--pink)"')}</div>`}<h1>${U('photo')}</h1><p class="md">${U('photop')}</p></div><a class="btn p" style="min-height:62px;font-size:19px" ${ext} href="https://translate.google.com/?sl=th&tl=iw&op=images">${U('gt')}</a>`,'',A.photo)},
 voice(){voice(...said)},close(){const f=from;const show=f=>{quiet();conv=null;f();$('over').scrollTop=f.y||0};if(f&&lastOver!==f)return show(f);if(f?.up){from=f.up;return show(from)}from=null;shut()},
 map(){openMap()},
 sit(k){const x=SITS.find(x=>x[0]===k),f=()=>over(`${obar()}<h1 class="st">${ic(x[1])}${L(x[2])}</h1>${TOP[k]()}<h2>${U('sayit')}</h2><div class="list">${phl(PHRASES[k].p)}</div>${B('more','',U('own'),'p w','chat')}`,'',f);from=f;f()},
 addr(k){const h=hot(k),f=()=>card('ช่วยไปส่งผมตามที่อยู่นี้ด้วยครับ\n'+(h.thn||h.n)+'\n'+h.th,[h.en,h.tel],{more:ride(h,h.q||h.en),re:f});put(f)},
 myaddr(k){const x=S.items[k],f=()=>card('ช่วยไปส่งผมตามที่อยู่นี้ด้วยครับ\n'+x.name+'\n'+(x.addrTh||x.addr),[x.addrTh?x.addr:'',x.tel],{more:ride(x,x.addr||x.addrTh),re:f});put(f)},
 air(){const f=()=>card('ไปสนามบินสุวรรณภูมิครับ\nผู้โดยสารขาออก ชั้น 4',['Suvarnabhumi Airport (BKK), Departures, 4th floor'],{more:ride(null,'Suvarnabhumi Airport Departures'),re:f});put(f)},
 myresv(k){const x=S.items[k];card('ผมมีการจองครับ',[`I have a reservation.\n${x.name}${x.from?'\n'+x.from.split('-').reverse().join('.'):''}${x.to?' – '+x.to.split('-').reverse().join('.'):''}`,T_().name,x.note])},
 resv(k){const h=hot(k),t=T_();card(k==='lom'?'ผมมีตั๋วรถบัสและเรือ จ่ายเงินแล้วครับ':'ผมจองห้องไว้แล้วครับ',[k==='lom'?`I have a paid ticket.\n${h.n} ${h.ref}`:`I have a reservation.\n${h.n}, ${h.from.split('-').reverse().join('.')} – ${h.to.split('-').reverse().join('.')}`,t.name,imgs[h.doc]?'':raw('addimg')+': '+raw('docs')],{doc:h.doc})},
 sub(){from=gate;gate()},qa(k){const q=T_().qa[k],c=q.cash&&S.cash;card(q.e.replace('$CASH',c?`I have ${S.cash} in cash.\n`:''),[q.t.replace('$CASH',c?`ผมมีเงินสด ${S.cash} ครับ\n`:'')],{l:'en',doc:q.d})},
 img(k){const d=T_().docs.find(d=>d[0]===k);over(`${obar()}<h2>${L(d[1])}</h2>${imgs[k].map(u=>`<div data-a="zoom"><img class="doc" src="${u}" alt=""></div>`).join('')}<div class="act">${B('pick',k,U('replace'),'l')}${B('rm',k,U('del'),'l')}</div>`,'big',()=>A.img(k))},
 zoom(k,b){b.classList.toggle('zoom')},
 guides(){over(`${obar()}<h1>${U('allsteps')}</h1>${T_().guides.map(g=>`<article class="it"><h2>${L(g.t)}</h2><p class="m">${U('until')} <span class="ltr">${new Date(g.to).toLocaleDateString('he-IL',{day:'numeric',month:'numeric',timeZone:/\+(\d\d)/.exec(g.to)[1]==='07'?'Asia/Bangkok':/\+(\d\d)/.exec(g.to)[1]==='04'?'Asia/Dubai':'Asia/Jerusalem'})}</span></p><ol class="steps">${g.s.map(s=>`<li><b>${s[0]}</b><span>${L(s[1])}</span></li>`).join('')}</ol></article>`).join('')}`,'',A.guides)},
 tips(){over(`${obar()}<h1>${U('tips')}</h1><div class="list">${TIPS.map(t=>`<div><span>${L(t)}</span></div>`).join('')}</div>`,'',A.tips)},
 money(){over(`${obar()}<h1>${U('money')}</h1><label class="f">${U('baht')}<input id="baht" inputmode="decimal" style="font-size:34px;font-weight:800;text-align:center" value="${E(S.baht)}"></label><p class="xl" style="text-align:center" id="ils">₪${ils(S.baht)}</p><div class="two">${[50,100,200,500,1000,5000].map(n=>B('bq',n,`<span class="ltr">฿${n.toLocaleString('en-US')} = ₪${ils(n)}</span>`,'l')).join('')}</div><label class="f">${U('rate1')}<input id="rate" inputmode="decimal" value="${E(S.rate)}"></label><p class="m">${U('rate')}</p>`,'',A.money)},
 bq(k){S.baht=k;$('baht').value=k;$('ils').textContent='₪'+ils(k)},
 sos(){from=null;A.sos2()},sos2(){over(`${obar()}<h1>${U('sos')}</h1><div class="two">${SOS.slice(0,2).map(s=>`<a class="big1" href="tel:${s[0]}">${ic('phone')}<b class="ltr">${s[0]}</b><span>${L(s[1])}</span></a>`).join('')}</div><div class="list">${phl(PHRASES.help.p.slice(0,3))}</div><div class="list">${SOS.slice(2).map(s=>`<a href="tel:${s[0]}"><span><b>${L(s[1])}</b></span><b class="ltr tel">${s[2]||s[0]}</b></a>`).join('')}</div>${B('loc','',L(['איפה אני עכשיו?','Where am I now?','ตอนนี้ฉันอยู่ที่ไหน']),'l w','pin')}<div id="loc"></div>${B('med','',U('medcard'),'l w','heart')}<div class="list">${phl(PHRASES.help.p.slice(3).concat(PHRASES.med.p.slice(0,3)))}</div>`,'',A.sos2);if(!from){from=A.sos2}},
 loc(){const o=$('loc'),bad=()=>o.textContent=L(['לא מצאתי את המיקום. לנסות שוב ליד חלון או בחוץ. אם לא עוזר, לאשר מיקום בהגדרות.','Could not find your location. Try again near a window or outside. If that fails, allow location in Settings.','ไม่พบตำแหน่ง']);o.textContent='…';navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{const c=p.coords.latitude.toFixed(5)+','+p.coords.longitude.toFixed(5);o.innerHTML=`<div class="it"><p class="xl s ltr" style="text-align:center">${c}</p><a class="btn" ${ext} href="${map(c)}">${U('map')}</a></div>`},bad,{enableHighAccuracy:true,timeout:15000}):bad()},
 med(){const m=S.med,H=['name','all','med','cond','blood','ins','kin'];over(`${obar()}<h1>Medical card</h1><h2>บัตรข้อมูลทางการแพทย์</h2>${H.map(k=>`<div><p class="m">${UI['m_'+k][1]} · ${UI['m_'+k][2]}</p><p class="md" style="font-weight:700" dir="auto">${E(m[k]||(k==='name'&&T_()?.name)||UI.empty[1]+' · '+UI.empty[2])}</p></div>`).join('')}${S.trip?B('medf','',U('fill'),'l w'):''}`,'big',A.med)},
 medf(){over(`${obar()}<h1>${U('medcard')}</h1><p class="m">${U('medp')} ${L(['כדאי לכתוב באנגלית.','English is best.','ควรเขียนเป็นภาษาอังกฤษ'])}</p>${MF.map(k=>`<label class="f">${U('m_'+k)}<input id="m-${k}" dir="auto" maxlength="300" value="${E(S.med[k])}"></label>`).join('')}${B('meds','',U('save'),'p w')}`,'',()=>{const v=MF.map(k=>[k,$('m-'+k)?.value]);A.medf();v.forEach(([k,x])=>{if(x!=null)$('m-'+k).value=x})})},
 meds(){S.med=Object.fromEntries(MF.map(k=>[k,$('m-'+k).value.trim()]));ls.s('med',S.med);A.med()},
 new(k,b){form(k,'',{from:b.dataset.from,to:b.dataset.to})},edit(k){form('',k)},
 async toth(){const a=$('f-addr').value.trim();if(!a)return;toast(raw('translating'));try{$('f-addrTh').value=await translate(a,/[\u0590-\u05ff]/.test(a)?'he':'en','th')}catch{toast(raw('noNet'))}},
 save(k){from=null;const v=i=>$('f-'+i).value.trim();if(!v('name')){$('f-err').textContent=raw('needname');$('f-name').focus();return}const id=k||'i'+Date.now().toString(36);S.items={...S.items,[id]:{...Object.fromEntries(['type','name','from','to','addr','addrTh','tel','note'].map(i=>[i,v(i)])),paid:$('f-paid').checked}};ls.s('items',S.items);keep();S.tab='trip';S.cat=S.items[id].type;shut();scrollTo(0,0)},
 del(k,b){twice(b,k,()=>{const i={...S.items};delete i[k];S.items=i;ls.s('items',i);shut()})},
 pick(k){docKey=k;$('file').click()},pack(){$('packf').click()},
 rm(k,b){twice(b,k,async()=>{try{await tx('readwrite',s=>s.delete(k))}catch{}delete imgs[k];from=null;shut()})},
 check(){check()}};
const ils=n=>{const x=parseFloat(String(n).replace(/,/g,''))*(parseFloat(S.rate)||0)/100;return isFinite(x)?x.toLocaleString('en-US',{maximumFractionDigits:x<100?1:0}):'0'};
function gate(){if($('over').hidden)from=gate;over(`${obar()}<h1>${U('qh')}</h1><p class="m">${U('qp')}</p><div class="list">${T_().qa.map((q,i)=>`<button data-a="qa" data-k="${i}"><span><b>${L(q.q)}</b>${S.lang==='he'?`<small class="ltr" style="text-align:right;color:var(--mut)">${E(q.q[1])}</small>`:''}</span>${go()}</button>`).join('')}</div><label class="f">${U('cash')}<input id="cash" class="ltr" value="${E(S.cash)}" placeholder="20,000 THB"></label><p class="m">${U('cashp')}</p>`,'',gate)}
async function check(){const R=[];
 const line=(k,s,b='')=>`<div><span>${U(k)}</span>${b||`<b style="flex:none;color:${s===null?'var(--mut)':s?'var(--acc)':'var(--pk)'}">${s===null?U('wait'):s?U('ok'):U('no')}</b>`}</div>`;
 let off=false,st=false;try{off=!!(await caches.match('app.js'))&&!!navigator.serviceWorker?.controller}catch{}try{st=await navigator.storage.persist()}catch{}lv();
 const has=l=>voices.some(v=>v.lang.toLowerCase().startsWith(l)),tb=l=>`<button class="btn l" data-t="${l}">${U('test')}</button>`;
 over(`${obar()}<h1>${U('check')}</h1><div class="list">${line('c_off',off)}${line('c_home',navigator.standalone===true||matchMedia('(display-mode:standalone)').matches)}${line('c_store',st)}${line('c_th',has('th'))}${line('c_he',has('he')||has('iw'))}<div id="ctr"><span>${U('c_tr')}</span>${tb('tr')}</div><div id="cth"><span>${U('c_sth')}</span>${SR?tb('th'):`<b style="color:var(--pk)">${U('no')}</b>`}</div><div id="che"><span>${U('c_she')}</span>${SR?tb('he'):`<b style="color:var(--pk)">${U('no')}</b>`}</div></div><p class="m">${L(['אם זיהוי הדיבור לא עובד, מקלידים או מכתיבים עם המיקרופון שבמקלדת. כל השאר עובד רגיל.','If speech recognition does not work, type or use the keyboard mic. Everything else works as usual.','ถ้าระบบรู้จำเสียงใช้ไม่ได้ ให้พิมพ์หรือใช้ไมค์บนแป้นพิมพ์'])}</p>`,'',check);
 $('over').querySelectorAll('[data-t]').forEach(b=>b.onclick=async()=>{const l=b.dataset.t,done=(o,t='')=>{b.textContent=o?raw('ok'):raw('no');toast(t||raw(o?'ok':'no'))};b.textContent=raw(l==='tr'?'wait':'listening');
  if(l==='tr'){try{done(1,await translate('איפה אפשר לקנות מטען לטלפון?','he','th'))}catch{done(0)}}else{delete S.nosr[l];ls.s('nosr',S.nosr);hear(l,()=>{},t=>done(1,t),e=>done(0,e))}})}

/* ---------- אירועים ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&A[b.dataset.a]){if(from&&lastOver===from)from.y=$('over').scrollTop;if(b.closest('label')&&b.tagName==='BUTTON')e.preventDefault();A[b.dataset.a](b.dataset.k,b)}});
document.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||e.shiftKey)return;if(e.target.id==='txt'){e.preventDefault();A.talk()}else if(e.target.id==='tht'){e.preventDefault();A.thok()}});
document.addEventListener('mousedown',e=>{if(e.target.closest('.kb'))e.preventDefault()});
document.addEventListener('submit',async e=>{e.preventDefault();const c=$('code').value;if(!c.trim())return;$('lockb').textContent=raw('opening');try{await unlock(c);keep();draw();loadImgs();scrollTo(0,0)}catch(x){$('lockb').textContent=raw('open');$('lerr').textContent=raw(x instanceof TypeError?'noNet':'badcode')}});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='txt')S.txt=t.value;else if(t.id==='tht'&&conv)conv.typed=t.value;else if(t.id==='baht'){S.baht=t.value;$('ils').textContent='₪'+ils(S.baht)}else if(t.id==='rate'){S.rate=t.value;ls.s('rate',S.rate);$('ils').textContent='₪'+ils(S.baht)}else if(t.id==='cash'){S.cash=t.value.trim();ls.s('cash',S.cash)}else if(t.id==='q'){S.q=t.value;const q=norm(S.q);$('phl').innerHTML=phl(q?sayable.filter(p=>[0,1,2].some(i=>norm(p[i]).includes(q))):PHRASES[S.ph].p)}});
document.addEventListener('change',async e=>{const t=e.target;
 if(t.dataset.c){S.checks={...S.checks,[t.dataset.c]:t.checked};ls.s('checks',S.checks);t.closest('.ck').classList.toggle('d',t.checked);if(S.tab==='today'&&$('over').hidden){clearTimeout(ck.t);ck.t=setTimeout(()=>{if(S.tab==='today'&&$('over').hidden){const y=scrollY;draw();scrollTo(0,y)}},900)}}
 else if(t.id==='file'&&t.files.length){const f=[...t.files],k=docKey;t.value='';try{const b=[];for(const x of f)b.push(await shrink(x));await tx('readwrite',s=>s.put(b,k));setImgs(k,b);keep();if($('over').hidden)draw();else A.img(k)}catch{toast(raw('bad'))}}
 else if(t.id==='packf'&&t.files[0]){const f=t.files[0];t.value='';try{const j=JSON.parse(await f.text());if(j.type!=='thai-docs')throw 0;for(const[k,a]of Object.entries(j.docs)){const b=a.map(s=>un(s).buffer);await tx('readwrite',s=>s.put(b,k));setImgs(k,b)}keep();draw();toast(raw('packok'))}catch{toast(raw('bad'))}}});
document.addEventListener('touchstart',()=>{},{passive:true});
addEventListener('scroll',()=>document.body.classList.toggle('sc',scrollY>24),{passive:true});
const stash=()=>{const f=$('f-name')&&!$('over').hidden,o=$('over');ls.s('ui',{t:Date.now(),txt:S.tab==='talk'?S.txt:'',conv:conv&&!o.hidden?conv:null,form:f?{type:$('f-type').value,id:o.querySelector('[data-a=save]')?.dataset.k||'',pre:{...Object.fromEntries(['type','name','from','to','addr','addrTh','tel','note'].map(k=>[k,$('f-'+k).value])),paid:$('f-paid').checked}}:null})};
const unstash=()=>{const u=ls.g('ui',null);ls.r('ui');if(!u||Date.now()-u.t>18e5||!(u.txt||u.conv||u.form))return;if(u.form){S.tab='trip';S.cat=u.form.type;draw();form(u.form.type,u.form.id,u.form.pre);return}S.tab='talk';S.txt=u.txt||'';draw();if(u.conv){conv=u.conv;said=[conv.th||'','th'];thai()}};
addEventListener('pagehide',()=>{if(S.trip)stash()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.trip)stash();if(!document.hidden&&mapOn){wake.l=null;wake(true)}if(!document.hidden&&!$('over').hidden&&/big|thai/.test($('over').className)){wake.l=null;wake(true)}if(!document.hidden&&S.trip&&S.tab==='today'&&$('over').hidden)draw()});
try{draw()}catch(e){console.error(e)}if(S.trip){loadImgs();try{unstash()}catch{}const c=ls.g('code','');if(c){const v=S.trip.v;unlock(c).then(()=>{if(S.trip.v!==v&&$('over').hidden&&!S.txt)draw()}).catch(()=>{})}}
setInterval(()=>{if(S.trip&&S.tab==='today'&&$('over').hidden&&!mapOn&&!document.hidden){const y=scrollY;draw();scrollTo(0,y)}},60000);
if('serviceWorker'in navigator&&location.protocol!=='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
}
