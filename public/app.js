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
const PARENT={bosh:'bosh',umra:'umra',hisob:'umra',duolar:'umra',ai:'ai',guruh:'guruh',yana:'yana',xarita:'yana',yordam:'yana',oqish:'yana',oila:'yana',sozlama:'yana',profil:'yana'};
const DNAV=[['bosh','Bosh sahifa'],['umra','Amallar'],['ai','Ziyorat AI'],['guruh','Guruhlarim'],['xarita','Joylar'],['oqish',"O'qish"],['oila','Oila'],['yordam','Iboralar'],['yana','Barchasi']];
$('#dnav').innerHTML=DNAV.map(([id,t])=>`<a href="#${id}" data-n="${id}">${t}</a>`).join('');
$('#nav').innerHTML=TABS.map(([id,t,i])=>`<a href="#${id}" data-n="${id}">${ico(i)}<span>${t}</span></a>`).join('');
const SUB={amal:[['umra',"Yo'riqnoma"],['hisob','GPS hisoblagich'],['duolar','Duolar']]};
$$('nav.sub').forEach(n=>n.innerHTML=SUB[n.dataset.sub].map(([id,t])=>`<a href="#${id}" data-s="${id}">${t}</a>`).join(''));
I.cam='<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>';
const TILES=[['hisob','GPS tavof','count'],['guruh','Guruh xaritasi','map'],['ai',"AI so'rash",'ai'],['@cam','Kamera tarjima','cam'],['duolar','Duolar','hand'],['xarita','Yaqin joylar','pin'],['yordam','Iboralar','lang']];
$('#tiles').innerHTML=TILES.map(([id,t,i])=>`<div class="tile" role="${id[0]==='@'?'button':'link'}" tabindex="0" ${id[0]==='@'?`data-act="${id.slice(1)}"`:`data-go="${id}"`}><i>${ico(i)}</i>${t}</div>`).join('')+`<div class="tile sos" role="button" tabindex="0" data-act="sos"><i>${ico('sos')}</i>SOS</div>`;
const MENU=[['Ibodat',[['umra','book','Umra va Haj yo\'riqnomasi','Bosqichma-bosqich, progress bilan'],['hisob','count','GPS hisoblagich','Tavof va sa\'yni avtomatik sanash'],['duolar','hand','Duolar','Arabcha matn, o\'qilishi va ma\'nosi']]],
['Safarda',[['guruh','users','Guruhlarim','A\'zolar xaritada, xabarlar, SOS'],['ai','ai','Ziyorat AI yordamchi','Savollarga manbali javob'],['xarita','map','Joylar va yaqin atrof','Mehmonxonam, bozor va do\'konlar, ziyorat joylari'],['yordam','lang','Iboralar va tezkor yordam','Ovozli arabcha iboralar, valyuta, favqulodda raqamlar']]],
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
const isRoot=TABS.some(t=>t[0]===h)||h==='hisob'||h==='duolar';$('#back').hidden=isRoot;
window.scrollTo(0,0);if(hooks[h]&&hooks[h].enter)hooks[h].enter();if(cyrOn)applyCyr()}
addEventListener('hashchange',route);
$('#back').onclick=()=>{location.hash=prev&&prev!==cur?prev:PARENT[cur]};
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){location.hash=g.dataset.go;return}const a=e.target.closest('[data-act=sos]');if(a)doSOS();const c=e.target.closest('[data-act=cam]');if(c){location.hash='ai';$('#camIn').click()}});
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
function drawR(){const r=$('#radar');if(mode==='tasbeh'){r.style.display='none';return}r.style.display='';
 if(mode==='tavof'){const s=100/60,tr=G.trail.map(([x,y])=>`${(x*s).toFixed(1)},${(-y*s).toFixed(1)}`).join(' '),last=G.trail[G.trail.length-1];
  r.innerHTML=`<circle r="${25*s}" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/><circle r="${50*s}" fill="none" stroke="var(--line)" stroke-dasharray="3 3"/><text x="0" y="${-50*s-4}" text-anchor="middle" font-size="8" fill="var(--mut)">50 m</text>${G.start!=null?`<line x1="0" y1="0" x2="${Math.cos(G.start)*95}" y2="${-Math.sin(G.start)*95}" stroke="var(--au)" stroke-width="1.5" stroke-dasharray="4 3"/>`:''}<rect x="-9" y="-9" width="18" height="18" fill="#141414"/><rect x="-9" y="-4" width="18" height="3" fill="#E3B341"/>${tr?`<polyline points="${tr}" fill="none" stroke="var(--em)" stroke-width="2" stroke-linejoin="round" opacity=".7"/>`:''}${last?`<circle cx="${last[0]*s}" cy="${-last[1]*s}" r="6" fill="var(--au)" stroke="#fff" stroke-width="2"/>`:''}<text x="0" y="92" text-anchor="middle" font-size="9" fill="var(--mut)">Ka'ba atrofidagi harakat</text>`}
 else{const y=t=>70-t*140,t=G.t;r.innerHTML=`<line x1="0" y1="70" x2="0" y2="-70" stroke="var(--line)" stroke-width="10" stroke-linecap="round"/><circle cx="0" cy="70" r="12" fill="var(--em)"/><text x="18" y="74" font-size="11" fill="currentColor">Safo</text><circle cx="0" cy="-70" r="12" fill="var(--em)"/><text x="18" y="-66" font-size="11" fill="currentColor">Marva</text>${G.trail.length?`<circle cx="0" cy="${y(t)}" r="8" fill="var(--au)" stroke="#fff" stroke-width="2"/>`:''}<text x="-92" y="0" font-size="9" fill="var(--mut)">${cnt.say} / 7</text>`}}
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
function drawD(){const q=($('#duaQ').value||'').toLowerCase();$('#duaList').innerHTML=DUAS.filter(d=>(d.t+d.k).toLowerCase().includes(q)).map(d=>`<div class="card dua"><b>${d.t}</b><div class="ar" lang="ar">${d.ar}</div><div class="tr">${d.tr}</div><div>${d.m}</div><div class="row" style="margin-top:10px"><button class="btn gh" data-copy="${esc(d.ar+'\n'+d.tr+'\n'+d.m)}">Nusxa olish</button><span class="tag">Audio — tez orada</span></div></div>`).join('')||'<p class="mut">Topilmadi</p>';if(cyrOn)applyCyr()}
$('#duaQ').addEventListener('input',drawD);
document.addEventListener('click',e=>{const c=e.target.closest('[data-copy]');if(c){navigator.clipboard?.writeText(c.dataset.copy).then(()=>toast('Nusxa olindi'),()=>toast('Nusxa olib bo\'lmadi'))}});

