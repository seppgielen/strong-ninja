// Strong Ninja: account verwijderen (vereist voor Play Store)
(()=>{const en=()=>document.documentElement.lang==='en';const T=(n,e)=>en()?e:n;
async function wipe(btn){const S=window.SN_AUTH;if(!S||!S.user())return;
if(!confirm(T('Weet je zeker dat je je account wilt verwijderen? Al je voortgang gaat weg.','Are you sure you want to delete your account? All progress will be lost.')))return;
if(prompt(T('Typ VERWIJDER om te bevestigen','Type DELETE to confirm'))!==T('VERWIJDER','DELETE'))return;
btn.disabled=true;btn.textContent='…';const {A,F,db,auth}=S.fb();const u=auth.currentUser;
const del=async(c,id)=>{try{await F.deleteDoc(F.doc(db,c,id))}catch(e){}};
try{let lc=null;try{const p=await F.getDoc(F.doc(db,'profiles',u.uid));lc=p.exists()&&p.data().nameLc}catch(e){}
if(lc)await del('usernames',lc);for(const c of['photos','profiles','presence','accounts','users'])await del(c,u.uid);
try{localStorage.removeItem('strongninja_shop')}catch(e){}
await A.deleteUser(u);alert(T('Je account is verwijderd. Tot ziens, ninja!','Your account has been deleted. Bye, ninja!'));location.reload()}
catch(e){btn.disabled=false;btn.textContent=T('🗑️ Account verwijderen','🗑️ Delete account');
alert(e&&e.code==='auth/requires-recent-login'?T('Log even uit en opnieuw in, en probeer dan nog eens.','Please log out and in again, then try once more.'):T('Dat lukte niet: ','That failed: ')+(e&&e.message||e))}}
function add(){const pv=document.querySelector('.socProf');if(!pv||pv.hidden||pv.querySelector('.snDel'))return;
const d=document.createElement('div');d.className='snDel';d.style.cssText='margin-top:18px;padding-top:12px;border-top:1px solid rgba(255,255,255,.12);text-align:center';
d.innerHTML=`<button type="button" style="background:transparent;color:#f87171;border:1px solid #f87171;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer">${T('🗑️ Account verwijderen','🗑️ Delete account')}</button><div style="font-size:12px;opacity:.6;margin-top:6px"><a href="privacy.html" target="_blank" style="color:inherit">${T('Privacybeleid','Privacy policy')}</a></div>`;
const b=d.querySelector('button');b.onclick=()=>wipe(b);pv.appendChild(d)}
new MutationObserver(add).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['hidden']})})();

