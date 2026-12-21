{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{const v=localStorage.getItem('za_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem('za_'+k,JSON.stringify(v))}catch(e){}}};
let cyrOn=store.get('cyr',false);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>{const e=$('#toast');e.textContent=t;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display='none',2600)};
const ask=(t,b,ok)=>{$('#dlgT').textContent=t;$('#dlgB').textContent=b;$('#dlg').classList.add('on');$('#dlgOk').onclick=()=>{$('#dlg').classList.remove('on');ok()};$('#dlgNo').onclick=()=>$('#dlg').classList.remove('on')};

const I={
home:'<path d="M3 11l9-8 9 8v10a1 1 0 01-1 1h-5v-7H9v7H4a1 1 0 01-1-1z"/>',
book:'<path d="M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3v13a2 2 0 012-2h7z"/>',
hand:'<path d="M12 21c-4 0-7-3-7-7V9a2 2 0 014 0v3M9 12V5a2 2 0 014 0v7M13 11V6a2 2 0 014 0v6M17 12v-1a2 2 0 014 0v3c0 4-3 7-7 7"/>',
users:'<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7M16 4a4 4 0 010 8M22 21c0-3-2-6-5-7"/>',
grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
count:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
pin:'<path d="M12 22s7-7 7-12a7 7 0 10-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
sos:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18h0"/>',
cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',
heart:'<path d="M12 21s-8-5-8-11a5 5 0 019-3 5 5 0 019 3c0 6-8 11-8 11z"/>',
ai:'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
lang:'<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c0 4-3 8-7 9"/><path d="M13 21l4-9 4 9M14.5 18h5"/>',
map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18"/>'};
const ico=(n,s=24)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n]}</svg>`;

/* nav */
const TABS=[['bosh','Bosh','home'],['umra','Amallar','book'],['ai','Ziyorat AI','ai'],['guruh','Guruhim','users'],['yana','Yana','grid']];
const PARENT={bosh:'bosh',umra:'umra',hisob:'umra',duolar:'umra',ai:'ai',guruh:'guruh',yana:'yana',xarita:'yana',yordam:'yana',oqish:'yana',oila:'yana',sozlama:'yana',profil:'yana',qibla:'umra',aloqa:'guruh'};
const DNAV=[['bosh','Bosh sahifa'],['umra','Amallar'],['ai','Ziyorat AI'],['guruh','Guruhlarim'],['xarita','Joylar'],['oqish',"O'qish"],['oila','Oila'],['yordam','Iboralar'],['yana','Barchasi']];
$('#dnav').innerHTML=DNAV.map(([id,t])=>`<a href="#${id}" data-n="${id}">${t}</a>`).join('');
$('#nav').innerHTML=TABS.map(([id,t,i])=>`<a href="#${id}" data-n="${id}">${ico(i)}<span>${t}</span></a>`).join('');
const SUB={amal:[['umra',"Yo'riqnoma"],['hisob','Hisoblagich'],['duolar','Duolar'],['qibla','Qibla']]};
$$('nav.sub').forEach(n=>n.innerHTML=SUB[n.dataset.sub].map(([id,t])=>`<a href="#${id}" data-s="${id}">${t}</a>`).join(''));
I.cam='<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>';
const TILES=[['hisob','GPS tavof','count'],['guruh','Guruh xaritasi','map'],['ai',"AI so'rash",'ai'],['qibla','Qibla','compass'],['duolar','Duolar','hand'],['xarita','Yaqin joylar','pin'],['yordam','Iboralar','lang']];
$('#tiles').innerHTML=TILES.map(([id,t,i])=>`<div class="tile" role="${id[0]==='@'?'button':'link'}" tabindex="0" ${id[0]==='@'?`data-act="${id.slice(1)}"`:`data-go="${id}"`}><i>${ico(i)}</i>${t}</div>`).join('')+`<div class="tile sos" role="button" tabindex="0" data-act="sos"><i>${ico('sos')}</i>SOS</div>`;
const MENU=[['Ibodat',[['umra','book','Umra va Haj yo\'riqnomasi','Bosqichma-bosqich, progress bilan'],['qibla','compass','Qibla','Ka\'ba tomonini kompas bilan topish'],['hisob','count','GPS hisoblagich','Tavof va sa\'yni avtomatik sanash'],['duolar','hand','Duolar','Arabcha matn, o\'qilishi va ma\'nosi']]],
['Safarda',[['guruh','users','Guruhlarim','A\'zolar xaritada, xabarlar, SOS'],['aloqa','phone','Qo\'ng\'iroqlar','Oila va guruh bilan internet orqali — SIM karta shart emas'],['ai','ai','Ziyorat AI yordamchi','Savollarga manbali javob'],['xarita','map','Joylar va yo\'l','Ilova ichidagi xarita: mehmonxona, bozor, masjid, taksi kartasi'],['yordam','lang','Iboralar va tezkor yordam','Ovozli arabcha iboralar, valyuta, favqulodda raqamlar']]],
['Tayyorgarlik va oila',[['oqish','cap','O\'qish markazi','Darslar va test'],['oila','heart','Oila va mahalla','Kuzatuv, duo omonati, turfirmani tekshirish']]],
['Ilova',[['profil','users','Profilim','Telegram orqali kirish, oila a\'zolari, safar bosqichlari'],['sozlama','grid','Sozlamalar','Kirill yozuvi, katta shrift, o\'rnatish']]]];
$('#menu').innerHTML=MENU.map(([g,items])=>`<h3>${g}</h3>`+items.map(([id,i,t,d])=>`<a class="mi" href="#${id}"><i>${ico(i)}</i><span><b>${t}</b><small>${d}</small></span>›</a>`).join('')).join('');
const FG=[['umra','book','Umra va Haj yo\'riqnomasi','Ehromdan soch oldirishgacha har bosqich, checklist va progress.'],['ai','ai','Claude asosidagi AI yordamchi','O\'zbek tilida savolingizga tasdiqlangan manbadan javob.'],['hisob','count','GPS tavof va sa\'y hisoblagichi','Aylana va qatnovlarni telefon GPS orqali avtomatik sanaydi.'],['guruh','users','Guruhlarim xaritada','Guruh a\'zolari qayerdaligini jonli xaritada ko\'ring, SOS yuboring.'],['duolar','hand','Duolar kutubxonasi','Arabcha matn, o\'qilishi va ma\'nosi.'],['xarita','map','Joylar va ziyoratlar','Mehmonxonam, uchrashuv nuqtasi, Makka va Madina ziyoratlari.'],['yordam','lang','Arabcha iboralar','Taksi, do\'kon, shifokor uchun tayyor iboralar va valyuta.'],['oqish','cap','O\'qish markazi','Safardan oldin darslar, test va sertifikat.'],['xarita','pin','Mehmonxona yaqinida','Bozorlar, savdo markazlari, tilla bozori, avtomobil bozori, dorixona.']];
const fc=([id,i,t,d])=>`<div class="fc" role="link" tabindex="0" data-go="${id}"><i>${ico(i)}</i><h3>${t}</h3><p>${d}</p></div>`;
$('#fgrid').innerHTML=FG.map(fc).join('');
$('#fgrid2').innerHTML=[['oila','heart','Oilam kuzatuvi','Ziyoratchi ruxsat bergan bosqichlar: yetib keldi, Umra bajarildi, qaytmoqda.'],['oila','hand','Duo omonati','Yaqinlar so\'ragan duolar ro\'yxati — ziyoratchi belgilab boradi.'],['oila','brief','Turfirmani tekshirish','To\'lovdan oldin litsenziya va reestrni tekshiring.']].map(fc).join('');
const VIEWS=Object.keys(PARENT);let cur=null,prev=null;const hooks={};
function route(){let h=location.hash.slice(1);if(!VIEWS.includes(h))h='bosh';if(cur&&cur!==h)prev=cur;
if(hooks[cur]&&hooks[cur].leave&&cur!==h)hooks[cur].leave();cur=h;
$$('section.v').forEach(s=>s.classList.toggle('on',s.id==='v-'+h));
const par=PARENT[h];$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.n===par));
$$('#dnav a').forEach(a=>a.classList.toggle('on',a.dataset.n===h||(a.dataset.n===par&&!DNAV.some(d=>d[0]===h))));
$$('nav.sub a').forEach(a=>a.classList.toggle('on',a.dataset.s===h));
const isRoot=TABS.some(t=>t[0]===h)||h==='hisob'||h==='duolar'||h==='qibla';$('#back').hidden=isRoot;
window.scrollTo(0,0);if(hooks[h]&&hooks[h].enter)hooks[h].enter();if(cyrOn)applyCyr()}
addEventListener('hashchange',route);
$('#back').onclick=()=>{location.hash=prev&&prev!==cur?prev:PARENT[cur]};
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){location.hash=g.dataset.go;return}const a=e.target.closest('[data-act=sos]');if(a)doSOS();const c=e.target.closest('[data-act=cam]');if(c)openCam()});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.tile,.fc')){e.preventDefault();e.target.click()}});
const api=async(path,opt)=>{const h={'content-type':'application/json'},tk=window.ZA&&ZA.token();if(tk)h.authorization='Bearer '+tk;const r=await fetch(path,Object.assign({headers:h},opt||{}));if(!r.ok)throw new Error(r.status);return r.json()};

/* days left */
{const d=new Date(2027,1,15),n=new Date();n.setHours(0,0,0,0);$('#daysLeft').textContent=Math.max(0,Math.round((d-n)/864e5))}

/* umra + haj steps */
const UMRA=[
['Ehromga tayyorgarlik','Miqotdan oldin',['G\'usl qilish, tirnoq va sochni tartibga solish','Erkaklar: ikki parcha oq, tikilmagan ehrom kiyimi','Ayollar: odatiy, yopiq va keng kiyim','Ehromdan oldin ikki rakat namoz (mustahab)']],
['Miqot, niyat va talbiya','Miqotda',['Umra niyatini qilish','Talbiyani aytishni boshlash (Duolar bo\'limida)','Ehrom taqiqlariga rioya qilishni boshlash']],
['Tavof','Masjidul Haromda',['Hajarul asvad ro\'parasidan boshlash','Ka\'bani chap tomonda qoldirib 7 aylana','Hisoblagichdan foydalaning','Tavofdan keyin ikki rakat namoz']],
['Zamzam suvi','Tavofdan keyin',['Zamzam suvini ichish va duo qilish']],
['Sa\'y','Safo va Marva orasida',['Safodan boshlash, Marvada tugatish','Jami 7 qatnov (Safo→Marva = 1)','Yashil chiroqlar orasida erkaklar tezroq yuradi']],
['Soch oldirish yoki qisqartirish','Umraning yakuni',['Erkaklar: soch oldirish yoki qisqartirish','Ayollar: soch uchidan ozgina kesish','Ehrom taqiqlari tugaydi']]];
const HAJ=[
['Ehrom va niyat','8-Zulhijja (Tarviya kuni)',['Haj niyati bilan ehromga kirish','Talbiyani aytish','Minoga borish va tunash']],
['Arafotda turish (vuquf)','9-Zulhijja',['Peshindan quyosh botguncha Arafotda bo\'lish','Ko\'p duo va zikr qilish','Hajning asosiy rukni']],
['Muzdalifada tunash','9-dan 10-ga o\'tar kechasi',['Quyosh botgach Muzdalifaga o\'tish','Shom va xuftonni birga o\'qish','Ramy uchun mayda toshlar terish']],
['Jamratul Aqabaga tosh otish','10-Zulhijja',['Katta jamarotga 7 ta tosh otish','Talbiya to\'xtatiladi']],
['Qurbonlik va soch oldirish','10-Zulhijja',['Qurbonlik (vakolatli xizmat orqali)','Soch oldirish yoki qisqartirish','Ehrom taqiqlarining aksari tugaydi']],
['Tavofi ifoza va sa\'y','10-Zulhijja va keyin',['Makkada ziyorat tavofi','Haj sa\'yi']],
['Tashriq kunlari','11–12 (13)-Zulhijja',['Minoda tunash','Har kuni uchala jamarotga tosh otish']],
['Vido tavofi','Makkadan ketishdan oldin',['Xayrlashuv tavofi']]];
let kind=store.get('kind','umra');const DONE={umra:store.get('steps',[]),haj:store.get('stepsH',[])};let open=store.get('open',0);
function drawSteps(){
const S=kind==='umra'?UMRA:HAJ,done=DONE[kind];
$('#umH').textContent=kind==='umra'?'Umra amallari':'Haj amallari';
$$('#kindSeg button').forEach(b=>b.classList.toggle('on',b.dataset.k===kind));
$('#steps').innerHTML=S.map(([t,w,l],i)=>`<li class="st ${done.includes(i)?'done':''} ${open===i?'open':''}"><button data-i="${i}" aria-expanded="${open===i}"><span class="num">${done.includes(i)?'✓':i+1}</span><span style="flex:1"><b>${t}</b><br><span class="mut">${w}</span></span></button><div class="bd"><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul><div class="row">${kind==='umra'&&i===2?'<button class="btn gh" data-go="hisob">GPS hisoblagich</button>':''}${i===1&&kind==='umra'||i===0&&kind==='haj'?'<button class="btn gh" data-go="duolar">Talbiya</button>':''}<button class="btn gh" data-go="ai">AI dan so\'rash</button><button class="btn ${done.includes(i)?'gh':''}" data-d="${i}">${done.includes(i)?'Belgini olish':'Bajarildi'}</button></div></div></li>`).join('');
const p=Math.round(done.length/S.length*100);$('#umBar').style.width=p+'%';$('#umTxt').textContent=`${done.length} / ${S.length} bosqich bajarildi`;
const U=DONE.umra,pu=Math.round(U.length/UMRA.length*100);
$('#ringFg').setAttribute('stroke-dasharray',pu+' 100');$('#ringTxt').textContent=pu+'%';
const nx=UMRA.findIndex((_,i)=>!U.includes(i));$('#nextStep').textContent=nx<0?'Umra yakunlandi':UMRA[nx][0];$('#nextHint').textContent=nx<0?'Alloh qabul qilsin':`Umra amallarining ${nx+1}-bosqichi`;
if(cyrOn)applyCyr()}
$('#kindSeg').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){kind=b.dataset.k;store.set('kind',kind);open=0;drawSteps()}});
$('#steps').addEventListener('click',e=>{const b=e.target.closest('[data-i]'),d=e.target.closest('[data-d]');const S=kind==='umra'?UMRA:HAJ;
if(d){const i=+d.dataset.d;let done=DONE[kind];done=done.includes(i)?done.filter(x=>x!==i):[...done,i];DONE[kind]=done;store.set(kind==='umra'?'steps':'stepsH',done);if(done.includes(i)){open=Math.min(i+1,S.length-1);store.set('open',open)}drawSteps();return}
if(b){const i=+b.dataset.i;open=open===i?-1:i;store.set('open',open);drawSteps()}});