/* places */
const PL=[['Masjidul Harom','Makka',21.4225,39.8262,''],['Mehmonxonam','Al Safwa Tower · namuna',21.4189,39.8256,'au'],['Guruh uchrashuv nuqtasi','1-darvoza (Qirol Abdulaziz) · namuna',21.4219,39.8247,'au'],['Masjidun Nabaviy','Madina',24.4672,39.6112,''],['Qubo masjidi','Madina',24.4393,39.6173,'']];
$('#places').innerHTML=PL.map(([n,s,la,lo,c])=>`<div class="card pl"><span class="pin ${c}">${ico('pin',22)}</span><div style="flex:1"><b>${n}</b><div class="mut">${s}</div></div><a class="btn gh" style="text-decoration:none" href="https://www.google.com/maps/search/?api=1&query=${la},${lo}" target="_blank" rel="noopener">Yo'l</a></div>`).join('');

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
 $('#mems').innerHTML=`<div class="mem" data-me="1"><span class="av" style="background:#2C7BE5">Men</span><div style="flex:1"><b>Siz</b><div class="mut">${me?(sharing?'Joylashuv ulashilmoqda':'Faqat sizga ko\'rinadi'):'Joylashuv noma\'lum'}${sosOn?' · <b style="color:var(--red)">SOS</b>':''}</div></div></div>`+list.map(m=>`<div class="mem" data-m="${esc(m.id)}"><span class="av" style="background:${m.sos?'var(--red)':esc(m.color||'#0B5D4B')}">${esc(ini(m.name))}</span><div style="flex:1"><b>${esc(m.name)}</b>${m.role?` <span class="tag">${esc(m.role)}</span>`:''}<div class="mut">${m.sos?'<b style="color:var(--red)">SOS — yordam so\'ramoqda</b> · ':''}${fmtD(m.d)} ${me?'sizdan':'Ka\'badan'} · ${ago(m.ts)}</div></div><span class="mut">›</span></div>`).join('');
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
const MS=[['Jamshid (rahbar)','Bugun 05:10','Bomdoddan keyin 1-darvoza oldida yig\'ilamiz. Ehrom kiyimlaringizni tayyorlab qo\'ying.'],['Jamshid (rahbar)','Kecha 21:40','Ertaga soat 09:00 da Madinaga avtobus jo\'naydi. Avtobus № 3.'],['Turfirma','Kecha 18:00','Barcha pasportlar rahbarda. Savollar bo\'lsa, qo\'ng\'iroq qiling.']];
function drawMsgs(list){$('#msgs').innerHTML=list.map(([a,t,m,n])=>`<div class="msg"${n?' style="border-color:var(--em)"':''}><b>${esc(a)}</b> <small>${esc(t)}</small><div>${esc(m)}</div></div>`).join('');if(cyrOn)applyCyr()}
let seenMsg=store.get('seenMsg',0);
async function loadMsgs(){try{const j=await api('/api/groups/'+gid+'/messages');if(!j.messages||!j.messages.length)throw 0;
 const tf=ts=>new Date(ts).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});const last=j.messages[j.messages.length-1].ts;
 if(last>seenMsg&&seenMsg){toast('Yangi xabar: '+j.messages[j.messages.length-1].text.slice(0,60))}seenMsg=last;store.set('seenMsg',last);
 drawMsgs(j.messages.slice().reverse().map(m=>[m.from,tf(m.ts),m.text,1]))}catch(e){drawMsgs(MS)}}
