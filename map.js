/* מפה חיה בתלת-ממד. נטענת רק כשפותחים אותה. MapLibre + OpenFreeMap + Mapterhorn, בלי מפתחות ובלי תשלום */
import * as M from './lib/maplibre-gl.mjs';
const $=i=>document.getElementById(i);
const OFM='https://tiles.openfreemap.org/',DEM='https://tiles.mapterhorn.com/{z}/{x}/{y}.webp';
let map,C,box,i=0,cur=0,L=[],me=null,meM=null,watch=null,planeM=null,marks=[],routeTo=null,busy=false,clock=null,follow=false,dark=false;

/* ---------- עיצוב המפה ---------- */
const style=(th,on)=>{const c=dark?{bg:'#0f2c36',sand:'#23454b',wood:'#143d3a',grass:'#18443f',town:'#13343f',water:'#041d27',road:'#2c5361',big:'#3f7382',edge:'#0b232c',b:'#1f4a58',txt:'#d8ecef',halo:'#0a222b',wt:'#5ea9b8',air:'#1c404b'}:{bg:'#f3eee2',sand:'#f7e2ae',wood:'#bfdcb4',grass:'#d5e8c5',town:'#ece5d6',water:'#5cc0cc',road:'#ffffff',big:'#ffe3a6',edge:'#d9cfba',b:'#fffaf0',txt:'#0b2730',halo:'#fffdf8',wt:'#0a5566',air:'#e3dccb'};
 const n=th?['coalesce',['get','name'],['get','name:en']]:['coalesce',['get','name:en'],['get','name:latin'],['get','name']];
 const w=(a,b,d)=>['interpolate',['exponential',1.5],['zoom'],a[0],a[1],b[0],b[1],d[0],d[1]];
 const road=(id,cls,col,wd,min)=>[{id:id+'e',type:'line',source:'o','source-layer':'transportation',minzoom:min,filter:['in',['get','class'],['literal',cls]],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':c.edge,'line-width':wd,'line-gap-width':1}},{id,type:'line',source:'o','source-layer':'transportation',minzoom:min,filter:['in',['get','class'],['literal',cls]],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':col,'line-width':wd}}];
 const txt=(o,p={})=>({layout:{'text-font':['Noto Sans Regular'],'text-field':n,'text-size':13,'text-max-width':8,...o},paint:{'text-color':c.txt,'text-halo-color':c.halo,'text-halo-width':1.6,...p}});
 return{version:8,projection:{type:'globe'},glyphs:OFM+'fonts/{fontstack}/{range}.pbf',
 sources:{o:{type:'vector',url:OFM+'planet',attribution:'<a href="https://openfreemap.org">OpenFreeMap</a> © <a href="https://openmaptiles.org">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'},...(on?{dem:{type:'raster-dem',tiles:[DEM],encoding:'terrarium',tileSize:512,maxzoom:12,attribution:'© <a href="https://mapterhorn.com/attribution">Mapterhorn</a>'},hs:{type:'raster-dem',tiles:[DEM],encoding:'terrarium',tileSize:512,maxzoom:12}}:{}),
  trip:{type:'geojson',data:{type:'FeatureCollection',features:lines()}},way:{type:'geojson',data:{type:'FeatureCollection',features:[]}}},
 ...(on?{terrain:{source:'dem',exaggeration:1.35}}:{}),
 sky:{'sky-color':dark?'#04161d':'#4aa8d8','horizon-color':dark?'#12404e':'#e9f6f8','fog-color':dark?'#0d2f3a':'#e9f6f8','sky-horizon-blend':.6,'horizon-fog-blend':.6,'fog-ground-blend':.75,'atmosphere-blend':['interpolate',['linear'],['zoom'],0,1,9,.6,12,0]},
 light:{anchor:'viewport',color:dark?'#9fdbe6':'#fff3da',intensity:dark?.28:.42,position:[1.3,210,35]},
 layers:[{id:'bg',type:'background',paint:{'background-color':c.bg}},
 {id:'lc',type:'fill',source:'o','source-layer':'landcover',paint:{'fill-color':['match',['get','class'],'wood',c.wood,'sand',c.sand,'grass',c.grass,'farmland',c.grass,'wetland',c.grass,c.bg],'fill-opacity':.85}},
 {id:'lu',type:'fill',source:'o','source-layer':'landuse',filter:['in',['get','class'],['literal',['residential','commercial','retail','suburb','neighbourhood']]],paint:{'fill-color':c.town}},
 {id:'pk',type:'fill',source:'o','source-layer':'park',paint:{'fill-color':c.wood,'fill-opacity':.5}},
 ...(on?[{id:'hill',type:'hillshade',source:'hs',paint:{'hillshade-shadow-color':dark?'#021016':'#3c5a4a','hillshade-highlight-color':dark?'#3a6d7a':'#fffbe9','hillshade-exaggeration':.42}}]:[]),
 {id:'wa',type:'fill',source:'o','source-layer':'water',filter:['!=',['get','brunnel'],'tunnel'],paint:{'fill-color':c.water}},
 {id:'ww',type:'line',source:'o','source-layer':'waterway',minzoom:11,paint:{'line-color':c.water,'line-width':w([11,.6],[14,2.5],[18,9])}},
 {id:'ae',type:'fill',source:'o','source-layer':'aeroway',filter:['==',['geometry-type'],'Polygon'],paint:{'fill-color':c.air}},
 {id:'rw',type:'line',source:'o','source-layer':'aeroway',minzoom:10,filter:['==',['get','class'],'runway'],paint:{'line-color':c.big,'line-width':w([10,1],[14,14],[17,60])}},
 ...road('r4',['path','track','pedestrian'],c.road,w([14,.4],[16,1.5],[19,6]),14.5),...road('r3',['minor','service','raceway','busway'],c.road,w([12,.4],[15,3],[19,20]),12.5),...road('r2',['secondary','tertiary'],c.road,w([9,.5],[14,3.500],[19,28]),9),...road('r1',['motorway','trunk','primary'],c.big,w([5,.6],[13,4],[19,34]),5),
 {id:'fe',type:'line',source:'o','source-layer':'transportation',filter:['==',['get','class'],'ferry'],paint:{'line-color':c.wt,'line-width':1.2,'line-dasharray':[3,3],'line-opacity':.6}},
 {id:'bo',type:'line',source:'o','source-layer':'boundary',filter:['<=',['get','admin_level'],2],paint:{'line-color':c.wt,'line-width':1,'line-dasharray':[4,2],'line-opacity':.5}},
 {id:'tc',type:'line',source:'trip',maxzoom:12.5,layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':dark?'#041d27':'#fff','line-width':7,'line-opacity':.75}},
 {id:'t1',type:'line',source:'trip',maxzoom:12.5,filter:['==',['get','k'],1],layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#d81e5b','line-width':3.6}},
 {id:'t0',type:'line',source:'trip',maxzoom:12.5,filter:['==',['get','k'],0],layout:{'line-join':'round'},paint:{'line-color':dark?'#7fdbe6':'#0a5566','line-width':3,'line-dasharray':[1.4,1.6]}},
 {id:'wc',type:'line',source:'way',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#fff','line-width':w([10,7],[15,12],[19,22])}},
 {id:'wy',type:'line',source:'way',layout:{'line-cap':'round','line-join':'round'},paint:{'line-color':'#1a6cf0','line-width':w([10,4.500],[15,8],[19,16])}},
 {id:'3d',type:'fill-extrusion',source:'o','source-layer':'building',minzoom:13.5,filter:['!=',['get','hide_3d'],true],paint:{'fill-extrusion-color':c.b,'fill-extrusion-height':['interpolate',['linear'],['zoom'],13.5,0,15,['coalesce',['get','render_height'],6]],'fill-extrusion-base':['interpolate',['linear'],['zoom'],13.5,0,15,['coalesce',['get','render_min_height'],0]],'fill-extrusion-opacity':.94,'fill-extrusion-vertical-gradient':true}},
 {id:'lr',type:'symbol',source:'o','source-layer':'transportation_name',minzoom:14,...txt({'symbol-placement':'line','text-size':12})},
 {id:'lw',type:'symbol',source:'o','source-layer':'water_name',filter:['==',['geometry-type'],'Point'],...txt({'text-size':14,'text-letter-spacing':.08},{'text-color':c.wt,'text-halo-color':c.water,'text-halo-width':1})},
 {id:'lp',type:'symbol',source:'o','source-layer':'poi',minzoom:15,filter:['<=',['get','rank'],14],...txt({'text-size':12,'text-anchor':'top'},{'text-color':c.wt})},
 {id:'l3',type:'symbol',source:'o','source-layer':'place',minzoom:9,filter:['in',['get','class'],['literal',['village','suburb','quarter','neighbourhood','island','hamlet']]],...txt({'text-size':['interpolate',['linear'],['zoom'],9,12,15,16]})},
 {id:'l2',type:'symbol',source:'o','source-layer':'place',filter:['in',['get','class'],['literal',['city','town','state']]],...txt({'text-size':['interpolate',['linear'],['zoom'],4,12,12,19]})},
 {id:'l1',type:'symbol',source:'o','source-layer':'place',maxzoom:7,filter:['==',['get','class'],'country'],...txt({'text-size':14,'text-letter-spacing':.06})}]}};

/* ---------- קווי המסלול ---------- */
const R=Math.PI/180;
const great=(a,b,n=72)=>{const v=p=>{const x=p[0]*R,y=p[1]*R;return[Math.cos(y)*Math.cos(x),Math.cos(y)*Math.sin(x),Math.sin(y)]},A=v(a),B=v(b),d=Math.acos(Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2]));if(d<1e-6)return[a,b];return Array.from({length:n+1},(_,k)=>{const t=k/n,s=Math.sin(d),p=Math.sin((1-t)*d)/s,q=Math.sin(t*d)/s,x=p*A[0]+q*B[0],y=p*A[1]+q*B[1],z=p*A[2]+q*B[2];return[Math.atan2(y,x)/R,Math.atan2(z,Math.hypot(x,y))/R]})};
const line=(k,c)=>({type:'Feature',properties:{k},geometry:{type:'LineString',coordinates:c}});
const lines=()=>{const T=C.T(),P=T.pts,f=[...T.flights,T.bus].map(e=>line(1,great(P[e.pa].ll,P[e.pb].ll)));const g=T.legs.slice(2);for(let k=1;k<g.length;k++)f.push(line(0,great(P[g[k-1].pt].ll,P[g[k].pt].ll,24)));return f};
const km=(a,b)=>{const x=(b[0]-a[0])*R*Math.cos((a[1]+b[1])/2*R),y=(b[1]-a[1])*R;return Math.hypot(x,y)*6371};