/* GPS hisoblagich */
const KAABA=[21.422487,39.826206],SAFA=[21.42170,39.82750],MARWA=[21.42560,39.82700];
const xy=(lat,lon,ref)=>[(lon-ref[1])*111320*Math.cos(ref[0]*Math.PI/180),(lat-ref[0])*110574];
const ll=(x,y,ref)=>[ref[0]+y/110574,ref[1]+x/(111320*Math.cos(ref[0]*Math.PI/180))];
const MODES={tavof:{max:7,l:'aylana / 7',h:'Har aylana Hajarul asvad ro\'parasida tugaydi'},say:{max:7,l:'qatnov / 7',h:'Safo → Marva bitta qatnov hisoblanadi'},tasbeh:{max:33,l:'/ 33',h:'Subhanalloh, Alhamdulillah, Allohu akbar'}};
let mode='tavof',cnt=store.get('cnt',{tavof:0,say:0,tasbeh:0});
const G={on:false,demo:false,watch:null,timer:null,cum:0,last:null,start:null,frac:0,trail:[],target:null,t:0,me:null};
function resetTrack(){G.cum=cnt.tavof*2*Math.PI;G.last=null;G.start=null;G.frac=0;G.trail=[];G.target=null;G.t=0}
function setCount(v){const m=MODES[mode];v=Math.max(0,Math.min(m.max,v));if(v>cnt[mode]){try{navigator.vibrate&&navigator.vibrate(v>=m.max?[90,60,90]:40)}catch(e){}if(mode!=='tasbeh'&&(G.on||G.demo))toast(v>=m.max?(mode==='tavof'?'Tavof yakunlandi! Alloh qabul qilsin.':'Sa\'y yakunlandi! Alloh qabul qilsin.'):`${v}-${mode==='tavof'?'aylana':'qatnov'} hisoblandi`)}cnt[mode]=v;store.set('cnt',cnt);drawC()}
function onPos(lat,lon,acc){
G.me=[lat,lon];$('#gAcc').textContent=Math.round(acc)+' m';
if(acc>35){$('#gpsTxt').textContent='Signal zaif — nuqta hisobga olinmadi';return}
if(mode==='tavof'){const [x,y]=xy(lat,lon,KAABA),d=Math.hypot(x,y);$('#gDist').textContent=Math.round(d)+' m';
 if(d<6||d>300){$('#gpsTxt').textContent='Mataf hududidan tashqaridasiz';return}
 const a=Math.atan2(y,x);G.trail.push([x,y]);if(G.trail.length>160)G.trail.shift();
 if(G.last==null){G.last=a;G.start=a;$('#gpsTxt').textContent='Kuzatilmoqda — tavofni boshlang';drawR();return}
 let da=a-G.last;if(da>Math.PI)da-=2*Math.PI;if(da<-Math.PI)da+=2*Math.PI;G.last=a;
 if(Math.abs(da)>1.2){drawR();return}
 G.cum=Math.max(cnt.tavof*2*Math.PI-0.6,G.cum+da);const laps=Math.max(0,Math.floor(G.cum/(2*Math.PI)));G.frac=Math.max(0,G.cum/(2*Math.PI)-laps);
 $('#gpsTxt').textContent=da<0?'Teskari yo\'nalish — Ka\'ba chap tomonda bo\'lsin':'Kuzatilmoqda';
 if(laps>cnt.tavof&&cnt.tavof<7)setCount(laps);else drawC();drawR();return}
if(mode==='say'){const [x,y]=xy(lat,lon,SAFA),[mx,my]=xy(MARWA[0],MARWA[1],SAFA),L2=mx*mx+my*my,t=(x*mx+y*my)/L2,lat2=Math.abs(x*my-y*mx)/Math.sqrt(L2);
 G.t=Math.max(0,Math.min(1,t));G.trail.push([G.t,0]);
 const dn=G.target==='S'?t*Math.sqrt(L2):(1-t)*Math.sqrt(L2);$('#gDist').textContent=Math.max(0,Math.round(dn))+' m';
 if(lat2>70){$('#gpsTxt').textContent='Mas\'o yo\'lagidan tashqaridasiz';drawR();return}
 if(!G.target){if(t<0.12){G.target='M';$('#gpsTxt').textContent='Safodan boshlandi — Marva tomon yuring'}else $('#gpsTxt').textContent='Sa\'yni Safo tepaligidan boshlang';drawR();return}
 if(G.target==='M'&&t>0.88){G.target='S';setCount(cnt.say+1)}else if(G.target==='S'&&t<0.12){G.target='M';setCount(cnt.say+1)}
 G.frac=G.target==='M'?G.t:1-G.t;$('#gpsTxt').textContent=`Kuzatilmoqda — ${G.target==='M'?'Marva':'Safo'} tomon`;drawC();drawR()}}
function stopGPS(){if(G.watch!=null){try{navigator.geolocation.clearWatch(G.watch)}catch(e){}G.watch=null}clearInterval(G.timer);G.timer=null;G.on=false;G.demo=false;$('#gpsTg').setAttribute('aria-checked','false');$('#gpsTxt').textContent='O\'chiq';$('#gMode').textContent='';$('#gDemo').textContent='Demo: simulyatsiya'}
function startGPS(){stopGPS();resetTrack();
 if(!('geolocation' in navigator)){toast('Bu qurilmada GPS mavjud emas');return}
 $('#gpsTxt').textContent='GPS ulanmoqda…';G.on=true;$('#gpsTg').setAttribute('aria-checked','true');$('#gMode').innerHTML='<span class="live">GPS</span>';
 try{G.watch=navigator.geolocation.watchPosition(p=>onPos(p.coords.latitude,p.coords.longitude,p.coords.accuracy),e=>{if(e.code===1){stopGPS();toast('GPS ruxsati berilmadi. Demo rejimni sinab ko\'ring.')}else $('#gpsTxt').textContent='GPS signali kutilmoqda…'},{enableHighAccuracy:true,maximumAge:1000,timeout:20000})}catch(e){stopGPS();toast('GPS ishlamadi — demo rejimni sinab ko\'ring')}}
function startDemo(){stopGPS();resetTrack();if(mode==='tasbeh')return;cnt[mode]=0;store.set('cnt',cnt);resetTrack();G.demo=true;$('#gMode').innerHTML='<span class="live">Demo</span>';$('#gDemo').textContent='Demoni to\'xtatish';
 let k=0;const st=mode;const a0=Math.random()*Math.PI*2;
 G.timer=setInterval(()=>{if(mode!==st||cnt[st]>=MODES[st].max){clearInterval(G.timer);G.timer=null;G.demo=false;$('#gDemo').textContent='Demo: simulyatsiya';$('#gMode').textContent=cnt[st]>=MODES[st].max?'Demo yakunlandi':'';return}
  k++;const n=()=>(Math.random()-.5)*4;
  if(st==='tavof'){const a=a0+k*(2*Math.PI/28),r=26+Math.sin(k/5)*4;const p=ll(Math.cos(a)*r+n(),Math.sin(a)*r+n(),KAABA);onPos(p[0],p[1],6+Math.random()*6)}
  else{const ph=(k*0.045)%2,t=ph<1?ph:2-ph,[mx,my]=xy(MARWA[0],MARWA[1],SAFA),p=ll(mx*t+n(),my*t+n(),SAFA);onPos(p[0],p[1],5+Math.random()*5)}},140)}
/* Yurayotgan odam (yon tomondan): face=1 o'ngga, -1 chapga; mv — oyoq-qo'llar harakatlanadi */
const walker=(x,y,face,mv,s=1)=>`<g transform="translate(${x.toFixed(1)},${y.toFixed(1)}) scale(${face*s},${s})" class="walker${mv?' mv':''}"><circle cy="-6" r="13" fill="#FBF7EC" stroke="var(--au)" stroke-width="2"/><g stroke="#1E2A26" stroke-linecap="round" fill="none"><path class="a2" d="M-.5 -11L-3.5 -4.5" stroke-width="2.8"/><path class="l2" d="M-1 -3L-3.5 6" stroke-width="3.4"/><path class="l1" d="M1 -3L3.5 6" stroke-width="3.4"/><path d="M-3.6 -12.5Q0 -14.5 3.6 -12.5L4 -2.5Q0 -1.5 -4 -2.5Z" fill="#fff" stroke-width="1.6" stroke-linejoin="round"/><path class="a1" d="M.5 -11L3.8 -5" stroke-width="2.8"/><circle cx="1" cy="-17.3" r="3.7" fill="#8D5524" stroke-width="1.4"/></g></g>`;
function drawR(){const r=$('#radar');if(mode==='tasbeh'){r.style.display='none';return}r.style.display='';const mv=G.on||G.demo;
 if(mode==='tavof'){r.setAttribute('viewBox','-100 -100 200 200');r.style.aspectRatio='1';
  const R=64,st=G.start!=null?G.start:-Math.PI/4,a=G.last!=null?G.last:st,P=t=>[Math.cos(t)*R,-Math.sin(t)*R],[px,py]=P(a),face=-Math.sin(a)<0?-1:1;
  const f=Math.min(.999,G.frac),[sx,sy]=P(st),[ex,ey]=P(st+f*2*Math.PI);
  const chev=[0,1,2,3].map(i=>{const t=i*Math.PI/2+Math.PI/4+.35,[cx,cy]=P(t),deg=Math.atan2(-Math.cos(t),-Math.sin(t))*180/Math.PI;return`<path d="M-3 -4L2 0L-3 4" transform="translate(${cx.toFixed(1)},${cy.toFixed(1)}) rotate(${deg.toFixed(0)})" fill="none" stroke="var(--ink)" stroke-opacity=".55" stroke-width="2.4" stroke-linecap="round"/>`}).join('');
  r.innerHTML=`<circle r="90" fill="color-mix(in srgb,var(--au) 9%,transparent)"/><circle r="${R}" fill="none" stroke="var(--line)" stroke-width="18"/>${chev}
  ${mv&&f>.003?`<path d="M${sx.toFixed(1)} ${sy.toFixed(1)}A${R} ${R} 0 ${f>.5?1:0} 0 ${ex.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="var(--au)" stroke-width="7" stroke-linecap="round"/>`:''}
  <line x1="${(Math.cos(st)*18).toFixed(1)}" y1="${(-Math.sin(st)*18).toFixed(1)}" x2="${(Math.cos(st)*90).toFixed(1)}" y2="${(-Math.sin(st)*90).toFixed(1)}" stroke="var(--em)" stroke-width="2.5" stroke-dasharray="5 3"/>
  <text x="${Math.max(-78,Math.min(78,Math.cos(st)*90)).toFixed(1)}" y="${Math.max(-84,Math.min(84,-Math.sin(st)*90+11)).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="700" style="fill:light-dark(var(--em),var(--au2))">Boshlash</text>
  <rect x="-14" y="-14" width="28" height="28" rx="2" fill="#141414"/><rect x="-14" y="-8" width="28" height="4" fill="#E3B341"/><circle cx="${(Math.cos(st)*14).toFixed(1)}" cy="${(-Math.sin(st)*14).toFixed(1)}" r="3" fill="#C9A227" stroke="#fff"/>
  ${walker(px,py+8,face,mv,1.55)}
  <text y="97" text-anchor="middle" font-size="9.5" font-weight="600" fill="var(--mut)">${cnt.tavof>=7?'Tavof tugadi':`${Math.min(7,cnt.tavof+1)}-aylana · Ka'ba chap tomoningizda`}</text>`;return}
 r.setAttribute('viewBox','-110 -62 220 124');r.style.aspectRatio='220/124';
 const X=t=>-80+t*160,toM=G.target!=='S',done=cnt.say>=7;
 r.innerHTML=`<text x="0" y="-40" text-anchor="middle" font-size="11" font-weight="800" style="fill:light-dark(var(--em),var(--au2))">${done?'Sa\'y tugadi':toM?'Marva tomon  →':'←  Safo tomon'}</text>
 <rect x="-96" y="-14" width="192" height="28" rx="14" fill="var(--line)"/>
 <rect x="-20" y="-14" width="40" height="28" fill="color-mix(in srgb,#2ECC71 35%,var(--line))"/><text x="0" y="-19" text-anchor="middle" font-size="7" fill="var(--mut)">Yashil chiroqlar</text>
 <path d="M-110 14Q-97 -30 -76 14Z" fill="var(--au)"/><text x="-93" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">Safo</text>
 <path d="M110 14Q97 -30 76 14Z" fill="var(--au)"/><text x="93" y="28" text-anchor="middle" font-size="10" font-weight="800" fill="currentColor">Marva</text>
 ${walker(X(G.t),4,toM?1:-1,mv,1.25)}
 ${Array.from({length:7},(_,i)=>`<circle cx="${-60+i*20}" cy="48" r="7.5" fill="${i<cnt.say?'var(--em)':'none'}" stroke="${i<cnt.say?'var(--em)':'var(--line)'}" stroke-width="2"/><text x="${-60+i*20}" y="51" text-anchor="middle" font-size="8" font-weight="700" fill="${i<cnt.say?'#fff':'var(--mut)'}">${i+1}</text>`).join('')}`}

function drawC(){const m=MODES[mode],c=cnt[mode];$('#cNum').textContent=c;$('#cLbl').textContent=m.l;$('#cHint').textContent=c>=m.max?'Tugallandi! Alloh qabul qilsin.':m.h;
 $('#dots').innerHTML=mode==='tasbeh'?'':Array.from({length:7},(_,i)=>`<i class="${i<c?'f':''}"></i>`).join('');
 $$('#cSeg button').forEach(b=>b.classList.toggle('on',b.dataset.m===mode));$('#gpsCard').style.display=mode==='tasbeh'?'none':'';
 $('#lapArc').setAttribute('stroke-dasharray',`${(mode!=='tasbeh'&&(G.on||G.demo)&&c<m.max?G.frac*100:0).toFixed(1)} 300`);
 $('#gLap').textContent=mode==='tasbeh'||c>=m.max?'—':Math.round(G.frac*100)+'%';$('#gDl').firstChild.textContent=mode==='say'?'Keyingi nuqtagacha':'Ka\'bagacha';
 if(cyrOn)applyCyr()}
$('#cSeg').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b){const was=G.on;stopGPS();mode=b.dataset.m;resetTrack();$('#gDist').textContent='—';drawC();drawR();if(was&&mode!=='tasbeh')startGPS()}});
$('#gpsTg').onclick=()=>G.on?stopGPS():startGPS();
$('#gDemo').onclick=()=>G.demo?stopGPS():startDemo();
$('#tap').onclick=()=>{const m=MODES[mode];if(cnt[mode]>=m.max){if(mode==='tasbeh'){cnt[mode]=0}else return}setCount(cnt[mode]+1);if(mode==='tavof')G.cum=cnt.tavof*2*Math.PI};
$('#cUndo').onclick=()=>{cnt[mode]=Math.max(0,cnt[mode]-1);store.set('cnt',cnt);resetTrack();drawC()};
$('#cReset').onclick=()=>ask('Qayta boshlash','Hisob nolga tushiriladi.',()=>{stopGPS();cnt[mode]=0;store.set('cnt',cnt);resetTrack();drawC();drawR()});
hooks.hisob={leave(){if(G.demo)stopGPS()}};

/* duas */
const DUAS=[
{t:'Talbiya',k:'talbiya ehrom miqot',ar:'لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ',tr:"Labbayka Allohumma labbayk, labbayka laa shariyka laka labbayk, innal hamda van-ni'mata laka val mulk, laa shariyka lak.",m:"Labbay, Allohim, labbay! Labbay, Sening sheriging yo'q, labbay! Albatta, hamd ham, ne'mat ham, mulk ham Senikidir. Sening sheriging yo'q."},
{t:'Rukni Yamoniy va Hajarul asvad orasida',k:'tavof rabbana',ar:'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',tr:"Robbanaa aatinaa fid-dunyaa hasanatan va fil-aaxiroti hasanatan va qinaa 'azaaban-naar.",m:"Robbimiz, bizga bu dunyoda ham yaxshilik, oxiratda ham yaxshilik ato et va bizni do'zax azobidan saqla. (Baqara, 201)"},
{t:"Safo tepaligida (sa'y boshida)",k:"sa'y safo marva say",ar:'إِنَّ الصَّفَا وَالْمَرْوَةَ مِنْ شَعَائِرِ اللَّهِ',tr:"Innas-sofaa val-marvata min sha'aa'irillaah.",m:"Albatta, Safo va Marva Allohning nishonalaridandir. (Baqara, 158)"}];
function drawD(){const q=($('#duaQ').value||'').toLowerCase();$('#duaList').innerHTML=DUAS.filter(d=>(d.t+d.k).toLowerCase().includes(q)).map(d=>`<div class="card dua"><b>${d.t}</b><div class="ar" lang="ar">${d.ar}</div><div class="tr">${d.tr}</div><div>${d.m}</div><div class="row" style="margin-top:10px"><button class="btn gh" data-copy="${esc(d.ar+'\n'+d.tr+'\n'+d.m)}">Nusxa olish</button><button type="button" class="play" data-audio aria-label="Audioni tinglash">▶</button><span class="mut" data-audio-msg>Tinglash</span></div></div>`).join('')||'<p class="mut">Topilmadi</p>';if(cyrOn)applyCyr()}
$('#duaQ').addEventListener('input',drawD);
document.addEventListener('click',e=>{const c=e.target.closest('[data-copy]');if(c){navigator.clipboard?.writeText(c.dataset.copy).then(()=>toast('Nusxa olindi'),()=>toast('Nusxa olib bo\'lmadi'))}});

/* Guruhlarim: xarita va a'zolar */
const GROUPS=[{id:'12',name:'Guruh № 12',sub:'Umra · 15–24 fev',lead:'Jamshid Karimov'},{id:'13',name:'Guruh № 13',sub:'Umra · 1–10 mar',lead:'Akmal Yusupov'}];
const COLORS=['#0B5D4B','#8E44AD','#2C7BE5','#D35400','#16A085','#C0392B','#7F8C8D','#B8901E'];
const NAMES={'12':['Jamshid Karimov|Rahbar','Anvar Toshev','Mavluda Qodirova','Shuhrat Aliyev','Gulnora Saidova','Bahrom Ergashev','Dilnoza Karimova'],'13':['Akmal Yusupov|Rahbar','Rustam Nazarov','Feruza Hakimova','Olim Tursunov','Sevara Mirzayeva']};
let radius=1500,geoWarned=0;
let gid=store.get('gid','12'),gmap=null,gLayer=null,meMk=null,pollT=null,demoT=null,members=[],src='demo',sharing=false,shareWatch=null,sosOn=false;
const myId=store.get('uid',null)||(()=>{const v='u'+Math.random().toString(36).slice(2,9);store.set('uid',v);return v})();
function seedDemo(id){const seed=[...id].reduce((a,c)=>a+c.charCodeAt(0),0);let s=seed;const rnd=()=>(s=(s*9301+49297)%233280)/233280;
 return NAMES[id].map((n,i)=>{const [name,role]=n.split('|'),a=rnd()*Math.PI*2,r=20+rnd()*220,p=ll(Math.cos(a)*r,Math.sin(a)*r,KAABA);return{id:id+'-'+i,name,role:role||'',lat:p[0],lon:p[1],ts:Date.now()-Math.round(rnd()*240e3),sos:false,color:COLORS[i%COLORS.length]}})}
function demoTick(){members.forEach(m=>{const [x,y]=xy(m.lat,m.lon,KAABA);let a=Math.atan2(y,x)+0.04+(Math.random()-.5)*.02,r=Math.max(18,Math.min(260,Math.hypot(x,y)+(Math.random()-.5)*6));const p=ll(Math.cos(a)*r,Math.sin(a)*r,KAABA);m.lat=p[0];m.lon=p[1];if(Math.random()<.5)m.ts=Date.now()});drawMembers()}
const ini=n=>n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();
const ago=ts=>{const s=Math.round((Date.now()-ts)/1000);return s<45?'hozir':s<3600?Math.round(s/60)+' daq oldin':Math.round(s/3600)+' soat oldin'};
const fmtD=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(1).replace('.',',')+' km';
const dist=(a,b)=>{const [x,y]=xy(b[0],b[1],a);return Math.hypot(x,y)};
function myPos(){return G.me||store.get('mypos',null)}
function drawGroupSel(){$('#gsel').innerHTML=GROUPS.map(g=>`<button data-g="${g.id}" class="${g.id===gid?'on':''}" title="${esc(g.sub||'')}">${esc(g.name)}</button>`).join('')}
const DURS=[['1 soat',1],['8 soat',8],['24 soat',24],['Safar oxirigacha',240]];let durH=store.get('durH',8),shareUntil=store.get('shareUntil',0);
function drawDurs(){$('#durs').innerHTML=DURS.map(([n,h])=>`<button type="button" data-h="${h}" class="${h===durH?'on':''}">${n}</button>`).join('')}
function liveTxt(){const p=$('#gLive');if(sharing){const d=new Date(shareUntil);p.textContent='Jonli · '+(durH>=240?'safar oxirigacha':d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})+' gacha');p.classList.remove('off');$('#locTxt').textContent='Yoqiq · guruhingiz ko\'radi'}else{p.textContent='Ulashilmayapti';p.classList.add('off')}}
$('#durs').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(!b)return;durH=+b.dataset.h;store.set('durH',durH);if(sharing){shareUntil=Date.now()+durH*36e5;store.set('shareUntil',shareUntil)}drawDurs();liveTxt();if(cyrOn)applyCyr()});
$('#locNote').value=store.get('locNote','');$('#locNote').addEventListener('change',e=>{store.set('locNote',e.target.value.trim());pushMe()});
function drawMembers(){const me=myPos(),ref=me||KAABA,g=GROUPS.find(x=>x.id===gid);
 const list=members.filter(m=>m.id!==myId).map(m=>Object.assign({},m,{d:dist(ref,[m.lat,m.lon])})).sort((a,b)=>(b.sos-a.sos)||(b.role?1:0)-(a.role?1:0)||a.d-b.d);
 $('#mCount').textContent=(list.length+1)+' kishi';
 $('#mems').innerHTML=`<div class="mem" data-me="1"><span class="av" style="background:#2C7BE5">Men</span><div style="flex:1"><b>Siz</b><div class="mut">${me?(sharing?'Joylashuv ulashilmoqda':'Faqat sizga ko\'rinadi'):'Joylashuv noma\'lum'}${sosOn?' · <b style="color:var(--red)">SOS</b>':''}</div></div></div>`+list.map(m=>`<div class="mem" data-m="${esc(m.id)}"><span class="av" style="background:${m.sos?'var(--red)':esc(m.color||'#0B5D4B')}">${m.photo&&/^\/api\/avatar\//.test(m.photo)?`<img src="${esc(m.photo)}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`:esc(ini(m.name))}</span><div style="flex:1"><b>${esc(m.name)}</b>${m.role?` <span class="tag">${esc(m.role)}</span>`:''}<div class="mut">${m.sos?'<b style="color:var(--red)">SOS — yordam so\'ramoqda</b> · ':''}${fmtD(m.d)} ${me?'sizdan':'Ka\'badan'} · ${ago(m.ts)}</div></div><span class="mut">›</span></div>`).join('');
 $('#gSrc').textContent=src==='server'?'● Server · jonli':'Demo rejim';
 if(gmap&&window.L){gLayer.clearLayers();list.forEach(m=>{L.marker([m.lat,m.lon],{icon:L.divIcon({className:'',iconSize:[34,34],iconAnchor:[17,17],html:`<div class="mk ${m.sos?'sos':''}" style="background:${m.sos?'#C0392B':esc(m.color||'#0B5D4B')}">${esc(ini(m.name))}</div>`})}).bindTooltip(`${esc(m.name)}${m.role?' ('+esc(m.role)+')':''} · ${ago(m.ts)}`,{direction:'top',offset:[0,-16]}).addTo(gLayer).on('click',()=>{})._mid=m.id});
  if(me){if(!meMk)meMk=L.marker(me,{zIndexOffset:900,icon:L.divIcon({className:'',iconSize:[34,34],iconAnchor:[17,17],html:'<div class="mk" style="background:#2C7BE5">Men</div>'})}).bindTooltip('Siz').addTo(gmap);else meMk.setLatLng(me);meMk.getElement()&&meMk.getElement().firstChild.classList.toggle('sos',sosOn)}}
 if(cyrOn)applyCyr()}
function initMap(){if(gmap||!window.L){if(!window.L)$('#gmap').innerHTML='<p style="padding:20px" class="mut">Xarita kutubxonasi yuklanmadi (internet kerak). A\'zolar ro\'yxati quyida.</p>';return}
 gmap=L.map('gmap',{zoomControl:false,attributionControl:true}).setView(KAABA,17);L.control.zoom({position:'bottomright'}).addTo(gmap);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(gmap);
 L.circle(KAABA,{radius:190,color:'#C9A227',weight:2,dashArray:'6 6',fillColor:'#C9A227',fillOpacity:.06}).bindTooltip('Masjidul Harom (taxminiy chegara)').addTo(gmap);
 L.marker(KAABA,{icon:L.divIcon({className:'',iconSize:[22,22],iconAnchor:[11,11],html:'<div style="width:22px;height:22px;background:#141414;border:3px solid #E3B341;border-radius:3px"></div>'})}).bindTooltip("Ka'ba",{permanent:false}).addTo(gmap);
 gLayer=L.layerGroup().addTo(gmap)}
async function loadGroup(){try{const j=await api('/api/groups/'+gid);if(!Array.isArray(j.members))throw 0;if(j.settings&&j.settings.radius)radius=j.settings.radius;checkGeo();const mine=j.members.find(m=>m.id===myId);if(mine&&mine.ack&&sosOn){sosOn=false;toast('Rahbaringiz SOS ni ko\'rdi — yordam yo\'lda');pushMe()}
  if(j.members.some(m=>m.id!==myId)){src='server';members=j.members.map((m,i)=>Object.assign({color:COLORS[i%COLORS.length]},m));clearInterval(demoT);demoT=null;drawMembers();return}throw 0}
 catch(e){if(src!=='demo'||!members.length){src='demo';members=seedDemo(gid)}if(!demoT)demoT=setInterval(demoTick,3000);drawMembers()}}
function fitAll(){if(!gmap)return;const pts=members.map(m=>[m.lat,m.lon]);const me=myPos();if(me)pts.push(me);if(pts.length)gmap.fitBounds(pts,{padding:[30,30],maxZoom:18})}
async function pushMe(){const me=myPos();if(!me||!sharing)return;try{await api('/api/groups/'+gid+'/location',{method:'POST',body:JSON.stringify({id:myId,name:store.get('myname','Abdulla Rasulov'),lat:me[0],lon:me[1],sos:sosOn,note:store.get('locNote','')})})}catch(e){}}
function demoMe(){const p=ll(-34,22,KAABA);G.me=p;store.set('mypos',p)}
function setShare(on){sharing=on;$('#loc').setAttribute('aria-checked',on);if(on){shareUntil=Date.now()+durH*36e5;store.set('shareUntil',shareUntil)}setTimeout(liveTxt,0);
 if(on){$('#locTxt').textContent='Yoqiq · guruhingiz ko\'radi, 24 soatdan keyin o\'chadi';
  if('geolocation' in navigator){try{shareWatch=navigator.geolocation.watchPosition(p=>{G.me=[p.coords.latitude,p.coords.longitude];store.set('mypos',G.me);drawMembers();pushMe()},()=>{if(!myPos())demoMe();$('#locTxt').textContent='GPS ruxsati yo\'q — demo joylashuv ishlatilmoqda';drawMembers()},{enableHighAccuracy:true,maximumAge:5000,timeout:20000})}catch(e){demoMe()}}else demoMe();
  pushMe();checkGeo()}
 else{$('#locTxt').textContent='O\'chiq · faqat roziligingiz bilan';if(shareWatch!=null){try{navigator.geolocation.clearWatch(shareWatch)}catch(e){}shareWatch=null}}
 drawMembers();if(cyrOn)applyCyr()}
function checkGeo(){const me=myPos(),w=$('#geoWarn');if(!me||!sharing){w.hidden=true;return}const d=dist(KAABA,me);
 if(d>radius){w.hidden=false;w.innerHTML=`<b>Guruh hududidan uzoqlashdingiz</b><div class="mut">Masjidul Haromdan ${fmtD(d)} · ruxsat etilgan hudud ${fmtD(radius)}. Rahbaringiz buni ko'radi. Adashgan bo'lsangiz — SOS.</div>`;if(Date.now()-geoWarned>600000){geoWarned=Date.now();toast('Guruh hududidan uzoqlashdingiz');try{navigator.vibrate&&navigator.vibrate([150,80,150])}catch(e){}}}else w.hidden=true;if(cyrOn)applyCyr()}
function inviteUrl(id){return location.origin+location.pathname+'?join='+encodeURIComponent(id)}
function showQR(id){const u=inviteUrl(id);$('#qrUrl').textContent=u;$('#qrT').textContent=(GROUPS.find(g=>g.id===id)||{name:'Guruh'}).name+' — taklif';
 try{const q=qrcode(0,'M');q.addData(u);q.make();$('#qrBox').innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true});const s=$('#qrBox svg');if(s){s.style.width='min(60vw,240px)';s.style.height='auto'}}catch(e){$('#qrBox').textContent='QR yaratib bo\'lmadi'}
 $('#qrDlg').classList.add('on')}