drawMsgs(MS);
hooks.guruh={enter(){drawGroupSel();drawDurs();liveTxt();initMap();setTimeout(()=>{gmap&&gmap.invalidateSize();loadGroup().then(()=>{if(!hooks.guruh.fitted){fitAll();hooks.guruh.fitted=1}})},60);clearInterval(pollT);loadMsgs();pollT=setInterval(()=>{if(sharing&&Date.now()>shareUntil){setShare(false);toast('Joylashuv ulashish muddati tugadi')}loadGroup();pushMe();loadMsgs()},5000)},leave(){clearInterval(pollT);pollT=null}};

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

/* Mehmonxona yaqinidagi joylar (OpenStreetMap / Overpass) */
const NC=[['bozor','Bozorlar','["amenity"="marketplace"]',5000,'market souq'],['savdo','Savdo markazlari','["shop"~"^(mall|department_store|supermarket)$"]',3000,'shopping mall'],['tilla','Tilla bozori','["shop"="jewelry"]',4000,'gold souq'],['avto','Avtomobil bozori','["shop"="car"]',20000,'car market'],['dori','Dorixona','["amenity"="pharmacy"]',2000,'pharmacy'],['taom','Oshxonalar','["amenity"~"^(restaurant|fast_food)$"]',1500,'restaurant'],['valyuta','Valyuta ayirboshlash','["amenity"="bureau_de_change"]',3000,'money exchange'],['shifo','Shifoxona','["amenity"~"^(hospital|clinic)$"]',5000,'hospital']];
let ncat='bozor';const nearCache={};
$('#nearCats').innerHTML=NC.map(([k,n])=>`<button type="button" data-n="${k}">${n}</button>`).join('');
const gq=(q)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q+' near '+hotel.lat.toFixed(5)+','+hotel.lon.toFixed(5))}`;
async function drawNear(){$('#hotelName').textContent=hotel.name;$('#hotelSub').textContent=`${hotel.city} · ${hotel.lat.toFixed(4)}, ${hotel.lon.toFixed(4)}`;
 $$('#nearCats button').forEach(b=>{b.style.background=b.dataset.n===ncat?'var(--em)':'';b.style.color=b.dataset.n===ncat?'#fff':''});
 const c=NC.find(z=>z[0]===ncat),key=ncat+hotel.lat.toFixed(3)+hotel.lon.toFixed(3);
 $('#nearList').innerHTML='<p class="mut">Qidirilmoqda…</p>';$('#nearNote').textContent='';
 let rows=nearCache[key]||store.get('near_'+key,null);
 if(!rows){try{const q=`[out:json][timeout:15];(nwr${c[2]}(around:${c[3]},${hotel.lat},${hotel.lon}););out center 40;`;
   const r=await fetch('https://overpass-api.de/api/interpreter',{method:'POST',body:'data='+encodeURIComponent(q),headers:{'content-type':'application/x-www-form-urlencoded'}});if(!r.ok)throw 0;const j=await r.json();
   rows=j.elements.map(e=>{const la=e.lat??e.center?.lat,lo=e.lon??e.center?.lon,tg=e.tags||{};return{n:tg['name:uz']||tg['name:en']||tg.name||'',ar:tg.name&&tg.name!==(tg['name:en']||'')?tg.name:'',la,lo}}).filter(r=>r.n&&r.la).map(r=>Object.assign(r,{d:dist([hotel.lat,hotel.lon],[r.la,r.lo])})).sort((a,b)=>a.d-b.d).slice(0,12);
   nearCache[key]=rows;store.set('near_'+key,rows)}catch(e){rows=null}}
 if(ncat!==c[0])return;
 if(rows&&rows.length){$('#nearList').innerHTML=rows.map(r=>`<div class="mem"><span class="av" style="background:var(--em)">${ico('pin',18)}</span><div style="flex:1"><b>${esc(r.n)}</b><div class="mut">${fmtD(r.d)} · ${Math.max(1,Math.round(r.d/80))} daq piyoda</div></div><a class="btn gh" style="text-decoration:none" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${r.la},${r.lo}&travelmode=walking">Yo'l</a></div>`).join('');$('#nearNote').textContent='Ma\'lumot: © OpenStreetMap hissadorlari. Ish vaqtini joyida aniqlang.'}
 else $('#nearList').innerHTML=`<p class="mut">${rows?'Yaqin atrofda topilmadi.':'Ro\'yxatni yuklab bo\'lmadi (internet kerak).'} Xaritada qidirib ko'ring:</p><a class="btn" style="text-decoration:none;display:inline-grid;place-items:center" target="_blank" rel="noopener" href="${gq(c[4])}">${c[1]} — xaritada qidirish</a>`;
 if(cyrOn)applyCyr()}