/* ---------- סימונים ---------- */
const pin=(ll,cls,icon,name,fn)=>{const b=document.createElement('button');b.className='pin '+cls;b.innerHTML=`<i>${C.ic(icon)}</i>${name?`<span dir="auto">${C.E(name)}</span>`:''}`;b.onclick=e=>{e.stopPropagation();fn?.()};const m=new M.Marker({element:b,anchor:'center'}).setLngLat(ll).addTo(map);marks.push(m);return m};
function pins(){marks.forEach(m=>m.remove());marks=[];const T=C.T(),seen={};
 L.forEach((s,k)=>{const p=s.p;if(!p||seen[p.ll])return;seen[p.ll]=1;pin(p.ll,p.i==='bed'?'h':p.i==='pin'?'g':'',p.i||'pin',C.t(p.n),()=>pick(L.findIndex((x,j)=>x.p===p&&j>=cur)>=0?L.findIndex((x,j)=>x.p===p&&j>=cur):k))});
 T.places.forEach(g=>g.p.forEach(x=>{if(x[2])pin(x[2],'s','pin',C.t(x[1]),()=>window.open(C.map(x[0]+', '+g.t[1]),'_blank','noopener'))}));fly2()}
const flying=()=>{const T=C.T();return[...T.flights,T.bus].find(e=>C.now()>=+new Date(e.at)&&C.now()<+new Date(e.end))};
function fly2(){planeM?.remove();planeM=null;const T=C.T(),e=flying();if(!e)return;const p=(C.now()-new Date(e.at))/(new Date(e.end)-new Date(e.at)),c=great(T.pts[e.pa].ll,T.pts[e.pb].ll,200),k=Math.min(199,Math.floor(p*200)),b=document.createElement('div');b.className='fly2';b.innerHTML=C.ic(e.id==='lom'?'ship':'plane');planeM=new M.Marker({element:b}).setLngLat(c[k]).addTo(map);return c[k]}