$('#qrClose').onclick=()=>$('#qrDlg').classList.remove('on');
$('#qrCopy').onclick=()=>navigator.clipboard?.writeText($('#qrUrl').textContent).then(()=>toast('Havola nusxalandi'),()=>toast('Nusxa olib bo\'lmadi'));
$('#gInv').onclick=()=>showQR(gid);
function handleJoin(){let id=null;try{id=new URLSearchParams(location.search).get('join')}catch(e){}if(!id||!/^[\w-]{1,32}$/.test(id))return;
 if(!GROUPS.some(g=>g.id===id))GROUPS.push({id,name:'Guruh № '+id,sub:'Taklif orqali',lead:''});
 $('#joinB').textContent=`Siz «${(GROUPS.find(g=>g.id===id)).name}» guruhiga taklif qilindingiz.`;$('#joinName').value=store.get('myname','');$('#joinDlg').classList.add('on');setTimeout(()=>$('#joinName').focus(),50);
 const clean=()=>{try{history.replaceState(null,'',location.pathname+'#guruh')}catch(e){}};
 $('#joinNo').onclick=()=>{$('#joinDlg').classList.remove('on');clean()};
 $('#joinOk').onclick=()=>{const n=$('#joinName').value.trim();if(!n){$('#joinName').focus();return}store.set('myname',n);gid=id;store.set('gid',id);syncGroup();members=[];src='';$('#joinDlg').classList.remove('on');clean();location.hash='guruh';route();setShare(true);toast(`${n}, guruhga qo'shildingiz`)}}
function doSOS(){ask('SOS yuborilsinmi?','Guruh rahbari va oilangizga «Adashib qoldim» xabari joylashuvingiz bilan yuboriladi. Joylashuv ulashish avtomatik yoqiladi.',()=>{sosOn=true;if(!sharing)setShare(true);if(!myPos())demoMe();pushMe();drawMembers();toast(src==='server'?'SOS rahbaringizga yuborildi':'Demo: SOS yuborildi deb ko\'rsatildi');if(location.hash!=='#guruh')location.hash='guruh'})}
$('#gsel').addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(!b)return;gid=b.dataset.g;store.set('gid',gid);syncGroup();members=[];src='';drawGroupSel();loadGroup().then(fitAll);loadMsgs()});
$('#mems').addEventListener('click',e=>{const r=e.target.closest('[data-m],[data-me]');if(!r||!gmap)return;let p;if(r.dataset.me)p=myPos();else{const m=members.find(x=>x.id===r.dataset.m);p=m&&[m.lat,m.lon];gLayer.eachLayer(l=>{if(l._mid===r.dataset.m)setTimeout(()=>l.openTooltip(),400)})}if(p){gmap.flyTo(p,18);$('#gmap').scrollIntoView({behavior:'smooth',block:'center'})}else toast('Joylashuv noma\'lum')});
$('#gFit').onclick=fitAll;
$('#gMe').onclick=()=>{if(!myPos()){setShare(true)}const p=myPos();if(p&&gmap)gmap.flyTo(p,18)};
$('#loc').onclick=()=>setShare(!sharing);
$('#sos').onclick=doSOS;
/* Guruh xabarlari: rasm, ism, rol, qayerdaligi; tasdiqlangan a'zolar ham yozadi */
const NABAWI=[24.4672,39.6112];
const ROLE_LBL=m=>m.role==='turfirma'?`Turfirma${m.org?' · '+m.org:''}`:m.role==='rahbar'?'Guruh rahbari':'A\'zo';
const MS=(()=>{const t=Date.now(),p=(dx,dy)=>ll(dx,dy,KAABA);return[
 {from:'Nur Safar',role:'turfirma',org:'Nur Safar',text:'Barcha pasportlar rahbarda. Savollar bo\'lsa, qo\'ng\'iroq qiling.',ts:t-15*3600e3,demo:1},
 {from:'Jamshid Karimov',role:'rahbar',text:'Ertaga soat 09:00 da Madinaga avtobus jo\'naydi. Avtobus № 3.',ts:t-9*3600e3,lat:p(-60,-120)[0],lon:p(-60,-120)[1],demo:1},
 {from:'Mavluda Qodirova',role:'ziyoratchi',text:'Men 1-darvoza oldidaman, kimdir yo\'qolgan bo\'lsa shu yerga keling.',ts:t-50*60e3,lat:p(-80,-20)[0],lon:p(-80,-20)[1],demo:1},
 {from:'Jamshid Karimov',role:'rahbar',text:'Bomdoddan keyin 1-darvoza oldida yig\'ilamiz. Ehrom kiyimlaringizni tayyorlab qo\'ying.',ts:t-25*60e3,lat:p(-75,-25)[0],lon:p(-75,-25)[1],demo:1}]})();
let meU=null,gMsgs=MS,tmpMk=null;
function placeOf(m){if(m.lat==null)return'';const a=dist(KAABA,[m.lat,m.lon]),b=dist(NABAWI,[m.lat,m.lon]),near=a<=b?['Masjidul Haromdan',a]:['Masjidun Nabaviydan',b];
 const me=myPos();return `${near[1]<5000?`${near[0]} ${fmtD(near[1])}`:''}${me&&dist(me,[m.lat,m.lon])<20000?`${near[1]<5000?' · ':''}sizdan ${fmtD(dist(me,[m.lat,m.lon]))}`:''}`}
const tLbl=ts=>{const d=new Date(ts),n=new Date(),hm=d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});return d.toDateString()===n.toDateString()?hm:(n-d<2*864e5?'Kecha '+hm:d.toLocaleDateString('ru-RU')+' '+hm)};
function drawMsgs(list){gMsgs=list;const box=$('#msgs'),atEnd=box.scrollHeight-box.scrollTop-box.clientHeight<60;
 box.innerHTML=list.map(m=>{const mine=meU&&m.uid===meU.id,pl=placeOf(m);return`<div class="gm${mine?' mine':''}">${ZA.avatar(m.from,m.photo,m.role,44)}<div class="gmb"><div class="gmh"><b>${esc(mine?'Siz':m.from)}</b><span class="gmr ${esc(m.role||'')}">${esc(ROLE_LBL(m))}</span><small>${tLbl(m.ts)}</small></div><div class="gmt">${esc(m.text)}</div>${pl?`<button type="button" class="gmp" data-mloc="${m.lat},${m.lon}" data-mname="${esc(m.from)}">${ico('pin',16)} ${esc(pl)}</button>`:''}</div></div>`}).join('')||'<p class="mut">Hozircha xabar yo\'q.</p>';
 if(cyrOn)applyCyr();if(atEnd||!box.dataset.init){box.dataset.init=1;const go=()=>{box.scrollTop=box.scrollHeight};go();requestAnimationFrame(go);setTimeout(go,300)}}