$('#nearCats').addEventListener('click',e=>{const b=e.target.closest('[data-n]');if(b){ncat=b.dataset.n;drawNear()}});
$('#hotelHere').onclick=()=>{if(!('geolocation' in navigator)){toast('GPS mavjud emas');return}
 navigator.geolocation.getCurrentPosition(p=>{const la=p.coords.latitude,lo=p.coords.longitude,city=dist([la,lo],[24.47,39.61])<dist([la,lo],KAABA)?'Madina':'Makka';hotel={city,name:'Mehmonxonam',lat:la,lon:lo};store.set('hotel',hotel);toast('Mehmonxona joylashuvi saqlandi');drawNear();drawPT()},()=>toast('GPS ruxsati berilmadi'),{enableHighAccuracy:true,timeout:15000})};

/* ziyorat joylari */
const ZJ={Makka:[['Masjidul Harom','Ka\'ba joylashgan masjid; tavof va sa\'y shu yerda.'],['Jabal an-Nur (Hiro g\'ori)','Payg\'ambarimizga ilk vahiy nozil bo\'lgan g\'or joylashgan tog\'.'],['Savr g\'ori','Hijrat chog\'ida Payg\'ambarimiz va Abu Bakr yashiringan g\'or.'],['Arafot','Haj kuni (9-Zulhijja) vuquf qilinadigan maydon; Jabal ar-Rahma.'],['Mino','Haj kunlarida tunaladigan va jamarotlar joylashgan vodiy.'],['Muzdalifa','Arafotdan keyin tunaladigan joy.']],
Madina:[['Masjidun Nabaviy','Payg\'ambarimiz masjidi va Ravzai sharif (ziyorat Nusuk orqali bron qilinadi).'],['Qubo masjidi','Islomdagi birinchi masjid.'],['Qiblatayn masjidi','Qibla yo\'nalishi o\'zgargan masjid.'],['Uhud tog\'i','Uhud jangi bo\'lib o\'tgan joy va shahidlar qabristoni.'],['Jannatul Baqi\'','Madinaning tarixiy qabristoni.']]};
let zc='Makka';function drawZ(){$('#zList').innerHTML=ZJ[zc].map(([n,d])=>`<div class="card"><b>${n}</b><div class="mut">${d}</div></div>`).join('');$$('#zSeg button').forEach(b=>b.classList.toggle('on',b.dataset.z===zc));if(cyrOn)applyCyr()}
$('#zSeg').addEventListener('click',e=>{const b=e.target.closest('[data-z]');if(b){zc=b.dataset.z;drawZ();if(hotel.name!=='Mehmonxonam'){hotel=Object.assign({city:zc},HOTELS[zc]);store.set('hotel',hotel);drawNear();drawPT()}}});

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
[/ravza|nusuk|ruxsat/i,[['@https://www.nusuk.sa/','Nusuk\'ni ochish']],[]],
[/haj|arafot|mino|muzdalifa|jamarot/i,[['umra','Haj bosqichlari']],["Arafot kuni nima qilinadi?"]],
[/pul|valyuta|riyol|kurs|dollar/i,[['yordam','Valyuta kalkulyatori']],[]],
[/shifokor|kasal|911|997|tez yordam/i,[['yordam','Favqulodda raqamlar']],[]],
[/mehmonxona|bozor|do.?kon|tilla/i,[['xarita','Yaqin joylar']],[]]];
function aiExtras(q){const m=ACT.find(([r])=>r.test(q));if(!m)return'';const [,acts,fu]=m;
 return (acts.length?`<div class="aact">${acts.map(([id,t])=>id[0]==='@'?`<a href="${id.slice(1)}" target="_blank" rel="noopener">${t} ↗</a>`:`<a href="#${id}">${t} →</a>`).join('')}</div>`:'')+(fu.length?`<div class="chips fu">${fu.map(f=>`<button type="button" data-q="${esc(f)}">${f}</button>`).join('')}</div>`:'')}