/* ---------- הכרטיס למטה ---------- */
const hm=()=>new Date(C.now()).toLocaleTimeString('he-IL',{hour:'2-digit',minute:'2-digit'});
const dest=()=>{const s=L[i];if(i===cur&&L[i+1]&&L[i+1].p&&L[i+1].p!==s.p&&!L[i+1].plan)return L[i+1].p;return s?.p};
function sheet(){const s=L[i],n=L[i+1],air=i===cur&&!!flying(),d=air?null:dest(),hot=s.leg||(i===cur&&n?.plan),st=i<cur?C.U('was'):i===cur&&s.at<=C.now()?C.U('nowx'):C.until(s.at);
 $('mclock').textContent=hm();
 $('msheet').innerHTML=`<div class="mrow"><button data-m="prev" aria-label="${C.U('prev')}" ${i?'':'disabled'}>${C.ic('back')}</button><div><b class="mst ${i===cur?'n':i<cur?'o':''}">${st}</b><span><bdi dir="ltr">${s.d}${s.h?' · '+s.h:''}</bdi></span></div><button data-m="next" aria-label="${C.U('nextx')}" ${n?'':'disabled'}>${C.ic('fwd')}</button></div>
 <h2${s.own?' dir="auto"':""}>${s.t}</h2>${s.sub.map(x=>`<p class="msub">${x}</p>`).join('')}${s.plan?`<p class="msub">${C.U('planned')}</p>`:''}${s.own&&s.p?`<p class="msub">${C.U('approx')}</p>`:''}
 ${i===cur&&n?`<p class="mnx"><b>${C.U('then')}${n.h?' '+`<bdi dir="ltr">${n.h}</bdi>`:' '+`<bdi dir="ltr">${n.d}</bdi>`}</b> ${n.t}</p>`:''}
 <p id="mway" class="mway" role="status" hidden></p>
 <div class="mact">${d?`<button class="btn p" data-m="way">${C.ic('route')}<span>${C.U('wayto')} <bdi>${C.E(C.t(d.n))}</bdi></span></button>`:''}${d?.card?`<button class="btn" data-m="card">${C.ic('car')}${C.U('driver')}</button>`:''}${hot&&!air?`<button class="btn" data-m="hot">${C.ic('bed')}${C.U('hotels')}</button>`:''}</div>`}