let seenMsg=store.get('seenMsg',0);
async function loadMsgs(){try{const j=await api('/api/groups/'+gid+'/messages');const list=j.messages||[];if(!list.length){drawMsgs(MS);return}
 const last=list[list.length-1];if(last.ts>seenMsg&&seenMsg&&!(meU&&last.uid===meU.id))toast(`${last.from}: ${last.text.slice(0,60)}`);seenMsg=last.ts;store.set('seenMsg',last.ts);
 drawMsgs(list.map(m=>Object.assign({role:'turfirma'},m)))}catch(e){drawMsgs(MS)}}
function drawComposer(){const ok=meU&&meU.role==='ziyoratchi';$('#gmF').hidden=!ok;
 $('#gmHint').innerHTML=ok?`Xabaringiz ${meU.photo?'rasmingiz':'ismingiz'} va joylashuvingiz (ulashilgan bo'lsa) bilan ko'rinadi.${meU.photo?'':' <a href="#profil">Rasm qo\'yish</a>'}`:meU?`Siz ${esc(meU.roleName)} sifatida kirgansiz — guruhga ziyoratchi ilovasidan yoziladi.`:'Guruhga yozish uchun <a href="#profil">Profilim</a> orqali kiring (Telegram bilan, 1 daqiqa).';if(cyrOn)applyCyr()}
async function refreshMe(){if(!ZA.token()){meU=null;drawComposer();return}const m=await ZA.me();meU=m&&m.user?m.user:null;if(meU&&meU.role==='ziyoratchi'&&meU.groupId!==gid)syncGroup();drawComposer()}
$('#gmF').addEventListener('submit',async e=>{e.preventDefault();const t=$('#gmQ').value.trim();if(!t)return;const b=$('#gmF button');b.disabled=true;
 try{if(sharing)await pushMe();await api('/api/groups/'+gid+'/messages',{method:'POST',body:JSON.stringify({text:t})});$('#gmQ').value='';$('#msgs').dataset.init='';await loadMsgs()}
 catch(x){toast(x.message==='401'?'Avval Profilim orqali kiring':x.message==='429'?'Juda tez yozyapsiz, biroz kuting':'Xabar yuborilmadi — internetni tekshiring')}b.disabled=false});
$('#msgs').addEventListener('click',e=>{const b=e.target.closest('[data-mloc]');if(!b||!gmap||!window.L)return;const [la,lo]=b.dataset.mloc.split(',').map(Number);
 if(tmpMk)tmpMk.remove();tmpMk=L.marker([la,lo],{icon:L.divIcon({className:'',iconSize:[36,36],iconAnchor:[18,18],html:`<div class="mk" style="background:#C9A227">${esc(ini(b.dataset.mname))}</div>`})}).bindTooltip(b.dataset.mname,{permanent:true,direction:'top',offset:[0,-16]}).addTo(gmap);
 gmap.flyTo([la,lo],18);$('#gmap').scrollIntoView({behavior:'smooth',block:'center'})});
drawMsgs(MS);

hooks.guruh={enter(){refreshMe();drawGroupSel();drawDurs();liveTxt();initMap();setTimeout(()=>{gmap&&gmap.invalidateSize();loadGroup().then(()=>{if(!hooks.guruh.fitted){fitAll();hooks.guruh.fitted=1}})},60);clearInterval(pollT);loadMsgs();pollT=setInterval(()=>{if(sharing&&Date.now()>shareUntil){setShare(false);toast('Joylashuv ulashish muddati tugadi')}loadGroup();pushMe();loadMsgs()},5000)},leave(){clearInterval(pollT);pollT=null}};

/* courses + quiz */
const CO=[['U','Umra: boshidan oxirigacha','6 dars · 35 daqiqa',60],['E','Ehrom va uning taqiqlari','3 dars · 15 daqiqa',100],['H','Haj amallari','9 dars · 1 soat',0],['S','Safar odobi va xavfsizlik','4 dars · 20 daqiqa',25]];
$('#courses').innerHTML=CO.map(([i,t,s,p])=>`<div class="card course"><span class="ic">${i}</span><div style="flex:1"><b>${t}</b><div class="mut">${s}</div><div class="bar" style="margin-top:8px"><i style="width:${p}%"></i></div></div></div>`).join('')+'<p class="note">Kurslar va progress — namuna.</p>';
const QZ=[["Tavof necha aylanadan iborat?",['5','7','9'],1],["Sa'y qayerdan boshlanadi?",['Marvadan','Safodan','Zamzamdan'],1],["Tavof paytida Ka'ba qaysi tomonda bo'ladi?",["O'ng tomonda","Chap tomonda","Orqada"],1]];
let qi=0,qs=0;function drawQ(){if(qi>=QZ.length){$('#quiz').innerHTML=`<b>Natija: ${qs} / ${QZ.length}</b><p class="mut">${qs===QZ.length?'Ajoyib! Siz tayyorsiz.':'Darslarni yana bir bor ko\'rib chiqing.'}</p><button class="btn" id="qAgain">Qayta topshirish</button>`;$('#qAgain').onclick=()=>{qi=0;qs=0;$('#qScore').textContent='0 / 3';drawQ()};if(cyrOn)applyCyr();return}
const [q,a]=QZ[qi];$('#quiz').innerHTML=`<b>${qi+1}. ${q}</b>${a.map((x,j)=>`<button data-a="${j}">${x}</button>`).join('')}`;if(cyrOn)applyCyr()}
$('#quiz').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const ok=+b.dataset.a===QZ[qi][2];b.classList.add(ok?'ok':'no');$$('#quiz [data-a]').forEach(x=>{x.disabled=true;if(+x.dataset.a===QZ[qi][2])x.classList.add('ok')});if(ok)qs++;$('#qScore').textContent=`${qs} / 3`;setTimeout(()=>{qi++;drawQ()},900)});

/* family */
const TL=[['Toshkentdan jo\'nadi','15-fev, 03:20',1],['Jiddaga yetib keldi','15-fev, 07:05',1],['Makkadagi mehmonxonaga joylashdi','15-fev, 11:30',1],['Umra amallari bajarildi','',0],['Madinaga jo\'nadi','',0],['Toshkentga qaytish reysi','24-fev, 22:10 · kutib olish eslatmasi',0]];
$('#tl').innerHTML=TL.map(([t,s,d])=>`<li class="${d?'d':''}"><b>${t}</b><div class="mut">${s||'Kutilmoqda'}</div></li>`).join('');
let om=store.get('omonat',[{t:'Onam — sog\'lik va uzoq umr uchun',d:false},{t:'Qo\'shnimiz Karim aka — farzand uchun',d:false}]);
function drawO(){$('#omonat').innerHTML=om.map((o,i)=>`<label class="chk"><input type="checkbox" data-o="${i}" ${o.d?'checked':''}><span style="flex:1;${o.d?'text-decoration:line-through;color:var(--mut)':''}">${esc(o.t)}</span><button type="button" class="ib" style="color:var(--mut);border-color:var(--line)" data-x="${i}" aria-label="O'chirish">✕</button></label>`).join('')||'<p class="mut">Hali yozuv yo\'q</p>';if(cyrOn)applyCyr()}
$('#duaForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#duaNew').value.trim();if(!v)return;om.push({t:v,d:false});store.set('omonat',om);$('#duaNew').value='';drawO()});
$('#omonat').addEventListener('click',e=>{const x=e.target.closest('[data-x]');if(x){e.preventDefault();om.splice(+x.dataset.x,1);store.set('omonat',om);drawO()}});
$('#omonat').addEventListener('change',e=>{const c=e.target.closest('[data-o]');if(c){om[+c.dataset.o].d=c.checked;store.set('omonat',om);drawO()}});
const AG=[['Nur Safar','Litsenziya faol',1],['Barakat Travel','Litsenziya faol',1],['Tez Umra Tour','Reestrda topilmadi — ehtiyot bo\'ling',0]];
$('#agForm').addEventListener('submit',e=>{e.preventDefault();const q=$('#agQ').value.trim().toLowerCase();if(!q)return;const r=AG.filter(a=>a[0].toLowerCase().includes(q));
$('#agRes').innerHTML=(r.length?r:[[$('#agQ').value.trim(),'Reestrda topilmadi — to\'lovdan oldin tekshiring',0]]).map(([n,s,ok])=>`<div class="row" style="padding:10px;border-radius:12px;background:${ok?'color-mix(in srgb,var(--em) 12%,var(--card))':'color-mix(in srgb,var(--red) 12%,var(--card))'}"><b style="flex:1">${esc(n)}</b><span>${s}</span></div>`).join('');if(cyrOn)applyCyr()});
function calcJ(){const g=+$('#jGoal').value||0,h=+$('#jHave').value||0,m=Math.max(1,+$('#jMon').value||1);$('#jOut').textContent=Math.max(0,Math.ceil((g-h)/m)).toLocaleString('ru-RU').replace(/,/g,' ')+' so\'m'}
['#jGoal','#jHave','#jMon'].forEach(s=>$(s).addEventListener('input',calcJ));
const PR=['Pasport amal qilish muddatini tekshirish','Viza holati (turfirma orqali)','Talab qilinadigan emlashlar — rasmiy ro\'yxatdan','Tibbiy sug\'urta','Doimiy ichadigan dorilar va retsept','Ehrom kiyimi va qulay oyoq kiyim','Telefon, quvvatlagich, powerbank','Ziyorat AI oflayn kontentini yuklab olish'];
let pr=store.get('prep',[]);
function drawP(){$('#prep').innerHTML=PR.map((p,i)=>`<label class="chk"><input type="checkbox" data-p="${i}" ${pr.includes(i)?'checked':''}><span>${p}</span></label>`).join('');if(cyrOn)applyCyr()}
$('#prep').addEventListener('change',e=>{const i=+e.target.dataset.p;pr=e.target.checked?[...pr,i]:pr.filter(x=>x!==i);store.set('prep',pr)});

/* Namoz vaqtlari (Umm al-Qura usuli: bomdod 18,5°, xufton shomdan 90 daqiqa keyin) */
function prayTimes(date,lat,lng,tz){const R=Math.PI/180,sin=d=>Math.sin(d*R),cos=d=>Math.cos(d*R),tan=d=>Math.tan(d*R),asin=x=>Math.asin(x)/R,acos=x=>Math.acos(x)/R,atan2=(y,x)=>Math.atan2(y,x)/R,acot=x=>Math.atan(1/x)/R;
 const fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
 const y=date.getFullYear(),m=date.getMonth()+1,d=date.getDate();
 let Y=y,M=m;if(M<=2){Y-=1;M+=12}const A=Math.floor(Y/100),B=2-A+Math.floor(A/4);
 const jd=Math.floor(365.25*(Y+4716))+Math.floor(30.6001*(M+1))+d+B-1524.5-lng/(15*24);
 const sun=t=>{const D=jd+t-2451545,g=fix(357.529+0.98560028*D,360),q=fix(280.459+0.98564736*D,360),L=fix(q+1.915*sin(g)+0.020*sin(2*g),360),e=23.439-0.00000036*D,RA=atan2(cos(e)*sin(L),cos(L))/15,eqt=q/15-fix(RA,24),decl=asin(sin(e)*sin(L));return{decl,eqt}};
 const noon=t=>fix(12-sun(t).eqt,24);
 const ang=(a,t,ccw)=>{const dc=sun(t).decl,n=noon(t),v=acos((-sin(a)-sin(dc)*sin(lat))/(cos(dc)*cos(lat)))/15;return n+(ccw?-v:v)};
 const asrA=t=>{const dc=sun(t).decl;return -acot(1+tan(Math.abs(lat-dc)))};
 const base={fajr:5/24,sunrise:6/24,dhuhr:12/24,asr:13/24,maghrib:18/24};
 const r={fajr:ang(18.5,base.fajr,1),sunrise:ang(0.833,base.sunrise,1),dhuhr:noon(base.dhuhr),asr:ang(asrA(base.asr),base.asr),maghrib:ang(0.833,base.maghrib)};
 const adj=h=>h+tz-lng/15;const o={};for(const k in r)o[k]=adj(r[k]);o.dhuhr+=1/60;o.isha=o.maghrib+1.5;return o}
const hm=h=>{h=(h+24)%24;let H=Math.floor(h),M=Math.round((h-H)*60);if(M===60){H=(H+1)%24;M=0}return String(H).padStart(2,'0')+':'+String(M).padStart(2,'0')};

const HOTELS={Makka:{name:'Al Safwa Tower (namuna)',lat:21.4189,lon:39.8256,tz:3},Madina:{name:'Madina mehmonxonasi (namuna)',lat:24.4700,lon:39.6090,tz:3}};
let hotel=store.get('hotel',Object.assign({city:'Makka'},HOTELS.Makka));
const PN=[['fajr','Bomdod'],['sunrise','Quyosh'],['dhuhr','Peshin'],['asr','Asr'],['maghrib','Shom'],['isha','Xufton']];
function drawPT(){const now=new Date(),t=prayTimes(now,hotel.lat,hotel.lon,3);
 const loc=(now.getUTCHours()+3+now.getUTCMinutes()/60+now.getUTCSeconds()/3600+24)%24;
 let ni=PN.findIndex(([k])=>t[k]>loc);const wrap=ni<0;if(wrap)ni=0;
 const nk=PN[ni][0],next=t[nk]+(wrap?24:0),prev=ni>0&&!wrap?t[PN[ni-1][0]]:t.isha-(wrap?0:24);
 const frac=Math.max(0,Math.min(1,(loc-prev)/(next-prev))),left=next-loc,lh=Math.floor(left),lm=Math.floor((left-lh)*60);
 const a=Math.PI*(1-frac),cx=100+80*Math.cos(a),cy=100-80*Math.sin(a);
 $('#ptCity').textContent=`${hotel.city} vaqti · Umm al-Qura`;
 $('#pt').innerHTML=`<svg class="msq" viewBox="0 0 400 90" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="currentColor" d="M0 90V70h40V40l6-10 6 10v30h30V55c0-14 12-24 24-28 12 4 24 14 24 28v15h20V30l7-12 7 12v40h26V50c0-22 18-36 40-44 22 8 40 22 40 44v20h26V30l7-12 7 12v40h20V55c0-14 12-24 24-28 12 4 24 14 24 28v15h30V40l6-10 6 10v30h40v20z"/></svg>
 <svg class="arc" viewBox="0 0 200 112" aria-hidden="true"><path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="var(--line)" stroke-width="8" stroke-linecap="round"/><path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="url(#ptg)" stroke-width="8" stroke-linecap="round" pathLength="100" stroke-dasharray="${(frac*100).toFixed(1)} 200"/><defs><linearGradient id="ptg"><stop offset="0" stop-color="#0B5D4B"/><stop offset="1" stop-color="#C9A227"/></linearGradient></defs><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="7" fill="#C9A227" stroke="#fff" stroke-width="3"/></svg>
 <div class="ptn"><span class="mut">Keyingi: <b style="display:inline;font:inherit;color:inherit;font-weight:700">${PN[ni][1]}</b></span><b>${hm(t[nk])}</b><span class="tag">${lh?lh+' soat ':''}${lm} daqiqa qoldi</span></div>
 <div class="ptl">${PN.map(([k,n],i)=>`<div class="${i===ni?'nx':(!wrap&&i<ni?'past':'')}"><i></i>${n}<b>${hm(t[k])}</b></div>`).join('')}</div>`;if(cyrOn)applyCyr()}
setInterval(drawPT,60000);

/* Joylar: ilova ichidagi xarita — mehmonxona, toifalar, piyoda yo'l, taksi kartasi */
Object.assign(I,{
mosque:'<path d="M4 21V12h16v9M2 21h20M12 3c3.5 2 6 4.5 6 9H6c0-4.5 2.5-7 6-9zM12 3V1M10 21v-3a2 2 0 014 0v3"/>',
market:'<path d="M3 9l2-5h14l2 5M3 9h18v1.5a3 3 0 01-6 0 3 3 0 01-6 0 3 3 0 01-6 0zM5 13v8h14v-8M10 21v-5h4v5"/>',
bag:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 016 0v2"/>',
museum:'<path d="M3 21h18M12 3l9 5H3zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M4 18h16"/>',
pharm:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8"/>',
food:'<path d="M7 3v8a2 2 0 002 0V3M8 11v10M17 3c-2 0-3 3-3 6s1 4 3 4v8"/>',
money:'<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 10v4M18 10v4"/>',
hosp:'<path d="M4 21V5a2 2 0 012-2h12a2 2 0 012 2v16M2 21h20M12 7v6M9 10h6M9 21v-4h6v4"/>',
gold:'<circle cx="12" cy="15" r="6"/><path d="M9 3h6l2 3-5 3-5-3z"/>',
bed:'<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
kaaba:'<path d="M4 7l8-3 8 3v11l-8 3-8-3zM4 7l8 3 8-3M12 10v11M4 11l8 3 8-3"/>',
taxi:'<path d="M5 17h14v-5l-2-5H7l-2 5zM5 12h14M7 17v2M17 17v2M9 4h6l1 3H8z"/><circle cx="8" cy="14.5" r="1"/><circle cx="16" cy="14.5" r="1"/>',
walk:'<circle cx="13" cy="4" r="2"/><path d="M10 22l2-7 3 3v6M9 13l1-5 4 1 2 4M10 8l-3 2-1 4"/>',
gps:'<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="8"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>'});