function thinking(on){$('#orb').classList.toggle('think',on);$('#v-ai').classList.add('chatting')}
async function say(q){thinking(true);const c=$('#chat');c.insertAdjacentHTML('beforeend',`<div class="bub me">${esc(q)}</div>`);
 c.insertAdjacentHTML('beforeend','<div class="bub ai" id="typing"><span class="mut">Ziyorat AI yozmoqda…</span></div>');$('#typing').scrollIntoView({block:'nearest',behavior:'smooth'});
 hist.push({role:'user',content:q});let html;
 try{const j=await api('/api/chat',{method:'POST',body:JSON.stringify({messages:hist.slice(-10)})});if(!j.reply)throw 0;hist.push({role:'assistant',content:j.reply});html=`${md(j.reply)}<small>Claude AI · tasdiqlangan baza asosida</small>`}
 catch(e){const a=localAnswer(q);hist.pop();html=a?`${md(a.reply)}<small>Oflayn baza · ${esc(a.src)}</small>`:'Bu savol bo\'yicha tasdiqlangan ma\'lumot oflayn bazada yo\'q. Internet ulanganda AI to\'liq javob beradi yoki guruh rahbaringizga murojaat qiling.<small>Oflayn rejim</small>'}
 const t=$('#typing');t.removeAttribute('id');t.innerHTML=html+aiExtras(q);thinking(false);if(cyrOn)applyCyr();t.scrollIntoView({block:'nearest',behavior:'smooth'})}
$('#chat').innerHTML='';const _x='<div class="bub ai">Assalomu alaykum! Men Ziyorat AI — Haj va Umra bo\'yicha yordamchingizman. Amallar, duolar, safar va xavfsizlik haqida so\'rang.</div>';
$('#chips').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)say(b.dataset.q)});
$('#chat').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)say(b.dataset.q)});
document.addEventListener('click',e=>{if(e.target.closest('[data-ai=ask]')){$('#askQ').focus()}});
$('#camBtn').onclick=()=>$('#camIn').click();
function shrink(file){return new Promise((ok,fail)=>{const img=new Image(),u=URL.createObjectURL(file);img.onload=()=>{const m=1280,k=Math.min(1,m/Math.max(img.width,img.height)),c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);c.getContext('2d').drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(u);ok(c.toDataURL('image/jpeg',0.82))};img.onerror=()=>{URL.revokeObjectURL(u);fail()};img.src=u})}
$('#camIn').addEventListener('change',async e=>{const f=e.target.files&&e.target.files[0];e.target.value='';if(!f)return;let data;try{data=await shrink(f)}catch(x){toast('Rasmni o\'qib bo\'lmadi');return}
thinking(true);
 const c=$('#chat');c.insertAdjacentHTML('beforeend',`<div class="bub me"><img src="${data}" alt="Yuborilgan rasm" style="max-width:100%;border-radius:10px;display:block"><div style="margin-top:6px">Shu rasmni tarjima qiling</div></div>`);
 c.insertAdjacentHTML('beforeend','<div class="bub ai" id="typing"><span class="mut">Ziyorat AI rasmni o\'qimoqda…</span></div>');$('#typing').scrollIntoView({block:'nearest',behavior:'smooth'});
 let html;try{const j=await api('/api/vision',{method:'POST',body:JSON.stringify({image:data,mime:'image/jpeg',note:$('#askQ').value.trim()})});if(!j.reply)throw 0;html=`${md(j.reply)}<small>Claude AI · rasm tarjimasi</small>`}
 catch(x){html='Rasm tarjimasi uchun internet va AI server kerak. Server ulanganda Claude rasmdagi yozuvni o\'qib, o\'zbekchaga tarjima qiladi.<small>Oflayn rejim</small>'}
 const t=$('#typing');t.removeAttribute('id');t.innerHTML=html;thinking(false);if(cyrOn)applyCyr();t.scrollIntoView({block:'nearest',behavior:'smooth'})});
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
try{if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{})}catch(e){}