// Strong Ninja: leeftijd (geboortemaand + jaar). Blijft privé: alleen in je eigen account (wordt mee bewaard in de cloud, niemand anders kan het lezen).
(()=>{const K='strongninja_age';const en=()=>document.documentElement.lang==='en';const T=(n,e)=>en()?e:n;
const get=()=>{try{const v=JSON.parse(localStorage.getItem(K)||'null');return v&&v.y?v:null}catch(e){return null}};
const age=()=>{const v=get();if(!v)return null;const n=new Date();let a=n.getFullYear()-v.y;if(n.getMonth()+1<v.m)a--;return a};
window.SN_AGE=age;
const M=()=>en()?['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']:['jan','feb','mrt','apr','mei','jun','jul','aug','sep','okt','nov','dec'];
function ask(force){if(document.getElementById('snAge'))return;const v=get()||{};const Y=new Date().getFullYear();
 const d=document.createElement('div');d.id='snAge';d.style.cssText='position:fixed;inset:0;z-index:99998;background:rgba(0,0,0,.65);display:grid;place-items:center;padding:16px;font-family:Inter,system-ui,sans-serif';
 let ys='';for(let y=Y-6;y>=Y-90;y--)ys+=`<option value="${y}" ${v.y===y?'selected':''}>${y}</option>`;
 d.innerHTML=`<div style="max-width:420px;width:100%;background:#0b2a33;color:#fff;border-radius:18px;padding:22px;text-align:center"><div style="font-size:38px">🎂</div><h2 style="margin:6px 0">${T('Wanneer ben je geboren?','When were you born?')}</h2><p style="opacity:.8;margin:0 0 14px;font-size:14px">${T('Nodig voor je groei-voorspelling en om de app veilig te houden. Alleen jij ziet dit.','Needed for your growth prediction and to keep the app safe. Only you can see this.')}</p>
 <div style="display:flex;gap:8px;justify-content:center;margin-bottom:14px"><select id="snAgeM" style="padding:10px;border-radius:10px;font-size:16px"><option value="">${T('Maand','Month')}</option>${M().map((x,i)=>`<option value="${i+1}" ${v.m===i+1?'selected':''}>${x}</option>`).join('')}</select><select id="snAgeY" style="padding:10px;border-radius:10px;font-size:16px"><option value="">${T('Jaar','Year')}</option>${ys}</select></div>
 <p id="snAgeE" style="color:#f87171;min-height:18px;margin:0 0 8px;font-size:14px"></p><button id="snAgeOk" style="width:100%;background:#16c6dc;color:#05252b;font-weight:900;border:0;border-radius:14px;padding:14px;cursor:pointer">${T('Opslaan','Save')}</button>${force?'':`<button id="snAgeX" style="width:100%;margin-top:8px;background:none;border:1px solid rgba(255,255,255,.3);color:#fff;border-radius:14px;padding:10px;cursor:pointer">${T('Annuleer','Cancel')}</button>`}</div>`;
 document.body.appendChild(d);
 d.querySelector('#snAgeOk').onclick=()=>{const m=+d.querySelector('#snAgeM').value,y=+d.querySelector('#snAgeY').value;if(!m||!y){d.querySelector('#snAgeE').textContent=T('Kies je maand en jaar.','Pick your month and year.');return}
  try{localStorage.setItem(K,JSON.stringify({m,y}));localStorage.setItem('sn_local_t',String(Date.now()))}catch(e){}d.remove();paint()};
 const x=d.querySelector('#snAgeX');if(x)x.onclick=()=>d.remove()}
// toon leeftijd in Mijn gegevens
function paint(){const pv=document.querySelector('.socProf');if(!pv||pv.hidden)return;let b=pv.querySelector('.snAgeRow');const a=age();
 if(!b){b=document.createElement('div');b.className='snAgeRow';b.style.cssText='margin-top:14px;padding:10px 12px;border-radius:12px;background:rgba(255,255,255,.06);display:flex;justify-content:space-between;align-items:center;gap:8px';const del=pv.querySelector('.snDel');pv.insertBefore(b,del||null)}
 b.innerHTML=`<span>🎂 ${T('Leeftijd','Age')}: <b>${a==null?'?':a}</b> <span style="opacity:.6;font-size:12px">(${T('alleen jij ziet dit','only you see this')})</span></span><button type="button" style="background:none;border:1px solid rgba(255,255,255,.3);color:inherit;border-radius:10px;padding:6px 10px;cursor:pointer">${T('Wijzig','Change')}</button>`;
 b.querySelector('button').onclick=()=>ask(false)}
new MutationObserver(paint).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden']});
// jonger dan 13: bestellen in de winkel alleen met akkoord van een ouder
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-order]');if(!b)return;const a=age();
 if(a!=null&&a<13&&!confirm(T('Je bent jonger dan 13. Is je ouder akkoord met deze bestelling?','You are under 13. Does your parent agree to this order?'))){e.stopPropagation();e.preventDefault()}},true);
// vraag het automatisch als het nog niet ingevuld is (na inloggen)
setInterval(()=>{try{if(window.SN_AUTH&&SN_AUTH.ready()&&!get()&&!document.querySelector('#snMove,.snIntro:not([hidden])'))ask(true)}catch(e){}},4000);
})();