const HARAM={Makka:{n:'Masjidul Harom',ar:'المسجد الحرام',p:[21.4225,39.8262],i:'kaaba'},Madina:{n:'Masjidun Nabaviy',ar:'المسجد النبوي',p:[24.4672,39.6112],i:'mosque'}};
const CITY_AR={Makka:'مكة المكرمة',Madina:'المدينة المنورة'};
// [kalit, nom, rang, ikonka, Overpass filtrlari, radius]
const JC=[['muhim','Muhim',  '#0B5D4B','star'],
 ['masjid','Masjidlar','#138D75','mosque',['["amenity"="place_of_worship"]["religion"="muslim"]'],1500],
 ['bozor','Bozorlar','#D35400','market',['["amenity"="marketplace"]','["shop"="mall"]'],6000],
 ['dokon',"Do'konlar",'#AF601A','bag',['["shop"~"^(supermarket|convenience|clothes|gift|department_store)$"]'],1200],
 ['tarix','Tarixiy joy va muzey','#7D3C98','museum',['["tourism"="museum"]','["historic"]','["tourism"="attraction"]'],10000],
 ['tilla','Tilla bozori','#B7950B','gold',['["shop"="jewelry"]'],4000],
 ['dori','Dorixona','#C0392B','pharm',['["amenity"="pharmacy"]'],2500],
 ['taom','Oshxona','#2471A3','food',['["amenity"~"^(restaurant|fast_food)$"]'],1000],
 ['valyuta','Pul almashtirish','#1E8449','money',['["amenity"~"^(bureau_de_change|atm)$"]'],2500],
 ['shifo','Shifoxona','#922B21','hosp',['["amenity"~"^(hospital|clinic)$"]'],6000]];
const ZJ={Makka:[['Masjidul Harom','Ka\'ba joylashgan masjid; tavof va sa\'y shu yerda.',21.4225,39.8262],['Jabal an-Nur (Hiro g\'ori)','Payg\'ambarimizga ilk vahiy nozil bo\'lgan g\'or joylashgan tog\'.',21.4576,39.8613],['Savr g\'ori','Hijrat chog\'ida Payg\'ambarimiz va Abu Bakr yashiringan g\'or.',21.3777,39.8504],['Arafot (Jabal ar-Rahma)','Haj kuni (9-Zulhijja) vuquf qilinadigan maydon.',21.3549,39.9842],['Mino','Haj kunlarida tunaladigan va jamarotlar joylashgan vodiy.',21.4133,39.8933],['Muzdalifa','Arafotdan keyin tunaladigan joy.',21.3833,39.9367]],
Madina:[['Masjidun Nabaviy','Payg\'ambarimiz masjidi va Ravzai sharif. Ravzaga kirish vaqti oldindan belgilanadi — vaqtingizni pastda saqlang.',24.4672,39.6112],['Qubo masjidi','Islomdagi birinchi masjid.',24.4393,39.6173],['Qiblatayn masjidi','Qibla yo\'nalishi o\'zgargan masjid.',24.4840,39.5790],['Uhud tog\'i','Uhud jangi bo\'lib o\'tgan joy va shahidlar qabristoni.',24.5020,39.6120],['Jannatul Baqi\'','Madinaning tarixiy qabristoni.',24.4672,39.6160]]};
const MEET={Makka:['Guruh uchrashuv nuqtasi','1-darvoza (Qirol Abdulaziz) · namuna',21.4219,39.8247],Madina:['Guruh uchrashuv nuqtasi','25-darvoza · namuna',24.4682,39.6098]};
if(!hotel.nameAr)hotel.nameAr='';
let jmap=null,jLayer=null,jRoute=null,jMe=null,jHotelMk=null,jcat='muhim',jPos=null,jPick=false,jSel=null,jWatch=null;const jCache={};
const jIcon=(c,i,big)=>L.divIcon({className:'',iconSize:big?[44,44]:[34,34],iconAnchor:big?[22,22]:[17,17],html:`<div class="jmk${big?' big':''}" style="background:${c}">${ico(i,big?22:17)}</div>`});
const walkMin=m=>Math.max(1,Math.round(m/75));
const isSample=()=>!hotel.mine;
$('#jcats').innerHTML=JC.map(([k,n,c,i])=>`<button type="button" data-jc="${k}" style="--c:${c}"><span>${ico(i,22)}</span>${n}</button>`).join('');

function initJ(){if(jmap||!window.L){if(!window.L)$('#jmap').innerHTML='<p style="padding:20px" class="mut">Xarita uchun internet kerak. Ro\'yxat quyida.</p>';return}
 jmap=L.map('jmap',{zoomControl:false,attributionControl:true}).setView([hotel.lat,hotel.lon],15);
 L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(jmap);
 L.control.zoom({position:"bottomright"}).addTo(jmap);jmap.attributionControl.setPrefix("Leaflet");
 jLayer=L.layerGroup().addTo(jmap);
 jmap.on('click',e=>{if(!jPick)return;jPick=false;$('#jmap').classList.remove('pick');setHotel(e.latlng.lat,e.latlng.lng);toast('Mehmonxona xaritada belgilandi')})}
function drawHotelMk(){if(!jmap)return;if(jHotelMk)jHotelMk.remove();jHotelMk=L.marker([hotel.lat,hotel.lon],{icon:jIcon('#C9A227','bed',true),zIndexOffset:900}).addTo(jmap).on('click',()=>select({n:hotel.name,sub:'Mehmonxonam',la:hotel.lat,lo:hotel.lon,c:'#C9A227',i:'bed',hotel:1}))}
function setHotel(la,lo){const city=dist([la,lo],HARAM.Madina.p)<dist([la,lo],HARAM.Makka.p)?'Madina':'Makka';hotel=Object.assign({},hotel,{city,lat:la,lon:lo,mine:true});if(!hotel.name||/namuna/.test(hotel.name))hotel.name='Mehmonxonam';store.set('hotel',hotel);drawHotel();drawHotelMk();jmap&&jmap.setView([la,lo],16);loadCat();drawPT()}

function muhim(){const h=HARAM[hotel.city],m=MEET[hotel.city];return[{n:h.n,sub:h.ar,la:h.p[0],lo:h.p[1],c:'#0B5D4B',i:h.i},{n:m[0],sub:m[1],la:m[2],lo:m[3],c:'#C9A227',i:'users'}].concat(ZJ[hotel.city].slice(1).map(([n,d,la,lo])=>({n,sub:d,la,lo,c:'#7D3C98',i:'star'})))}
// Zaxira: server manbalari ishlamasa (ba'zi hostinglar IP si bloklangan), brauzer Photon'ga o'zi so'raydi
const PHQ={masjid:['mosque',['amenity:place_of_worship']],bozor:['market',['amenity:marketplace','shop:mall']],dokon:['shop',['shop:supermarket','shop:convenience','shop:clothes','shop:gift','shop:department_store']],tarix:['museum',['tourism:museum','historic','tourism:attraction']],tilla:['jewelry',['shop:jewelry']],dori:['pharmacy',['amenity:pharmacy']],taom:['restaurant',['amenity:restaurant','amenity:fast_food']],valyuta:['exchange',['amenity:bureau_de_change','amenity:atm']],shifo:['hospital',['amenity:hospital','amenity:clinic']]};
async function photonDirect(cat,radius){const [q,tags]=PHQ[cat],dLa=radius/110574,dLo=radius/(111320*Math.cos(hotel.lat*Math.PI/180));
 const u=new URL('https://photon.komoot.io/api/');u.searchParams.set('q',q);u.searchParams.set('limit','50');u.searchParams.set('bbox',[hotel.lon-dLo,hotel.lat-dLa,hotel.lon+dLo,hotel.lat+dLa].map(v=>v.toFixed(5)).join(','));tags.forEach(t=>u.searchParams.append('osm_tag',t));
 const r=await fetch(u);if(!r.ok)throw 0;const j=await r.json();return{rows:(j.features||[]).map(f=>({name:f.properties.name||'',en:'',uz:'',lat:f.geometry.coordinates[1],lon:f.geometry.coordinates[0]})).filter(x=>x.name)}}
async function fetchCat(c){const key='j_'+c[0]+hotel.lat.toFixed(3)+hotel.lon.toFixed(3);let rows=jCache[key]||store.get(key,null);if(rows)return rows;
 // Server orqali (kesh + bir nechta Overpass oynasi)
 let j;try{j=await api(`/api/near?cat=${c[0]}&lat=${hotel.lat.toFixed(5)}&lon=${hotel.lon.toFixed(5)}`)}catch(e){j=await photonDirect(c[0],c[5])}
 const seen=new Set();rows=(j.rows||[]).map(e=>({n:e.uz||e.en||e.name,ar:e.name&&(e.en||e.uz)&&e.name!==(e.en||e.uz)&&/[؀-ۿ]/.test(e.name)?e.name:'',la:e.lat,lo:e.lon})).filter(x=>x.n&&x.la&&!seen.has(x.n)&&seen.add(x.n))
  .map(x=>Object.assign(x,{d:dist([hotel.lat,hotel.lon],[x.la,x.lo])})).sort((a,b)=>a.d-b.d).slice(0,25);
 jCache[key]=rows;store.set(key,rows);return rows}
async function loadCat(){const c=JC.find(z=>z[0]===jcat);$$('#jcats button').forEach(b=>b.classList.toggle('on',b.dataset.jc===jcat));$('#jCatName').textContent=c[1];
 let rows;if(jcat==='muhim')rows=muhim().map(x=>Object.assign(x,{d:dist([hotel.lat,hotel.lon],[x.la,x.lo])}));
 else{$('#jlist').innerHTML='<p class="mut">Qidirilmoqda…</p>';try{rows=(await fetchCat(c)).map(x=>Object.assign({},x,{sub:x.ar,c:c[2],i:c[3]}))}catch(e){rows=null}if(jcat!==c[0])return}
 if(jLayer){jLayer.clearLayers();(rows||[]).forEach(x=>L.marker([x.la,x.lo],{icon:jIcon(x.c,x.i)}).addTo(jLayer).on('click',()=>select(x)));
  const pts=(rows||[]).slice(0,jcat==='muhim'?2:12).map(x=>[x.la,x.lo]).concat([[hotel.lat,hotel.lon]]);if(pts.length>1&&!jRoute)jmap.fitBounds(pts,{padding:[40,40],maxZoom:17})}
 $('#jlist').innerHTML=rows&&rows.length?rows.map((x,k)=>`<button class="jrow" data-jr="${k}"><span class="jic" style="background:${x.c}">${ico(x.i,22)}</span><span style="flex:1;text-align:left"><b>${esc(x.n)}</b>${x.sub?`<span class="mut" style="display:block">${esc(x.sub).slice(0,90)}</span>`:''}</span><span class="jd">${fmtD(x.d)}<small>${walkMin(x.d)} daq</small></span></button>`).join('')
  :`<p class="mut">${rows?'Yaqin atrofda topilmadi.':'Hozircha yuklab bo\'lmadi. Birozdan keyin toifani qayta bosing.'}</p>`;
 $('#jlist').rows=rows||[];$('#jNote').textContent=jcat==='muhim'?'':'Ma\'lumot: © OpenStreetMap. Ish vaqtini joyida aniqlang.';if(cyrOn)applyCyr()}

function select(x){jSel=x;if(jmap){jmap.setView([x.la,x.lo],Math.max(jmap.getZoom(),16));}
 $('#jcard').innerHTML=`<div class="card jsel"><div class="row" style="gap:12px;flex-wrap:nowrap"><span class="jic" style="background:${x.c}">${ico(x.i,24)}</span><div style="flex:1"><b style="font-size:1.15em">${esc(x.n)}</b>${x.sub?`<div class="mut">${esc(x.sub).slice(0,120)}</div>`:''}<div class="mut">Mehmonxonadan ${fmtD(dist([hotel.lat,hotel.lon],[x.la,x.lo]))}</div></div></div>
 <div class="row" style="margin-top:12px"><button class="btn" style="flex:1" data-jgo>${ico('walk',20)} Yo'l ko'rsat</button>${x.hotel?`<button class="btn au" style="flex:1" data-taxi>${ico('taxi',20)} Taksiga</button>`:''}</div></div>`;
 $('#jcard').scrollIntoView({block:'nearest',behavior:'smooth'})}

function getPos(){return new Promise(ok=>{if(!('geolocation' in navigator))return ok(null);navigator.geolocation.getCurrentPosition(p=>ok([p.coords.latitude,p.coords.longitude]),()=>ok(null),{enableHighAccuracy:true,timeout:10000,maximumAge:30000})})}
function drawMe(p){if(!jmap||!p)return;if(jMe)jMe.setLatLng(p);else jMe=L.marker(p,{icon:L.divIcon({className:'',iconSize:[22,22],iconAnchor:[11,11],html:'<div class="jme"></div>'}),zIndexOffset:1000}).addTo(jmap)}
const TURN={left:'chapga',right:'o\'ngga','slight left':'biroz chapga','slight right':'biroz o\'ngga','sharp left':'keskin chapga','sharp right':'keskin o\'ngga',straight:'to\'g\'ri',uturn:'orqaga'};
function stepTxt(s){const t=s.maneuver.type,m=s.maneuver.modifier;if(t==='depart')return'Yo\'lga chiqing';if(t==='arrive')return'Yetib keldingiz';if(t==='roundabout'||t==='rotary')return'Aylanma yo\'ldan o\'ting';return m==='straight'||!m?'To\'g\'ri yuring':(TURN[m]||m)[0].toUpperCase()+(TURN[m]||m).slice(1)+' buriling'}
async function routeTo(x){const to=[x.la,x.lo];let from=jPos||await getPos(),note='';
 if(from&&dist(from,to)>40000)from=null;
 if(!from){from=x.hotel?HARAM[hotel.city].p:[hotel.lat,hotel.lon];note=x.hotel?`GPS yoqilmagan — ${HARAM[hotel.city].n}dan hisoblandi.`:'GPS yoqilmagan — mehmonxonadan hisoblandi.'}else{jPos=from;drawMe(from)}
 $('#jroute').innerHTML='<div class="card"><p class="mut" style="margin:0">Yo\'l chizilmoqda…</p></div>';
 let line=[from,to],d=dist(from,to),steps=[];
 try{const r=await fetch(`https://routing.openstreetmap.de/routed-foot/route/v1/foot/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson&steps=true`);if(!r.ok)throw 0;const j=await r.json();const rt=j.routes&&j.routes[0];if(!rt)throw 0;
  line=rt.geometry.coordinates.map(([lo,la])=>[la,lo]);d=rt.distance;steps=rt.legs[0].steps.filter(s=>s.distance>8||s.maneuver.type==='arrive')}catch(e){note+=(note?' ':'')+'Yo\'l tarmog\'i yuklanmadi — to\'g\'ri chiziq ko\'rsatildi.'}
 if(jmap){if(jRoute)jRoute.remove();jRoute=L.layerGroup([L.polyline(line,{color:'#fff',weight:10,opacity:.9}),L.polyline(line,{color:'#0B5D4B',weight:6,dashArray:steps.length?null:'8 10'}),L.marker(to,{icon:jIcon(x.c||'#0B5D4B',x.i||'pin',true)})]).addTo(jmap);jmap.fitBounds(line,{padding:[50,50],maxZoom:18});$('#jmapw').scrollIntoView({block:'start',behavior:'smooth'})}
 $('#jroute').innerHTML=`<div class="card jrt"><div class="row" style="gap:12px;flex-wrap:nowrap"><span class="jic" style="background:#0B5D4B">${ico('walk',24)}</span><div style="flex:1"><div class="mut">${esc(x.n)}gacha</div><b style="font:700 1.5em Lora,serif;display:block">${fmtD(d)} · ${walkMin(d)} daqiqa</b></div><button class="btn gh" data-jclr aria-label="Yo'lni yopish">✕</button></div>
 ${steps.length?`<ol class="jsteps">${steps.slice(0,10).map(s=>`<li><b>${stepTxt(s)}</b>${s.name?` — ${esc(s.name)}`:''}<span class="mut"> ${s.distance>8?fmtD(s.distance):''}</span></li>`).join('')}</ol>`:''}
 ${note?`<p class="note">${esc(note)}</p>`:''}<p class="note">Yashil chiziq bo'ylab yuring. Ko'k nuqta — siz.</p></div>`;
 if('geolocation' in navigator&&!jWatch){try{jWatch=navigator.geolocation.watchPosition(p=>{jPos=[p.coords.latitude,p.coords.longitude];drawMe(jPos)},()=>{},{enableHighAccuracy:true})}catch(e){}}
 if(cyrOn)applyCyr()}