/* profil: Telegram orqali kirish, oila a'zolari, safar bosqichlari */
function syncGroup(){if(ZA.token())ZA.req('/api/me/group',{method:'POST',body:JSON.stringify({groupId:gid})}).catch(()=>{})}
const linkBtn=(href,t)=>`<a class="btn gh" href="${href}" style="text-decoration:none;display:inline-grid;place-items:center">${t}</a>`;
async function renderProf(){const el=$('#prof');el.innerHTML='<div class="card mut">Yuklanmoqda…</div>';const m=await ZA.me();
 if(m&&m.offline){el.innerHTML='<div class="card">Server bilan aloqa yo\'q. Internetni tekshirib, qayta oching.</div>';return}
 if(!m){el.innerHTML=`<div class="card"><h2 style="font-size:22px;margin-bottom:4px">Ziyoratchi sifatida kirish</h2><div id="profLogin"></div></div>
<div class="card"><b>Oila a'zosimisiz?</b><p class="mut" style="margin:4px 0 10px">Yaqiningiz safarini kuzatish uchun alohida sahifa. Ziyoratchidan taklif kodini oling.</p>${linkBtn('oila/','Oila sahifasiga o\'tish')}</div>
<div class="card"><b>Turfirma operatorimisiz?</b><p class="mut" style="margin:4px 0 10px">Guruhlar, SOS va xabarlar paneli.</p>${linkBtn('turfirma/','Turfirma paneli')}</div>`;
  ZA.loginBox($('#profLogin'),{role:'ziyoratchi',values:{name:store.get('myname','')},onDone:u=>{store.set('myname',u.name);syncGroup();toast('Xush kelibsiz, '+u.name);renderProf()}});if(cyrOn)applyCyr();return}
 const u=m.user;
 if(u.role!=='ziyoratchi'){el.innerHTML=`<div class="card"><b>${esc(u.name)}</b><p class="mut" style="margin:4px 0 10px">Siz ${esc(u.roleName)} sifatida kirgansiz.</p><div class="row">${linkBtn(u.role==='oila'?'oila/':'turfirma/',u.role==='oila'?'Oila sahifasi':'Turfirma paneli')}<button class="btn gh" data-pa="logout">Chiqish</button></div></div>`;return}
 store.set('myname',u.name);
 el.innerHTML=`<div class="card"><div class="row" style="gap:14px;flex-wrap:nowrap"><span class="av" style="background:var(--em);width:52px;height:52px">${esc(ini(u.name))}</span><div style="flex:1"><b style="font-size:20px">${esc(u.name)}</b><div class="mut">${esc(u.phone)} · Telegram orqali tasdiqlangan</div><div class="mut">Guruh № ${esc(u.groupId||gid)}</div></div></div></div>
<div class="ttl"><h2>Safar bosqichlari</h2><span class="tag">Oilangiz ko'radi</span></div>
<div class="card">${m.stages.map(([k,t])=>`<label class="chk"><input type="checkbox" data-st="${k}" ${m.done.includes(k)?'checked':''}><span>${t}</span></label>`).join('')}<p class="note">Belgilagan bosqichingiz oila a'zolaringizga Telegram orqali darhol yuboriladi.</p></div>
<div class="ttl"><h2>Oila a'zolari</h2></div>
<div class="card">${m.family.length?m.family.map(f=>`<div class="row" style="justify-content:space-between;min-height:48px"><span>${esc(f.name)}</span><button class="btn gh" data-rmf="${esc(f.id)}">Olib tashlash</button></div>`).join(''):'<p class="mut" style="margin:0">Hali hech kim ulanmagan.</p>'}
<button class="btn au" data-pa="invite" style="width:100%;margin-top:12px">Oila a'zosini taklif qilish</button><div id="famCode"></div>
<p class="note">Oila a'zosi safar bosqichlaringizni, SOS va siz ulashgan joylashuvni ko'radi. Ruxsatni istalgan vaqtda olib tashlashingiz mumkin.</p></div>
<div class="card"><b>Telegram bot</b><p class="mut" style="margin:4px 0 0">Guruh xabarlari, SOS javobi va har kuni ertalab foydali maslahat botga keladi. Botda /maslahat, /holat, /yordam; kundalik xabarlarni o'chirish — /obuna.</p></div>
<button class="btn gh" data-pa="logout" style="width:100%">Chiqish</button>`;if(cyrOn)applyCyr()}
$('#prof').addEventListener('change',async e=>{const c=e.target.closest('[data-st]');if(!c)return;try{await ZA.req('/api/me/stage',{method:'POST',body:JSON.stringify({stage:c.dataset.st,done:c.checked})});toast(c.checked?'Belgilandi, oilangizga yuborildi':'Belgi olib tashlandi')}catch(x){c.checked=!c.checked;toast('Server bilan aloqa yo\'q')}});
$('#prof').addEventListener('click',async e=>{
 const s=e.target.closest('[data-share]');if(s){const url=s.dataset.share,t='Ziyorat AI: safarimni kuzatish uchun shu havolani oching';
  if(navigator.share)navigator.share({title:'Ziyorat AI',text:t,url}).catch(()=>{});else navigator.clipboard?.writeText(url).then(()=>toast('Havola nusxalandi'),()=>toast('Nusxa olib bo\'lmadi'));return}
 const b=e.target.closest('[data-pa],[data-rmf]');if(!b)return;
 if(b.dataset.rmf){ask('Olib tashlansinmi?','Bu oila a\'zosi endi safaringizni kuzata olmaydi.',async()=>{try{await ZA.req('/api/family/remove',{method:'POST',body:JSON.stringify({id:b.dataset.rmf})});renderProf()}catch(x){toast('Xato: '+x.message)}});return}
 if(b.dataset.pa==='logout'){await ZA.logout();toast('Profildan chiqdingiz');renderProf();return}
 if(b.dataset.pa==='invite'){try{const j=await ZA.req('/api/family/invite',{method:'POST'});const url=location.origin+location.pathname.replace(/[^/]*$/,'')+'oila/?invite='+j.code;
  $('#famCode').innerHTML=`<div style="text-align:center;margin-top:14px"><div class="mut">Taklif kodi (${j.days} kun amal qiladi)</div><div style="font:700 34px Lora,serif;letter-spacing:.2em;color:light-dark(var(--em),var(--au2))">${esc(j.code)}</div><div id="famQr" style="background:#fff;border-radius:12px;padding:8px;display:inline-block;margin:8px 0"></div><div class="mut" style="word-break:break-all">${esc(url)}</div><div class="row" style="justify-content:center;margin-top:8px"><button class="btn" data-share="${esc(url)}">Yuborish</button></div></div>`;
  try{const q=qrcode(0,'M');q.addData(url);q.make();$('#famQr').innerHTML=q.createSvgTag({cellSize:4,margin:1,scalable:true});const sv=$('#famQr svg');if(sv){sv.style.width='170px';sv.style.height='auto'}}catch(x){}}catch(x){toast('Xato: '+x.message)}}});
hooks.profil={enter:renderProf};
hooks.oila={enter(){if(!ZA.token())return;ZA.me().then(m=>{if(!m||!m.user||m.user.role!=='ziyoratchi')return;
 $('#tl').innerHTML=m.stages.map(([k,t])=>`<li class="${m.done.includes(k)?'d':''}"><b>${t}</b><div class="mut">${m.done.includes(k)?'Belgilangan':'Kutilmoqda'}</div></li>`).join('');
 $('#tlNote').innerHTML=`${m.family.length} ta oila a'zosi kuzatmoqda. Bosqichlarni <a href="#profil">Profilim</a> da belgilang.`;if(cyrOn)applyCyr()})}};

drawSteps();drawC();drawR();drawD();drawO();calcJ();drawP();drawQ();drawZ();drawPh();fx();drawPT();drawNear();route();handleJoin();
}