// Strong Ninja: meer talen (via Google Translate) + platform bijhouden (playstore / oud / nieuw) voor de admin
(()=>{const en=()=>document.documentElement.lang==='en';const T=(n,e)=>en()?e:n;
const LANGS=[['nl','Nederlands'],['en','English'],['es','Español'],['fr','Français'],['de','Deutsch'],['pt','Português'],['it','Italiano'],['pl','Polski'],['ro','Română'],['tr','Türkçe'],['ru','Русский'],['uk','Українська'],['ar','العربية'],['ur','اردو'],['hi','हिन्दी'],['bn','বাংলা'],['zh-CN','中文'],['ja','日本語'],['ko','한국어'],['id','Bahasa Indonesia'],['tl','Filipino'],['sw','Kiswahili']];
const LK='strongninja_lang2';const cur=()=>{try{return localStorage.getItem(LK)||''}catch(e){return ''}};
const kill=()=>{const x='googtrans=;path=/;expires=Thu, 01 Jan 1970 00:00:00 GMT';document.cookie=x;document.cookie=x+';domain='+location.hostname};
function loadGT(to){const base=en()?'en':'nl';document.cookie='googtrans=/'+base+'/'+to+';path=/';if(window.google&&google.translate)return;
 let d=document.getElementById('gte');if(!d){d=document.createElement('div');d.id='gte';d.style.display='none';document.body.appendChild(d)}
 window.snGteInit=()=>{try{new google.translate.TranslateElement({pageLanguage:base,autoDisplay:false},'gte')}catch(e){}};
 const s=document.createElement('script');s.src='https://translate.google.com/translate_a/element.js?cb=snGteInit';document.head.appendChild(s)}
function pick(code){const was=cur();try{localStorage.setItem(LK,code);localStorage.setItem('sn_local_t',String(Date.now()))}catch(e){}
 if(code==='nl'||code==='en'){if((code==='en')!==en()){const b=document.getElementById('lang');if(b)b.click()}if(was&&was!=='nl'&&was!=='en'){kill();setTimeout(()=>location.reload(),150)}close();return}
 kill();document.cookie='googtrans=/'+(en()?'en':'nl')+'/'+code+';path=/';setTimeout(()=>location.reload(),150)}
// knop + lijst
const btn=document.createElement('button');btn.type='button';btn.className='socBtn snLangBtn notranslate';btn.title='Language';
const box=document.createElement('div');box.className='snLangBox notranslate';box.hidden=true;document.body.appendChild(box);
function paint(){const c=cur()||(en()?'en':'nl');const L=LANGS.find(x=>x[0]===c);btn.innerHTML=`🌐 <span>${L?L[1]:'Taal'}</span>`;const lg=document.getElementById('lang');if(lg&&!btn.isConnected)lg.parentNode.insertBefore(btn,lg)}
function open(){const c=cur()||(en()?'en':'nl');box.innerHTML=`<div class="snLangIn"><b>🌐 ${T('Kies je taal','Choose your language')}</b><div class="snLangGrid">${LANGS.map(([k,n])=>`<button type="button" data-l="${k}" class="${k===c?'on':''}">${n}</button>`).join('')}</div><p class="snLangP">${T('Andere talen dan Nederlands en Engels worden automatisch vertaald door Google Translate.','Languages other than Dutch and English are translated automatically by Google Translate.')}</p><button type="button" data-l="x" class="snLangX">${T('Sluiten','Close')}</button></div>`;box.hidden=false}
function close(){box.hidden=true}
btn.addEventListener('click',open);box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target===box)close();return}const l=b.dataset.l;if(l==='x'){close();return}pick(l)});
const st=document.createElement('style');st.textContent=`.snLangBox{position:fixed;inset:0;z-index:99990;background:rgba(0,0,0,.6);display:grid;place-items:center;padding:16px}.snLangBox[hidden]{display:none}.snLangIn{max-width:460px;width:100%;max-height:85vh;overflow:auto;background:#0b2a33;color:#fff;border-radius:18px;padding:18px;font-family:Inter,system-ui,sans-serif}.snLangGrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px;margin:12px 0}.snLangGrid button{padding:10px;border-radius:12px;border:2px solid transparent;background:rgba(255,255,255,.08);color:#fff;font-weight:700;cursor:pointer}.snLangGrid button.on{border-color:#16c6dc}.snLangP{font-size:12px;opacity:.7;margin:0 0 10px}.snLangX{width:100%;padding:10px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:none;color:#fff;cursor:pointer}.goog-te-banner-frame,iframe.skiptranslate,#goog-gt-tt,.goog-te-balloon-frame,.goog-tooltip{display:none!important}body{top:0!important}.snPlat{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:rgba(22,198,220,.18);color:#7fe3f0;font-size:11px;font-weight:700;vertical-align:middle}`;document.head.appendChild(st);
setInterval(paint,1500);
// gekozen taal toepassen bij het laden; naam van de app niet vertalen
{const c=cur();if(c&&c!=='nl'&&c!=='en')loadGT(c)}
{const c=cur();if(c&&c!=='nl'&&c!=='en'){let pend=false;const scan=()=>{pend=false;document.querySelectorAll('h1,h2,b,span,div,a,title').forEach(el=>{if(!el.classList.contains('notranslate')&&el.childElementCount===0&&/^\s*Strong Ninja\s*$/.test(el.textContent))el.classList.add('notranslate')})};new MutationObserver(()=>{if(!pend){pend=true;setTimeout(scan,700)}}).observe(document.body,{childList:true,subtree:true});scan()}}
// ---- platform: playstore / oud / nieuw ----
const OLD='https://galloping-friendly-cabinet-609.vscodeedu.app';
const plat=()=>{if(location.origin===OLD)return 'oud';try{if(document.referrer.indexOf('android-app://')===0||/[?&]src=twa/.test(location.search))sessionStorage.setItem('sn_twa','1');if(sessionStorage.getItem('sn_twa'))return 'playstore'}catch(e){}return 'nieuw'};
const P=plat();let lastW=0;
setInterval(async()=>{try{const S=window.SN_AUTH;if(!S||!S.ready||!S.ready()||!S.fb)return;const {F,db,auth}=S.fb();const u=auth.currentUser;if(!u||Date.now()-lastW<300000)return;lastW=Date.now();
 await F.setDoc(F.doc(db,'accounts',u.uid),{plat:P,platAt:F.serverTimestamp(),['p_'+P]:F.serverTimestamp()},{merge:true})}catch(e){}},5000);