function drawHotel(){$('#hotelCard').innerHTML=`<div class="row" style="gap:12px;flex-wrap:nowrap"><span class="jic" style="background:#C9A227;color:#2A2208">${ico('bed',24)}</span><div style="flex:1"><b style="font-size:1.15em">${esc(hotel.name)}</b>${hotel.nameAr?`<div lang="ar" dir="rtl" style="font-size:1.1em">${esc(hotel.nameAr)}</div>`:''}<div class="mut">${hotel.city} · ${isSample()?'<b style="color:var(--red)">namuna — o\'z mehmonxonangizni biriktiring</b>':'joylashuv biriktirilgan ✓'}</div></div></div>
 <div class="jbtns"><button class="btn" data-jh="gps">${ico('gps',20)} Hozir mehmonxonadaman</button><button class="btn gh" data-jh="pick">${ico('map',20)} Xaritadan belgilash</button></div>
 <details class="jdet"${isSample()?' open':''}><summary>Mehmonxona nomini yozish</summary><label>Nomi (lotincha)<input class="inp" id="hName" value="${esc(hotel.name)}" placeholder="Masalan: Hilton Makkah"></label><label>Arabcha nomi (taksi uchun, mehmonxona kartasidan)<input class="inp" id="hAr" dir="rtl" lang="ar" value="${esc(hotel.nameAr||'')}" placeholder="فندق ..."></label><button class="btn au" data-jh="save" style="width:100%;margin-top:10px">Saqlash</button></details>`;if(cyrOn)applyCyr()}

function openTaxi(){const nm=hotel.nameAr||hotel.name,city=CITY_AR[hotel.city];const phrase=`من فضلك، خذني إلى ${nm}، ${city}`;
 $('#taxiBody').innerHTML=`<div class="ar" lang="ar" dir="rtl">من فضلك خذني إلى هذا الفندق</div><div class="mut" style="color:#555">Iltimos, meni shu mehmonxonaga olib boring</div>
 <div class="tx-name" lang="ar" dir="rtl">${esc(nm)}</div>${hotel.nameAr?`<div style="font-weight:700">${esc(hotel.name)}</div>`:''}<div lang="ar" dir="rtl" style="font-size:1.2em">${city}</div>
 <button class="btn au tx-say" data-say="${esc(phrase)}">▶ Haydovchiga eshittirish</button>
 <div class="tx-qr"><div id="taxiQr"></div><small>Haydovchi o'z telefoni kamerasi bilan skanerlasa, xaritasida yo'l ochiladi<br><span lang="ar" dir="rtl">امسح الرمز لفتح الموقع على الخريطة</span></small></div>
 <div class="mut" style="color:#555;font-size:13px">${hotel.lat.toFixed(5)}, ${hotel.lon.toFixed(5)}</div>
 ${isSample()?'<p style="color:#C0392B;font-weight:700;margin:6px 0 0">Bu namuna mehmonxona. Avval o\'z mehmonxonangizni biriktiring.</p>':''}`;
 try{const q=qrcode(0,'M');q.addData(`https://maps.google.com/?q=${hotel.lat.toFixed(6)},${hotel.lon.toFixed(6)}`);q.make();$('#taxiQr').innerHTML=q.createSvgTag({cellSize:4,margin:1,scalable:true});const s=$('#taxiQr svg');if(s){s.style.width='150px';s.style.height='auto'}}catch(e){}
 $('#taxiDlg').classList.add('on')}

function drawRavza(){const t=store.get('ravza','');let left='';if(t){const ms=new Date(t)-Date.now();left=ms>0?`${Math.floor(ms/864e5)?Math.floor(ms/864e5)+' kun ':''}${Math.floor(ms/36e5)%24} soat ${Math.floor(ms/6e4)%60} daqiqa qoldi`:'Vaqt o\'tdi'}
 $('#ravza').innerHTML=`<p class="mut" style="margin-top:0">Ravzai sharifga kirish vaqtingizni yozib qo'ying — ilova eslatib turadi. Darvoza va navbat haqida guruh rahbaringizdan so'rang.</p>
 <label>Kirish vaqti<input class="inp" type="datetime-local" id="ravzaT" value="${esc(t)}" style="width:100%"></label>${t?`<p style="margin:10px 0 0"><b class="big">${left}</b></p>`:''}
 <div class="row" style="margin-top:10px"><button class="btn" data-rv="save" style="flex:1">Saqlash</button>${t?'<button class="btn gh" data-rv="del">O\'chirish</button>':''}<button class="btn gh" data-rv="go">${ico('walk',18)} Nabaviyga yo'l</button></div>`;if(cyrOn)applyCyr()}

$('#jq').innerHTML=`<button data-jq="hotel"><span style="background:#C9A227;color:#2A2208">${ico('bed',26)}</span>Mehmonxonaga yo'l</button><button data-jq="haram"><span>${ico('kaaba',26)}</span><b id="jqH">Masjidul Haromga yo'l</b></button><button data-jq="taxi"><span style="background:#2C3E50">${ico('taxi',26)}</span>Taksiga ko'rsatish</button><button data-jq="meet"><span style="background:#7D3C98">${ico('users',26)}</span>Uchrashuv nuqtasi</button>`;
function drawNear(){$('#jqH').textContent=HARAM[hotel.city].n+'ga yo\'l';drawHotel();drawRavza();loadCat()}
let zc=hotel.city;function drawZ(){$('#zList').innerHTML=ZJ[zc].map(([n,d],k)=>`<div class="card pl"><span class="pin">${ico(k?'star':(zc==='Makka'?'kaaba':'mosque'),22)}</span><div style="flex:1"><b>${n}</b><div class="mut">${d}</div></div><button class="btn gh" data-zj="${k}">Xaritada</button></div>`).join('');$$('#zSeg button').forEach(b=>b.classList.toggle('on',b.dataset.z===zc));if(cyrOn)applyCyr()}
$('#zSeg').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(!b)return;zc=b.dataset.z;drawZ();if(isSample()){hotel=Object.assign({city:zc,nameAr:''},HOTELS[zc]);store.set('hotel',hotel);drawNear();drawHotelMk();jmap&&jmap.setView([hotel.lat,hotel.lon],15);drawPT()}});

$('#v-xarita').addEventListener('click',async e=>{
 const c=e.target.closest('[data-jc]');if(c){jcat=c.dataset.jc;loadCat();return}
 const r=e.target.closest('[data-jr]');if(r){select($('#jlist').rows[+r.dataset.jr]);return}
 if(e.target.closest('[data-jgo]')&&jSel){routeTo(jSel);return}
 if(e.target.closest('[data-jclr]')){if(jRoute)jRoute.remove();jRoute=null;$('#jroute').innerHTML='';if(jWatch!=null){try{navigator.geolocation.clearWatch(jWatch)}catch(x){}jWatch=null}return}
 const q=e.target.closest('[data-jq]');if(q){const k=q.dataset.jq,h=HARAM[hotel.city],m=MEET[hotel.city];
  if(k==='hotel')routeTo({n:hotel.name,la:hotel.lat,lo:hotel.lon,c:'#C9A227',i:'bed',hotel:1});
  if(k==='haram')routeTo({n:h.n,la:h.p[0],lo:h.p[1],c:'#0B5D4B',i:h.i});
  if(k==='meet')routeTo({n:m[0],la:m[2],lo:m[3],c:'#C9A227',i:'users'});
  if(k==='taxi')openTaxi();return}
 const z=e.target.closest('[data-zj]');if(z){const [n,d,la,lo]=ZJ[zc][+z.dataset.zj];select({n,sub:d,la,lo,c:'#7D3C98',i:'star'});$('#jmapw').scrollIntoView({block:'start',behavior:'smooth'});return}
 const h=e.target.closest('[data-jh]');if(h){const k=h.dataset.jh;
  if(k==='gps'){toast('Joylashuv aniqlanmoqda…');const p=await getPos();if(!p){toast('GPS ruxsati berilmadi yoki signal yo\'q');return}setHotel(p[0],p[1]);toast('Mehmonxona joylashuvi saqlandi')}
  if(k==='pick'){jPick=true;$('#jmap').classList.add('pick');$('#jmapw').scrollIntoView({block:'start',behavior:'smooth'});toast('Xaritada mehmonxonangizni bosing')}
  if(k==='save'){const n=$('#hName').value.trim(),a=$('#hAr').value.trim();if(n)hotel.name=n;hotel.nameAr=a;store.set('hotel',hotel);drawHotel();drawHotelMk();toast('Saqlandi')}return}
 const v=e.target.closest('[data-rv]');if(v){const k=v.dataset.rv;if(k==='save'){const t=$('#ravzaT').value;if(!t){toast('Vaqtni tanlang');return}store.set('ravza',t);toast('Ravza vaqti saqlandi')}if(k==='del')store.set('ravza','');
  if(k==='go'){const h=HARAM.Madina;routeTo({n:h.n,la:h.p[0],lo:h.p[1],c:'#0B5D4B',i:'mosque'});return}drawRavza()}});
$('#jMeBtn').innerHTML=ico('gps',24);$('#jMeBtn').onclick=async()=>{const p=await getPos();if(!p){toast('GPS ruxsati berilmadi');return}jPos=p;drawMe(p);jmap&&jmap.setView(p,17)};
document.addEventListener('click',e=>{if(e.target.closest('[data-taxi]'))openTaxi();if(e.target.closest('#taxiClose'))$('#taxiDlg').classList.remove('on')});
setInterval(()=>{if(cur==='xarita'&&store.get('ravza',''))drawRavza()},60000);
hooks.xarita={enter(){initJ();setTimeout(()=>{if(!jmap)return;jmap.invalidateSize();drawHotelMk();if(!hooks.xarita.done){hooks.xarita.done=1;loadCat()}},60)}};

/* Ziyorat AI: Claude API (server orqali), oflayn zaxira baza */
let KB=[];fetch('kb.json').then(r=>r.json()).then(j=>KB=j).catch(()=>{});
const hist=[];
const CH=['Tavof necha aylana?','Ehrom qanday kiyiladi?','Adashib qolsam nima qilaman?','Haj amallari qanday tartibda?','Ravzaga qanday yoziladi?'];
$('#chips').innerHTML=CH.map(c=>`<button type="button" data-q="${esc(c)}">${c}</button>`).join('');
const md=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\n/g,'<br>');
function localAnswer(q){const l=q.toLowerCase();const h=KB.find(k=>k.keywords.some(w=>l.includes(w)));return h?{reply:h.text,src:h.source}:null}
const ACT=[[/tavof|aylan/i,[['hisob','GPS hisoblagichni ochish']],["Sa'y qanday bajariladi?","Tavofdan keyin nima qilinadi?"]],
[/sa.?y|safo|marva/i,[['hisob','Sa\'y hisoblagichi']],["Soch oldirish qachon qilinadi?"]],
[/ehrom|ihrom|miqot|niyat/i,[['umra','Umra bosqichlari']],["Talbiya qanday aytiladi?","Miqot qayerda?"]],
[/talbiya|labbay|duo/i,[['duolar','Duolarni ochish']],[]],
[/adash|yo.?qol|sos|topolma/i,[['guruh','Guruhim va SOS']],["Mehmonxonaga qanday qaytaman?"]],
[/ravza|nusuk|ruxsat/i,[['xarita','Ravza vaqtimni saqlash']],[]],
[/haj|arafot|mino|muzdalifa|jamarot/i,[['umra','Haj bosqichlari']],["Arafot kuni nima qilinadi?"]],
[/pul|valyuta|riyol|kurs|dollar/i,[['yordam','Valyuta kalkulyatori']],[]],
[/qo.?ng.?iroq|telefon|gaplash|video/i,[['aloqa','Qo\'ng\'iroqlar']],[]],
[/shifokor|kasal|911|997|tez yordam/i,[['yordam','Favqulodda raqamlar']],[]],
[/mehmonxona|bozor|do.?kon|tilla/i,[['xarita','Yaqin joylar']],[]]];
function aiExtras(q){const m=ACT.find(([r])=>r.test(q));if(!m)return'';const [,acts,fu]=m;
 return (acts.length?`<div class="aact">${acts.map(([id,t])=>id[0]==='@'?`<a href="${id.slice(1)}" target="_blank" rel="noopener">${t} ↗</a>`:`<a href="#${id}">${t} →</a>`).join('')}</div>`:'')+(fu.length?`<div class="chips fu">${fu.map(f=>`<button type="button" data-q="${esc(f)}">${f}</button>`).join('')}</div>`:'')}