const pick=(k,move=true)=>{i=Math.max(0,Math.min(L.length-1,k));clearWay();sheet();if(move)go()};
const pad=()=>({top:90,bottom:($('msheet')?.offsetHeight||240)+20,left:20,right:20});
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(first){const s=L[i];const a=i===cur&&planeM?.getLngLat(),p=s.p;if(!p&&!a)return;follow=false;const o={center:a?[a.lng,a.lat]:p.ll,zoom:a?5.2:p.z,pitch:a?35:p.z>12?62:48,bearing:p?.z>12?-24:0,padding:pad()};if(calm)map.jumpTo(o);else map.flyTo({...o,duration:first?4200:undefined,maxDuration:4500,curve:1.5,essential:true})}

/* ---------- הדרך ---------- */
const glass=o=>{if(map?.getLayer('3d'))map.setPaintProperty('3d','fill-extrusion-opacity',o)};
function clearWay(){routeTo=null;glass(.94);map?.getSource('way')?.setData({type:'FeatureCollection',features:[]})}
const say=(h,x)=>{const e=$('mway');if(e){e.hidden=false;e.innerHTML=h+(x||'')}};
const gm=(p,foot)=>`<a class="btn l" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(p.q||p.ll[1]+','+p.ll[0])}${foot?'&travelmode=walking':''}">${C.ic('pin')}${C.U('navg')}</a>`;
let meT=0;const ask=o=>new Promise((r,j)=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>r(here(p)),j,o):j({code:1}));
const locate=async()=>{if(me&&Date.now()-meT<45000)return me;try{return await ask({enableHighAccuracy:true,timeout:12000,maximumAge:20000})}catch(e){if(me&&Date.now()-meT<45000)return me;if(e.code===1)throw e;return ask({timeout:8000,maximumAge:120000})}};
function here(p){if(!map)return me;meT=Date.now();me=[p.coords.longitude,p.coords.latitude];if(!meM){const b=document.createElement('div');b.className='me';meM=new M.Marker({element:b,pitchAlignment:'map',rotationAlignment:'map'}).setLngLat(me).addTo(map)}meM.setLngLat(me);if(follow)map.easeTo({center:me,duration:700,padding:pad()});if(watch===null)watch=navigator.geolocation.watchPosition(here,()=>{},{enableHighAccuracy:true,maximumAge:5000});return me}
async function way(){const p=dest();if(!p||busy)return;busy=true;say(C.U('wait'));try{await locate()}catch{busy=false;say(C.U('noloc'),gm(p));return}
 const d=km(me,p.ll);if(d>400){busy=false;say(C.U('farx'),gm(p));return}const foot=d<1.3;
 try{const ac=new AbortController,t=setTimeout(()=>ac.abort(),12000);const j=await(await fetch(`https://routing.openstreetmap.de/routed-${foot?'foot':'car'}/route/v1/driving/${me.map(x=>x.toFixed(5))};${p.ll}?overview=full&geometries=geojson`,{signal:ac.signal,credentials:'omit',referrerPolicy:'no-referrer'})).json();clearTimeout(t);const r=j.routes[0],g=r.geometry.coordinates;routeTo=p;
  map.getSource('way').setData(line(2,g));glass(.38);const b=g.reduce((b,c)=>b.extend(c),new M.LngLatBounds(g[0],g[0]));const m=Math.max(1,Math.round(r.duration/60));say(`<b><bdi>${r.distance<1000?Math.round(r.distance/10)*10+' '+C.U('meters'):(r.distance/1000).toFixed(1)+' '+C.U('kms')}</bdi> · <bdi>${m>90?Math.floor(m/60)+':'+String(m%60).padStart(2,'0')+' '+C.U('hours'):m+' '+C.U('mins')}</bdi> ${C.U(foot?'onfoot':'bycar')}</b>`,gm(p,foot));follow=false;map.setPadding(pad());map.fitBounds(b,{padding:44,pitch:45,bearing:0,duration:calm?0:1600,maxZoom:16.5})}
 catch{say(C.U('noway'),gm(p))}busy=false}