// admin: label achter de naam in de spelerslijst
let PM=null,pmAt=0;const ms=v=>v&&v.toMillis?v.toMillis():0;const NM={playstore:'Play Store',oud:'oud',nieuw:'nieuw'};
function tag(a){if(!a)return '';const ps=['playstore','oud','nieuw'].filter(p=>a['p_'+p]);if(!ps.length)return a.plat?NM[a.plat]||'':'';if(ps.length===1)return NM[ps[0]];
 const last=ps.slice().sort((x,y)=>ms(a['p_'+y])-ms(a['p_'+x]))[0];return T('laatst in: ','last in: ')+NM[last]}
async function deco(){const bx=document.querySelector('.socAdm:not([hidden])');if(!bx)return;const rows=[...bx.querySelectorAll('.socRow')].filter(r=>!r.dataset.pl&&r.querySelector('[data-ai]'));if(!rows.length)return;
 if(!PM||Date.now()-pmAt>30000){try{const {F,db}=window.SN_AUTH.fb();const s=await F.getDocs(F.collection(db,'accounts'));PM={};s.docs.forEach(d=>PM[d.id]=d.data());pmAt=Date.now()}catch(e){return}}
 rows.forEach(r=>{r.dataset.pl='1';const s=tag(PM[r.querySelector('[data-ai]').dataset.ai]);const b=r.querySelector('.socN b');if(s&&b)b.insertAdjacentHTML('afterend',`<span class="snPlat notranslate">${s}</span>`)})}
setInterval(deco,1000);
})();

// Strong Ninja: wakkerstand (scherm blijft aan tijdens het trainen)
(()=>{const en=()=>document.documentElement.lang==='en';const K='strongninja_wake';let lock=null,want=false;try{want=localStorage.getItem(K)==='1'}catch(e){}
const ok=()=>'wakeLock' in navigator;
async function grab(){if(!want||!ok()||document.visibilityState!=='visible'||lock)return;try{lock=await navigator.wakeLock.request('screen');lock.addEventListener('release',()=>{lock=null;paint()})}catch(e){lock=null}paint()}
async function drop(){try{if(lock)await lock.release()}catch(e){}lock=null;paint()}
const btn=document.createElement('button');btn.type='button';btn.className='socBtn snWakeBtn notranslate';
function paint(){const on=want&&!!lock;btn.innerHTML=`${on?'☀️':'🌙'} <span>${en()?(on?'Awake on':'Stay awake'):(on?'Wakker aan':'Wakkerstand')}</span>`;btn.title=en()?'Keeps your screen on while you train':'Houdt je scherm aan tijdens het trainen';btn.setAttribute('aria-pressed',String(on));btn.style.cssText=on?'background:#fbbf24;color:#1f1300':'';const lg=document.getElementById('lang');if(lg&&!btn.isConnected)lg.parentNode.insertBefore(btn,lg)}
function toast(m){const t=document.getElementById('toast');if(!t)return;t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),2600)}
btn.addEventListener('click',async()=>{if(!ok()){toast(en()?'Your browser cannot keep the screen on. Try Chrome.':'Je browser kan het scherm niet aan houden. Probeer Chrome.');return}
 want=!(want&&lock);try{localStorage.setItem(K,want?'1':'0');localStorage.setItem('sn_local_t',String(Date.now()))}catch(e){}
 if(want){await grab();toast(lock?(en()?'Stay awake is on: your screen stays on.':'Wakkerstand aan: je scherm blijft aan.'):(en()?'Could not turn it on.':'Aanzetten lukte niet.'))}else{await drop();toast(en()?'Stay awake is off.':'Wakkerstand uit.')}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')grab()});
setInterval(()=>{paint();grab()},2000);})();