function thinking(on){$('#orb').classList.toggle('think',on);$('#v-ai').classList.add('chatting')}
$('#chat').innerHTML='';const _x='<div class="bub ai">Assalomu alaykum! Men Ziyorat AI — Haj va Umra bo\'yicha yordamchingizman. Amallar, duolar, safar va xavfsizlik haqida so\'rang.</div>';
$('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)say(b.dataset.q)});
$('#chat').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)say(b.dataset.q)});
document.addEventListener('click',e=>{if(e.target.closest('[data-ai=ask]')){$('#askQ').focus()}});
function shrink(file){return new Promise((ok,fail)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const m=1280,k=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',0.82))};img.onerror=()=>{URL.revokeObjectURL(u);fail()};img.src=u})}
Object.assign(I,{mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v4M8 22h8"/>',
spk:'<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a3 3 0 010 6M18.5 6.5a7 7 0 010 11"/>',
img:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/>'});

/* Javobni ovozda o'qish: o'zbek ovozi bo'lsa — o'zbekcha, bo'lmasa turkcha ovoz (lotin yozuvini yaqin o'qiydi) */
let uzVoice=null;const pickUz=()=>{try{const vs=speechSynthesis.getVoices();uzVoice=vs.find(v=>/^uz/i.test(v.lang))||vs.find(v=>/^tr/i.test(v.lang))||null}catch(e){}};
try{pickUz();speechSynthesis.addEventListener('voiceschanged',pickUz)}catch(e){}
const spkHtml=on=>`${ico('spk',18)} ${on?'To\'xtatish':'Eshitish'}`;
function readUz(text,btn){if(!('speechSynthesis' in window)){toast('Bu telefonda ovozli o\'qish yo\'q');return}
 const wasOn=btn&&btn.classList.contains('on');
 try{speechSynthesis.cancel()}catch(e){}
 $$('.spk.on').forEach(b=>{b.classList.remove('on');b.innerHTML=spkHtml(false)});
 if(wasOn)return;
 const u=new SpeechSynthesisUtterance(text.replace(/\((Manba|Источник)[^)]*\)/g,'').replace(/[*#_]/g,'').replace(/\n+/g,'. '));
 u.lang=uzVoice?uzVoice.lang:'uz-UZ';if(uzVoice)u.voice=uzVoice;u.rate=0.9;
 if(btn){btn.classList.add('on');btn.innerHTML=spkHtml(true)}
 u.onend=u.onerror=()=>{if(btn){btn.classList.remove('on');btn.innerHTML=spkHtml(false)}};
 try{speechSynthesis.speak(u)}catch(e){}}
function finishBub(t,html,text){t.removeAttribute('id');t.innerHTML=html+(text?`<button type="button" class="spk" data-spk>${spkHtml(false)}</button>`:'');if(text)t.dataset.txt=text;
 thinking(false);if(cyrOn)applyCyr();t.scrollIntoView({block:'nearest',behavior:'smooth'});if(text&&store.get('autoread',false))readUz(text,t.querySelector('[data-spk]'))}
const typingHtml=t=>`<div class="bub ai" id="typing"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span> <span class="mut">${t}</span></div>`;

async function say(q){thinking(true);const c=$('#chat');c.insertAdjacentHTML('beforeend',`<div class="bub me">${esc(q)}</div>`);
 c.insertAdjacentHTML('beforeend',typingHtml('Ziyorat AI o\'ylamoqda…'));$('#typing').scrollIntoView({block:'nearest',behavior:'smooth'});
 hist.push({role:'user',content:q});let html,text='';
 try{const j=await api('/api/chat',{method:'POST',body:JSON.stringify({messages:hist.slice(-10)})});if(!j.reply)throw 0;hist.push({role:'assistant',content:j.reply});text=j.reply;html=`${md(j.reply)}<small>Claude AI · tasdiqlangan baza asosida</small>`}
 catch(e){const a=localAnswer(q);hist.pop();if(a){text=a.reply;html=`${md(a.reply)}<small>Oflayn baza · ${esc(a.src)}</small>`}else html='Bu savol bo\'yicha tasdiqlangan ma\'lumot oflayn bazada yo\'q. Internet ulanganda AI to\'liq javob beradi yoki guruh rahbaringizga murojaat qiling.<small>Oflayn rejim</small>'}
 finishBub($('#typing'),html+aiExtras(q),text)}
async function askImage(data,q){if(location.hash!=='#ai')location.hash='ai';thinking(true);const c=$('#chat');
 c.insertAdjacentHTML('beforeend',`<div class="bub me"><img src="${data}" alt="Yuborilgan rasm" style="max-width:100%;border-radius:10px;display:block"><div style="margin-top:6px">${esc(q)}</div></div>`);
 c.insertAdjacentHTML('beforeend',typingHtml('Ziyorat AI rasmni ko\'rmoqda…'));$('#typing').scrollIntoView({block:'nearest',behavior:'smooth'});
 let html,text='';
 try{const j=await api('/api/vision',{method:'POST',body:JSON.stringify({image:data,mime:'image/jpeg',note:q})});if(!j.reply)throw 0;text=j.reply;hist.push({role:'user',content:'[Rasm yubordim] '+q},{role:'assistant',content:j.reply});html=`${md(j.reply)}<small>Claude AI · rasm tahlili</small>`}
 catch(x){html=x&&x.message==='503'?'Rasm tahlili hozircha ulanmagan. Guruh rahbaringizga ayting yoki birozdan keyin qayta urinib ko\'ring.<small>AI xizmati sozlanmagan</small>':'Rasmni tahlil qilish uchun internet kerak. Internet ulanganda qayta yuboring — Ziyorat AI rasmga qarab tushuntirib beradi.<small>Oflayn rejim</small>'}
 finishBub($('#typing'),html,text)}

/* Ovozli savol: SpeechRecognition (o'zbek tili) */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
const micLbl=on=>`${ico('mic',24)} ${on?'Gapiring… (to\'xtatish)':'Bosing va gapiring'}`;
function listen(){if(!SR){toast('Bu brauzerda ovozli yozish yo\'q. Savolni yozing.');$('#askQ').focus();return}
 if(rec){try{rec.stop()}catch(e){}return}
 if(location.hash!=='#ai')location.hash='ai';
 rec=new SR();rec.lang='uz-UZ';rec.interimResults=true;rec.maxAlternatives=1;let fin='';
 $$('#aiMic,#micBtn').forEach(b=>b.classList.add('on'));$('#aiMic').innerHTML=micLbl(true);$('#askQ').placeholder='Gapiring, eshityapman…';
 try{speechSynthesis.cancel()}catch(e){}
 rec.onresult=e=>{let s='';for(const r of e.results)s+=r[0].transcript;$('#askQ').value=s;fin=s};
 rec.onerror=e=>{toast(e.error==='not-allowed'||e.error==='service-not-allowed'?'Mikrofonga ruxsat bering':e.error==='no-speech'?'Ovoz eshitilmadi, qayta bosing':'Ovozni tanib bo\'lmadi, qayta urinib ko\'ring')};
 rec.onend=()=>{$$('#aiMic,#micBtn').forEach(b=>b.classList.remove('on'));$('#aiMic').innerHTML=micLbl(false);$('#askQ').placeholder='Savolingizni yozing…';rec=null;const q=fin.trim();if(q){$('#askQ').value='';say(q)}};
 try{rec.start()}catch(e){rec=null;toast('Mikrofonni yoqib bo\'lmadi')}}
$('#aiMic').innerHTML=micLbl(false);$('#micBtn').innerHTML=ico('mic',22);
$('#aiMic').onclick=listen;$('#micBtn').onclick=listen;
$('#autoRead').checked=!!store.get('autoread',false);$('#autoRead').onchange=e=>{store.set('autoread',e.target.checked);toast(e.target.checked?'Javoblar ovozda o\'qiladi':'Ovozda o\'qish o\'chirildi')};
$('#chat').addEventListener('click',e=>{const b=e.target.closest('[data-spk]');if(b){const t=b.closest('.bub');readUz(t.dataset.txt||t.innerText,b)}});

/* Sodda kamera oynasi: qadam-baqadam izoh, tayyor savollar */
const CAMQ=[['Bu nima? Tushuntirib bering','Bu nima? Sodda qilib tushuntirib bering.'],['Arabcha yozuvni tarjima qiling','Rasmdagi yozuvni o\'qib, o\'zbekchaga tarjima qiling.'],['Dori qutisi: bu nima dori?','Bu dori qutisi. Nomi nima va qutida qanday ichish yozilgan?'],['Ovqat yoki menyu: nima ekan?','Bu ovqat yoki menyu. Nima ekanini va tarkibini tushuntiring.']];
let camData=null,camQ=0;
function openCam(){camData=null;camQ=0;drawCam();$('#camDlg').classList.add('on')}
function drawCam(){$('#camBody').innerHTML=!camData?`<div class="orb sm" style="margin:0 auto 10px" aria-hidden="true"></div><h2 style="text-align:center">Rasmga olib so'rang</h2><p class="mut" style="text-align:center;margin:6px 0 0">Ziyorat AI rasmga qarab o'zbek tilida tushuntirib beradi.</p>
<ol class="camsteps"><li><b class="n">1</b><span>Telefonni yozuvga, dori qutisiga yoki belgiga to'g'rilang</span></li><li><b class="n">2</b><span>Pastdagi sariq tugmani bosing va suratga oling</span></li><li><b class="n">3</b><span>Savolni tanlang — Ziyorat AI javob beradi</span></li></ol>
<button type="button" class="btn au camBig" data-cam="shoot">${ico('cam',28)} Suratga olish</button><button type="button" class="btn gh camBig" data-cam="gal" style="margin-top:10px">${ico('img',26)} Galereyadan tanlash</button>`
:`<h2 style="text-align:center;margin-bottom:10px">Nima so'raymiz?</h2><img class="camPrev" src="${camData}" alt="Olingan rasm"><div class="camQs" role="radiogroup">${CAMQ.map(([l],k)=>`<button type="button" role="radio" aria-checked="${k===camQ}" data-cq="${k}" class="${k===camQ?'on':''}">${k===camQ?'✓ ':''}${l}</button>`).join('')}</div>
<label class="mut" style="display:block">Yoki o'z savolingizni yozing<input class="inp" id="camOwn" style="width:100%;margin-top:4px" placeholder="Masalan: bu qaysi darvoza?"></label>
<button type="button" class="btn au camBig" data-cam="send" style="margin-top:12px">${ico('ai',26)} Ziyorat AI ga yuborish</button><button type="button" class="btn gh" data-cam="again" style="width:100%;margin-top:10px">Qayta suratga olish</button>`;if(cyrOn)applyCyr()}
async function gotPhoto(e){const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;try{camData=await shrink(f);drawCam()}catch(x){toast('Rasmni o\'qib bo\'lmadi')}}
$('#camIn').addEventListener('change',gotPhoto);$('#galIn').addEventListener('change',gotPhoto);
$('#camDlg').addEventListener('click',e=>{const q=e.target.closest('[data-cq]');if(q){camQ=+q.dataset.cq;const own=$('#camOwn')?.value||'';drawCam();if(own)$('#camOwn').value=own;return}
 const b=e.target.closest('[data-cam]');if(!b)return;const k=b.dataset.cam;
 if(k==='shoot'||k==='again')$('#camIn').click();if(k==='gal')$('#galIn').click();if(k==='close')$('#camDlg').classList.remove('on');
 if(k==='send'){const own=($('#camOwn')?.value||'').trim();$('#camDlg').classList.remove('on');askImage(camData,own||CAMQ[camQ][1])}});
$('#camBtn').onclick=openCam;
$('#askF').addEventListener('submit',e=>{e.preventDefault();const q=$('#askQ').value.trim();if(!q)return;$('#askQ').value='';say(q)});

/* iboralar, valyuta, favqulodda */
const PH=[
['Salom','السلام عليكم','Assalomu alaykum','Salom (assalomu alaykum)'],['Salom','وعليكم السلام','Va alaykum assalom','Va alaykum assalom'],['Salom','شكراً جزيلاً','Shukran jaziylan','Katta rahmat'],['Salom','عذراً','Uzran','Kechirasiz'],['Salom','نعم / لا','Na\'am / Laa','Ha / Yo\'q'],
['Taksi','خذني إلى المسجد الحرام','Xuzniy ilal-Masjidil-Haraam','Meni Masjidul Haromga olib boring'],['Taksi','خذني إلى هذا الفندق','Xuzniy ilaa haazal-funduq','Meni shu mehmonxonaga olib boring'],['Taksi','توقف هنا من فضلك','Tavaqqaf hunaa min fadlik','Iltimos, shu yerda to\'xtang'],['Taksi','كم الأجرة؟','Kamil-ujra?','Yo\'l haqi qancha?'],
['Savdo','كم السعر؟','Kamis-si\'r?','Narxi qancha?'],['Savdo','غالي جداً','G\'aaliy jiddan','Juda qimmat'],['Savdo','ممكن تخفيض؟','Mumkin taxfiyz?','Chegirma qilasizmi?'],['Savdo','أين سوق الذهب؟','Ayna suuqiz-zahab?','Tilla bozori qayerda?'],
['Yordam','من فضلك ساعدني','Min fadlik, saa\'idniy','Iltimos, yordam bering'],['Yordam','أنا تائه','Ana taa\'ih','Men adashib qoldim'],['Yordam','أحتاج طبيباً','Ahtaaju tabiiban','Menga shifokor kerak'],['Yordam','أين دورة المياه؟','Ayna davratul-miyaah?','Hojatxona qayerda?'],['Yordam','لا أتكلم العربية','Laa atakallamul-\'arabiyya','Men arabcha gapirmayman']];
const PHC=['Salom','Taksi','Savdo','Yordam'];let phc='Salom',slow=store.get('slow',false);
$('#phSeg').innerHTML=PHC.map(c=>`<button data-c="${c}">${c}</button>`).join('');
function drawPh(){$$('#phSeg button').forEach(b=>b.classList.toggle('on',b.dataset.c===phc));
 $('#phr').innerHTML=PH.filter(p=>p[0]===phc).map(([,a,t,m])=>`<div class="card ph"><button class="play" data-say="${esc(a)}" aria-label="Eshitish: ${esc(m)}">▶</button><div style="flex:1"><b>${m}</b><div class="mut">${t}</div><div class="ar" lang="ar" style="text-align:right;font-size:1.35em">${a}</div></div><button class="ib" style="color:var(--mut);border-color:var(--line)" data-copy="${esc(a)}" aria-label="Nusxa olish">⧉</button></div>`).join('')+`<label class="chk"><input type="checkbox" id="slowCb" ${slow?'checked':''}> Sekin o'qish</label>`;if(cyrOn)applyCyr()}
$('#phSeg').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){phc=b.dataset.c;drawPh()}});
document.addEventListener('change',e=>{if(e.target.id==='slowCb'){slow=e.target.checked;store.set('slow',slow)}});
let arVoice=null;const pickVoice=()=>{try{arVoice=speechSynthesis.getVoices().find(v=>/^ar/i.test(v.lang))||null}catch(e){}};
try{pickVoice();speechSynthesis.onvoiceschanged=pickVoice}catch(e){}
function speak(text,btn){if(!('speechSynthesis' in window)){toast('Bu brauzerda ovoz yo\'q');return}
 try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g,' ، '));u.lang='ar-SA';if(arVoice)u.voice=arVoice;u.rate=slow?0.6:0.85;
  $$('[data-say].on').forEach(b=>{b.classList.remove('on');b.textContent=b.dataset.lbl||'▶'});if(btn){btn.dataset.lbl=btn.dataset.lbl||btn.textContent;btn.classList.add('on');btn.textContent='■ To\'xtatish'.slice(0,btn.dataset.lbl.length>2?99:1)}
  u.onend=u.onerror=()=>{if(btn){btn.classList.remove('on');btn.textContent=btn.dataset.lbl||'▶'}};speechSynthesis.speak(u);
  if(!arVoice)setTimeout(()=>{pickVoice();if(!arVoice)toast('Telefoningizda arab tili ovozi o\'rnatilmagan bo\'lishi mumkin: Sozlamalar → Matnni ovozga')},600)}catch(e){toast('Ovozni ijro etib bo\'lmadi')}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-say]');if(!b)return;if(b.classList.contains('on')){try{speechSynthesis.cancel()}catch(x){}b.classList.remove('on');b.textContent=b.dataset.lbl||'▶';return}speak(b.dataset.say,b)});
function fx(){const a=+$('#fxA').value||0,c=$('#fxC').value,r=+$('#fxR').value||1;const usd=c==='USD'?a:c==='SAR'?a/3.75:a/r;
const f=(v,d=0)=>v.toLocaleString('ru-RU',{maximumFractionDigits:d}).replace(/,/g,' ');
$('#fxOut').innerHTML=[['UZS',f(usd*r),"so'm"],['SAR',f(usd*3.75,2),'riyol'],['USD',f(usd,2),'dollar']].filter(z=>z[0]!==c).map(([k,v,u])=>`<div class="row" style="justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--line)"><span class="mut">${k}</span><b class="big" style="font-size:24px">${v} ${u}</b></div>`).join('');if(cyrOn)applyCyr()}
['#fxA','#fxC','#fxR'].forEach(s=>$(s).addEventListener('input',fx));
$('#emg').innerHTML=[['Yagona favqulodda raqam','911'],['Tez tibbiy yordam','997'],['Politsiya','999'],['Fuqaro muhofazasi','998']].map(([n,t])=>`<div class="row" style="justify-content:space-between;min-height:48px;border-bottom:1px solid var(--line)"><span>${n}</span><a href="tel:${t}" class="big" style="font-size:24px;text-decoration:none">${t}</a></div>`).join('');

/* settings: big + cyrillic */
const big=store.get('big',false);document.body.classList.toggle('big',big);$('#bigTg').setAttribute('aria-checked',big);
$('#bigTg').onclick=e=>{const on=e.currentTarget.getAttribute('aria-checked')!=='true';e.currentTarget.setAttribute('aria-checked',on);document.body.classList.toggle('big',on);store.set('big',on)};
const orig=new WeakMap();
function toCyr(s){
const R=[[/O['ʻ‘’`]/g,'Ў'],[/o['ʻ‘’`]/g,'ў'],[/G['ʻ‘’`]/g,'Ғ'],[/g['ʻ‘’`]/g,'ғ'],[/Sh/g,'Ш'],[/SH/g,'Ш'],[/sh/g,'ш'],[/Ch/g,'Ч'],[/CH/g,'Ч'],[/ch/g,'ч'],[/Yo/g,'Ё'],[/yo/g,'ё'],[/Yu/g,'Ю'],[/yu/g,'ю'],[/Ya/g,'Я'],[/ya/g,'я'],[/(^|[^A-Za-zʼ'])E/g,'$1Э'],[/(^|[^A-Za-zʼ'])e/g,'$1э'],[/([A-Za-z])['ʼ’]/g,'$1ъ']];
let t=s;for(const [a,b] of R)t=t.replace(a,b);
const M={a:'а',b:'б',d:'д',e:'е',f:'ф',g:'г',h:'ҳ',i:'и',j:'ж',k:'к',l:'л',m:'м',n:'н',o:'о',p:'п',q:'қ',r:'р',s:'с',t:'т',u:'у',v:'в',x:'х',y:'й',z:'з',c:'с',w:'в'};
return t.replace(/[A-Za-z]/g,ch=>{const l=ch.toLowerCase(),r=M[l]||ch;return ch===l?r:r.toUpperCase()})}
function walk(fn){const w=document.createTreeWalker($('main'),NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement.closest('.ar,script,style,svg,[lang=ar]')||!/[A-Za-z]/.test(n.nodeValue)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});const a=[];while(w.nextNode())a.push(w.currentNode);a.forEach(fn)}

function applyCyr(){walk(n=>{if(!orig.has(n))orig.set(n,n.nodeValue);n.nodeValue=orig.get(n).split(/(\b(?:AI|SOS|Nusuk|STIR|MChJ|PWA|Hotel Al Safwa Tower|Ibrahim Al Khalil St, Makkah|Android|Chrome|iPhone|Safari)\b)/).map((p,i)=>i%2?p:toCyr(p)).join('')});
$$('nav.bn span,#hdrSub').forEach(e=>{e.dataset.o=e.dataset.o||e.textContent;e.textContent=toCyr(e.dataset.o)})}
function undoCyr(){walk(n=>{if(orig.has(n))n.nodeValue=orig.get(n)});$$('nav.bn span,#hdrSub').forEach(e=>{if(e.dataset.o)e.textContent=e.dataset.o})}
$('#cyr').setAttribute('aria-checked',cyrOn);
$('#cyr').onclick=e=>{cyrOn=e.currentTarget.getAttribute('aria-checked')!=='true';e.currentTarget.setAttribute('aria-checked',cyrOn);store.set('cyr',cyrOn);cyrOn?applyCyr():undoCyr()};