/* ---------- שמירה לאופליין ---------- */
const tile=(ll,z)=>{const n=2**z,y=ll[1]*R;return[Math.floor((ll[0]+180)/360*n),Math.floor((1-Math.log(Math.tan(y)+1/Math.cos(y))/Math.PI)/2*n)]};
async function save(b){if(b.dataset.on)return;b.dataset.on=1;const P=C.T().pts,set=new Set,add=(z,x,y)=>set.add(`${z}/${x}/${y}`);
 for(let z=0;z<=4;z++)for(let x=0;x<2**z;x++)for(let y=0;y<2**z;y++)if(z<3||(x>=2**z*.55&&x<2**z*.85&&y>=2**z*.3&&y<2**z*.6))add(z,x,y);
 for(let z=5;z<=9;z++){const a=tile([97.6,14.2],z),c=tile([101.2,7.4],z);for(let x=a[0];x<=c[0];x++)for(let y=a[1];y<=c[1];y++)add(z,x,y)}
 const pts=[...['bkk','ks','lom','pier','baan','samui','phangan','krabi','phuket'].map(k=>P[k].ll),...L.filter(s=>s.own&&s.p).map(s=>s.p.ll)];
 for(const p of pts)for(let z=10;z<=14;z++){const[x,y]=tile(p,z),r=z===14?2:1;for(let a=-r;a<=r;a++)for(let c=-r;c<=r;c++)add(z,x+a,y+c)}
 let n=0,by=0,bad=0;try{const j=await(await fetch(OFM+'planet')).json(),u=j.tiles[0],q=[...set];const urls=q.map(k=>{const[z,x,y]=k.split('/');return u.replace('{z}',z).replace('{x}',x).replace('{y}',y)});for(const r of['0-255','256-511','3584-3839','8192-8447'])urls.unshift(OFM+'fonts/Noto%20Sans%20Regular/'+r+'.pbf');
  await Promise.all([0,1,2,3].map(async()=>{let x;while((x=urls.shift())&&by<47e6){try{const r=await fetch(x);if(!r.ok&&r.status!==204)throw 0;by+=(await r.arrayBuffer()).byteLength}catch{bad++;if(bad>25)return}n++;b.lastChild.textContent=Math.min(99,Math.round(n/(n+urls.length)*100))+'%'}}));
  const done=bad<8&&!urls.length;b.lastChild.textContent=done?C.U('saved'):C.U('tryagain');C.toast(done?`${C.raw('mapsaved')} (${Math.round(by/1e6)} MB)`:C.raw('noNetMap'))}catch{b.lastChild.textContent=C.U('tryagain');C.toast(C.raw('noNetMap'))}delete b.dataset.on;C.keep()}

/* ---------- פתיחה וסגירה ---------- */
async function own(){for(const s of L.filter(s=>s.own&&!s.p&&s.q)){try{const j=await(await fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=th&q='+encodeURIComponent(s.q),{credentials:'omit'})).json();if(j[0]){s.p={ll:[+j[0].lon,+j[0].lat],q:s.q,z:15.8,i:'bed',card:'my:'+s.own,n:[s.name,s.name,s.name]};C.keepLL(s.own,s.p.ll);if(map){pins();if(L[i]===s){sheet();go()}}}await new Promise(r=>setTimeout(r,1100))}catch{return}}}
export function open(ctx,at){C=ctx;L=C.steps();cur=C.curStep(L);i=at??cur;dark=matchMedia('(prefers-color-scheme:dark)').matches;
 if(!$('mcss')){const l=document.createElement('link');l.id='mcss';l.rel='stylesheet';l.href='lib/maplibre-gl.css';document.head.append(l)}
 box=document.createElement('div');box.id='mapv';box.innerHTML=`<div id="mapc"></div><div class="mtop"><button class="btn" data-m="close">${C.ic('back')}${C.U('back')}</button><b id="mclock" dir="ltr"></b></div><div class="mside"><button data-m="me" aria-label="${C.U('whereme')}">${C.ic('aim')}</button><button data-m="all" aria-label="${C.U('wholetrip')}">${C.ic('globe')}</button><button data-m="tilt">3D</button><button data-m="save"><i>${C.ic('down')}</i><small>${C.U('offl')}</small></button></div><div id="msheet"></div>`;document.body.append(box);document.body.style.overflow='hidden';sheet();
 box.addEventListener('click',async e=>{const b=e.target.closest('[data-m]');if(!b)return;const m=b.dataset.m;
  if(m==='close')close();else if(m==='prev')pick(i-1);else if(m==='next')pick(i+1);else if(m==='way')way();else if(m==='card')C.card(dest().card);else if(m==='hot'){close();C.hotels()}else if(m==='save')save(b);
  else if(m==='all'){follow=false;clearWay();const o={center:[67,21],zoom:1.75,pitch:0,bearing:0,padding:pad()};calm?map.jumpTo(o):map.flyTo({...o,duration:2600,essential:true})}
  else if(m==='tilt'){const f=map.getPitch()>10;map.easeTo({pitch:f?0:62,bearing:f?0:-24,duration:700})}
  else if(m==='me'){try{await locate();follow=true;map.flyTo({center:me,zoom:16.4,pitch:60,padding:pad(),duration:calm?0:2200,essential:true})}catch{C.toast(C.raw('noloc'))}}});
 try{map=new M.Map({container:'mapc',style:style(C.lang==='th',navigator.onLine),center:[72,24],zoom:1.9,pitch:0,maxPitch:75,attributionControl:{compact:true},canvasContextAttributes:{antialias:true},fadeDuration:150});
  map.touchZoomRotate.enable();setTimeout(()=>{const a=box?.querySelector('.maplibregl-ctrl-attrib');a?.classList.remove('maplibregl-compact-show');a?.removeAttribute('open')},6000);map.on('dragstart',()=>{follow=false});
  map.on('error',()=>{if(!navigator.onLine&&!map.__o){map.__o=1;$('mapc').dataset.off=C.raw('noNetMap')}});
  const z=()=>{box.classList.toggle('near',map.getZoom()>9.5);box.classList.toggle('street',map.getZoom()>12.2)};map.on('zoom',z);map.once('load',()=>{pins();go(true);if(navigator.permissions?.query)navigator.permissions.query({name:'geolocation'}).then(p=>{if(p.state==='granted')locate().catch(()=>{})}).catch(()=>{});own()})}
 catch{$('mapc').dataset.off=C.raw('noNetMap')}
 clock=setInterval(()=>{if(navigator.onLine&&$('mapc')?.dataset.off&&map){delete $('mapc').dataset.off;map.__o=0}const c=C.curStep(L);$('mclock').textContent=hm();if(document.hidden)return;if(map?.loaded())fly2();if(c!==cur){const w=i===cur;cur=c;if(w)pick(c);else sheet()}},20000);window.__map=map}
export function close(){clearInterval(clock);if(watch!==null)navigator.geolocation.clearWatch(watch);watch=null;meM=null;planeM=null;marks=[];me=null;try{map?.remove()}catch{}map=null;box?.remove();box=null;if($('over').hidden)document.body.style.overflow='';C.closed()}