/* install / service worker */
let deferred=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferred=e});
$('#btnInstall').onclick=async()=>{if(deferred){deferred.prompt();deferred=null}else{location.hash='sozlama';toast('Brauzer menyusidan «Bosh ekranga qo\'shish»ni tanlang')}};
try{if('serviceWorker' in navigator&&location.protocol==='https:'){const had=!!navigator.serviceWorker.controller;navigator.serviceWorker.register('sw.js').catch(()=>{});
 // yangi versiya o'rnatilganda sahifani bir marta yangilash (qo'ng'iroq paytida emas)
 let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!rl&&!(window.ZACall&&ZACall.inCall)){rl=true;location.reload()}})}}catch(e){}

/* profil: Telegram orqali kirish, oila a'zolari, safar bosqichlari */
function syncGroup(){if(ZA.token())ZA.req('/api/me/group',{method:'POST',body:JSON.stringify({groupId:gid})}).catch(()=>{})}
const linkBtn=(href,t)=>`<a class="btn gh" href="${href}" style="text-decoration:none;display:inline-grid;place-items:center">${t}</a>`;
async function renderProf(){const el=$('#prof');el.innerHTML='<div class="card mut">Yuklanmoqda…</div>';const m=await ZA.me();
 if(m&&m.offline){el.innerHTML='<div class="card">Server bilan aloqa yo\'q. Internetni tekshirib, qayta oching.</div>';return}
 if(!m){el.innerHTML=`<div class="card"><h2 style="font-size:22px;margin-bottom:4px">Ziyoratchi sifatida kirish</h2><div id="profLogin"></div></div>
<div class="card"><b>Oila a'zosimisiz?</b><p class="mut" style="margin:4px 0 10px">Yaqiningiz safarini kuzatish uchun alohida sahifa. Ziyoratchidan taklif kodini oling.</p>${linkBtn('oila/','Oila sahifasiga o\'tish')}</div>
<div class="card"><b>Turfirma operatorimisiz?</b><p class="mut" style="margin:4px 0 10px">Guruhlar, SOS va xabarlar paneli.</p>${linkBtn('turfirma/','Turfirma paneli')}</div>`;
  ZA.loginBox($('#profLogin'),{role:'ziyoratchi',values:{name:store.get('myname','')},onDone:u=>{store.set('myname',u.name);syncGroup();window.ZACall&&ZACall.connect();toast('Xush kelibsiz, '+u.name);renderProf()}});if(cyrOn)applyCyr();return}
 const u=m.user;
 if(u.role!=='ziyoratchi'){el.innerHTML=`<div class="card"><b>${esc(u.name)}</b><p class="mut" style="margin:4px 0 10px">Siz ${esc(u.roleName)} sifatida kirgansiz.</p><div class="row">${linkBtn(u.role==='oila'?'oila/':'turfirma/',u.role==='oila'?'Oila sahifasi':'Turfirma paneli')}<button class="btn gh" data-pa="logout">Chiqish</button></div></div>`;return}
 store.set('myname',u.name);
 el.innerHTML=`<div class="card"><div class="row" style="gap:14px;flex-wrap:nowrap"><button type="button" data-pa="photo" class="pfph" aria-label="Rasmni almashtirish">${ZA.avatar(u.name,u.photo,'ziyoratchi',64)}<i>${ico('cam',16)}</i></button><div style="flex:1"><b style="font-size:20px">${esc(u.name)}</b><div class="mut">${esc(u.phone)} · Telegram orqali tasdiqlangan</div><div class="mut">Guruh № ${esc(u.groupId||gid)}</div>${u.photo?'':'<button type="button" class="btn gh" data-pa="photo" style="margin-top:8px;min-height:40px">📷 Rasmimni qo\'yish</button>'}</div></div></div>
<div class="ttl"><h2>Safar bosqichlari</h2><span class="tag">Oilangiz ko'radi</span></div>
<div class="card">${m.stages.map(([k,t])=>`<label class="chk"><input type="checkbox" data-st="${k}" ${m.done.includes(k)?'checked':''}><span>${t}</span></label>`).join('')}<p class="note">Belgilagan bosqichingiz oila a'zolaringizga Telegram orqali darhol yuboriladi.</p></div>
<div class="ttl"><h2>Oila a'zolari</h2></div>
<div class="card">${m.family.length?m.family.map(f=>`<div class="row" style="justify-content:space-between;min-height:48px"><span>${esc(f.name)}</span><button class="btn gh" data-rmf="${esc(f.id)}">Olib tashlash</button></div>`).join(''):'<p class="mut" style="margin:0">Hali hech kim ulanmagan.</p>'}
<div class="row" style="margin-top:12px"><button class="btn au" data-pa="invite" style="flex:1">Oila a'zosini taklif qilish</button>${m.family.length?'<a class="btn" href="#aloqa" style="flex:1;text-decoration:none;display:inline-grid;place-items:center">📞 Oilamga qo\'ng\'iroq</a>':''}</div><div id="famCode"></div>
<p class="note">Oila a'zosi safar bosqichlaringizni, SOS va siz ulashgan joylashuvni ko'radi. Ruxsatni istalgan vaqtda olib tashlashingiz mumkin.</p></div>
<div class="card"><b>Telegram bot</b><p class="mut" style="margin:4px 0 0">Guruh xabarlari, SOS javobi va har kuni ertalab foydali maslahat botga keladi. Botda /maslahat, /holat, /yordam; kundalik xabarlarni o'chirish — /obuna.</p></div>
<button class="btn gh" data-pa="logout" style="width:100%">Chiqish</button>`;if(cyrOn)applyCyr()}
$('#prof').addEventListener('change',async e=>{const c=e.target.closest('[data-st]');if(!c)return;try{await ZA.req('/api/me/stage',{method:'POST',body:JSON.stringify({stage:c.dataset.st,done:c.checked})});toast(c.checked?'Belgilandi, oilangizga yuborildi':'Belgi olib tashlandi')}catch(x){c.checked=!c.checked;toast('Server bilan aloqa yo\'q')}});
$('#prof').addEventListener('click',async e=>{
 const s=e.target.closest('[data-share]');if(s){const url=s.dataset.share,t='Ziyorat AI: safarimni kuzatish uchun shu havolani oching';
  if(navigator.share)navigator.share({title:'Ziyorat AI',text:t,url}).catch(()=>{});else navigator.clipboard?.writeText(url).then(()=>toast('Havola nusxalandi'),()=>toast('Nusxa olib bo\'lmadi'));return}
 const b=e.target.closest('[data-pa],[data-rmf]');if(!b)return;
 if(b.dataset.rmf){ask('Olib tashlansinmi?','Bu oila a\'zosi endi safaringizni kuzata olmaydi.',async()=>{try{await ZA.req('/api/family/remove',{method:'POST',body:JSON.stringify({id:b.dataset.rmf})});renderProf()}catch(x){toast('Xato: '+x.message)}});return}
 if(b.dataset.pa==='photo'){try{await ZA.setPhoto();toast('Rasm saqlandi — guruhda ko\'rinadi');renderProf()}catch(x){if(x.message!=='Rasm tanlanmadi')toast(x.message)}return}
 if(b.dataset.pa==='logout'){window.ZACall&&ZACall.disconnect();await ZA.logout();toast('Profildan chiqdingiz');renderProf();return}
 if(b.dataset.pa==='invite'){try{const j=await ZA.req('/api/family/invite',{method:'POST'});const url=location.origin+location.pathname.replace(/[^/]*$/,'')+'oila/?invite='+j.code;
  $('#famCode').innerHTML=`<div style="text-align:center;margin-top:14px"><div class="mut">Taklif kodi (${j.days} kun amal qiladi)</div><div style="font:700 34px Lora,serif;letter-spacing:.2em;color:light-dark(var(--em),var(--au2))">${esc(j.code)}</div><div id="famQr" style="background:#fff;border-radius:12px;padding:8px;display:inline-block;margin:8px 0"></div><div class="mut" style="word-break:break-all">${esc(url)}</div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn" data-share="${esc(url)}">Yuborish</button></div></div>`;
  try{const q=qrcode(0,'M');q.addData(url);q.make();$('#famQr').innerHTML=q.createSvgTag({cellSize:4,margin:1,scalable:true});const sv=$('#famQr svg');if(sv){sv.style.width='170px';sv.style.height='auto'}}catch(x){}}catch(x){toast('Xato: '+x.message)}}});
hooks.profil={enter:renderProf};
hooks.oila={enter(){if(!ZA.token())return;ZA.me().then(m=>{if(!m||!m.user||m.user.role!=='ziyoratchi')return;
 $('#tl').innerHTML=m.stages.map(([k,t])=>`<li class="${m.done.includes(k)?'d':''}"><b>${t}</b><div class="mut">${m.done.includes(k)?'Belgilangan':'Kutilmoqda'}</div></li>`).join('');
 $('#tlNote').innerHTML=`${m.family.length} ta oila a'zosi kuzatmoqda. Bosqichlarni <a href="#profil">Profilim</a> da belgilang.`;if(cyrOn)applyCyr()})}};

/* Qibla kompasi: GPS (yoki mehmonxona) dan Ka'baga yo'nalish, telefon kompasi bilan */
I.compass='<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>';
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
function qBearing(p){const f1=rad(p[0]),f2=rad(KAABA[0]),dl=rad(KAABA[1]-p[1]);return(deg(Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl)))+360)%360}
function qKm(p){const f1=rad(p[0]),f2=rad(KAABA[0]),df=f2-f1,dl=rad(KAABA[1]-p[1]),h=Math.sin(df/2)**2+Math.cos(f1)*Math.cos(f2)*Math.sin(dl/2)**2;return 12742*Math.asin(Math.sqrt(h))}
let qPos=null,qHead=null,qOk=false,qListen=null;
$('#qDial').innerHTML=`<svg viewBox="-100 -100 200 200" aria-hidden="true"><circle r="96" fill="var(--card)" stroke="var(--au)" stroke-width="4"/>${Array.from({length:36},(_,i)=>`<line y1="-92" y2="${i%9?-86:-80}" stroke="${i%9?'var(--line)':'var(--mut)'}" stroke-width="${i%9?2:3}" transform="rotate(${i*10})"/>`).join('')}
<text y="-66" text-anchor="middle" font-size="13" font-weight="800" fill="#C0392B">Shimol</text><g id="qK"><line y1="-8" y2="-34" stroke="var(--au)" stroke-width="5" stroke-linecap="round"/><g transform="translate(0,-46)"><rect x="-12" y="-12" width="24" height="24" rx="2" fill="#141414" stroke="#fff" stroke-width="1.5"/><rect x="-12" y="-7" width="24" height="4" fill="#E3B341"/></g></g><circle r="8" fill="var(--em)" stroke="#fff" stroke-width="2"/></svg>`;
function drawQb(){const p=qPos||[hotel.lat,hotel.lon],b=qBearing(p),km=qKm(p),h=qHead;
 $('#qDial').style.transform=`rotate(${h==null?0:-h}deg)`;$('#qK').setAttribute('transform',`rotate(${b.toFixed(1)})`);
 const rel=h==null?null:((b-h+540)%360)-180,ok=rel!=null&&Math.abs(rel)<6;
 if(ok&&!qOk){try{navigator.vibrate&&navigator.vibrate([60,40,60])}catch(e){}}qOk=ok;$('#qWrap').classList.toggle('ok',ok);
 $('#qStat').innerHTML=km<0.15?'<b>Siz Ka\'ba yonidasiz</b>':ok?'<b>✓ Qibla shu tomonda</b>':rel==null?`<b>Shimoldan ${Math.round(b)}°</b><span>soat mili yo'nalishida</span>`:`<b>${rel>0?'O\'ngga':'Chapga'} buriling</b><span>yana ${Math.round(Math.abs(rel))}°</span>`;
 $('#qInfo').textContent=`Ka'bagacha ${km<10?km.toFixed(1).replace('.',','):Math.round(km).toLocaleString('ru-RU')} km · ${qPos?'GPS bo\'yicha':'mehmonxona joylashuvi bo\'yicha'}`}
function onOri(e){let h=null;if(typeof e.webkitCompassHeading==='number')h=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)h=360-e.alpha;if(h==null)return;
 const so=(screen.orientation&&screen.orientation.angle)||0;qHead=(h+so+360)%360;drawQb()}
async function qStart(){
 if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){try{if(await DeviceOrientationEvent.requestPermission()!=='granted')toast('Kompasga ruxsat berilmadi')}catch(e){}}
 if(!qListen){qListen='ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation';addEventListener(qListen,onOri)}
 $('#qStart').textContent='Joylashuv aniqlanmoqda…';const p=await getPos();if(p)qPos=p;$('#qStart').textContent='Qayta aniqlash';drawQb();
 setTimeout(()=>{if(qHead==null)$('#qNote').textContent='Bu qurilmada kompas topilmadi. Shimolni toping va Ka\'ba belgisi ko\'rsatgan tomonga buriling.'},2500)}
$('#qStart').onclick=qStart;
hooks.qibla={enter(){drawQb()},leave(){if(qListen){removeEventListener(qListen,onOri);qListen=null;qHead=null}}};

document.addEventListener('click',e=>{const b=e.target.closest('[data-audio]');if(!b)return;toast('Audio tez orada qo\'shiladi');const m=b.parentElement.querySelector('[data-audio-msg]');if(m){m.textContent='Audio tez orada — hozircha matnni o\'qing';m.style.color='var(--au)'}});
/* Qo'ng'iroqlar: oila, guruh va turfirma bilan internet orqali (WebRTC, call.js) */
I.phone='<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/>';
const CG=[['yaqin','Yaqinim'],['oila','Oilam'],['turfirma','Turfirma va rahbar'],['guruh','Guruh a\'zolari']];
let aloqaList=[],aloqaT=null;
async function renderAloqa(){const el=$('#aloqaL');
 if(!window.ZACall){el.innerHTML='<div class="card">Qo\'ng\'iroq moduli yuklanmadi.</div>';return}
 if(!ZA.token()){el.innerHTML=`<div class="card"><b style="font-size:1.1em">Qo'ng'iroq qilish uchun kiring</b><p class="mut">Telegram orqali 1 daqiqada kirasiz. Shundan keyin oilangiz va guruhingiz shu yerda ko'rinadi.</p><a class="btn au" href="#profil" style="text-decoration:none;display:inline-grid;place-items:center">Profilim orqali kirish</a></div>`;return}
 if(!aloqaList.length)el.innerHTML='<p class="mut">Yuklanmoqda…</p>';
 try{aloqaList=await ZACall.contacts()}catch(e){el.innerHTML=`<div class="card">${esc(e.message)}</div>`;return}
 const fam=aloqaList.filter(c=>c.group==='oila');
 el.innerHTML=(fam.length>1?`<button class="btn au callall" data-callall>${ico('users',26)} Oilam bilan birga gaplashish <small>(${fam.length} kishi)</small></button>`:'')+
 CG.map(([g,t])=>{const l=aloqaList.filter(c=>c.group===g);return l.length?`<div class="ttl"><h2>${t}</h2></div><div class="card">${l.map(c=>`<div class="crow">${ZA.avatar(c.name,c.photo,c.role,54)}<div style="flex:1;min-width:0"><b>${esc(c.name)}</b><div class="mut"><span class="odot${c.online?' on':''}"></span>${c.online?'Onlayn':'Oflayn — Telegramga xabar boradi'}</div></div><button class="cbtn" data-call="${esc(c.id)}" aria-label="${esc(c.name)}ga ovozli qo'ng'iroq">${ico('phone',26)}</button><button class="cbtn v" data-vcall="${esc(c.id)}" aria-label="${esc(c.name)}ga video qo'ng'iroq">🎥</button></div>`).join('')}</div>`:''}).join('')
 ||`<div class="card"><b>Hali hech kim yo'q</b><p class="mut" style="margin-bottom:0">Oila a'zolaringizni <a href="#profil">Profilim</a> → «Oila a'zosini taklif qilish» orqali ulang. Guruh a'zolari va turfirma ilovaga kirgach shu yerda ko'rinadi.</p></div>`;if(cyrOn)applyCyr()}
$('#aloqaL').addEventListener('click',e=>{const a=e.target.closest('[data-call],[data-vcall]');if(a){const id=a.dataset.call||a.dataset.vcall,c=aloqaList.find(x=>x.id===id);ZACall.start([id],!!a.dataset.vcall,c);return}
 if(e.target.closest('[data-callall]')){const fam=aloqaList.filter(c=>c.group==='oila');ZACall.start(fam.map(c=>c.id),false,{name:'Oilam',role:'oila'})}});
hooks.aloqa={enter(){renderAloqa();clearInterval(aloqaT);aloqaT=setInterval(renderAloqa,15000)},leave(){clearInterval(aloqaT)}};
if(window.ZACall)ZACall.onSosMap=m=>{location.hash='guruh';setTimeout(()=>{if(gmap&&m.lat!=null){gmap.flyTo([m.lat,m.lon],18);$('#gmap').scrollIntoView({behavior:'smooth',block:'center'})}},700)};

drawSteps();drawC();drawR();drawD();drawO();calcJ();drawP();drawQ();drawZ();drawPh();fx();drawPT();drawNear();route();handleJoin();
}
