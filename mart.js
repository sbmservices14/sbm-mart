/* Classic / Premium, staff logins, one-device check */
const M3=(k,e,h)=>LANG=='en'?e:LANG=='hi'?h:k;
const premium=()=>(lic()||{}).edition!=='CLASSIC';
const onlyMsg=()=>M3('ಇದು Premium ಸದಸ್ಯರಿಗೆ ಮಾತ್ರ','Premium members only','केवल Premium सदस्यों के लिए');
const staffList=()=>D.filter(x=>x.type=='staff'&&!x.del);
async function staffHash(shop,name,pin){const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(shop+'|'+name.toLowerCase()+'|'+pin));return[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('')}
const staffUrl=()=>new URL('staff.html?s='+encodeURIComponent(lic().shopId),location.href).href;
async function staffSaved(){await sbmCloudSave();navigator.onLine?toast(M3('ಸೇವ್ ಆಗಿದೆ ✔','Saved ✔','सेव हुआ ✔')):alert(M3('ಇಂಟರ್ನೆಟ್ ಆನ್ ಮಾಡಿ sync ಆದ ನಂತರವೇ ಸ್ಟಾಫ್ ಬದಲಾವಣೆ ಜಾರಿಯಾಗುತ್ತದೆ','Staff changes apply only after this device syncs online','ऑनलाइन sync के बाद ही स्टाफ़ बदलाव लागू होगा'));r()}
const pinOk=p=>/^\d{6,8}$/.test(p||'');
async function addStaff(){const n=$('#sfn').value.trim(),p=$('#sfp').value;if(!premium())return toast(onlyMsg());
 if(!n||!pinOk(p)||staffList().some(s=>s.name.toLowerCase()==n.toLowerCase()))return toast(M3('ಹೊಸ ಹೆಸರು ಮತ್ತು 6–8 ಅಂಕೆಯ PIN ಹಾಕಿ','Enter a new name and a 6–8 digit PIN','नया नाम और 6–8 अंकों का PIN डालें'));
 put({id:'staff_'+uid(),type:'staff',name:n,h:await staffHash(lic().shopId,n,p)});staffSaved()}
async function resetPin(id){const x=byId(id),p=prompt(x.name+' — PIN (6–8)');if(!pinOk(p))return;x.h=await staffHash(lic().shopId,x.name,p);put(x);staffSaved()}
function delStaff(id){const x=byId(id);if(!confirm(x.name+' ✕ ?'))return;x.del=1;put(x);staffSaved()}
function copyStaff(){navigator.clipboard.writeText(staffUrl()).then(()=>toast('✔'),()=>prompt('Link',staffUrl()))}
function staffCard(){if(isRO())return '';const h=`<div class=card><h4>👥 ${M3('ಸ್ಟಾಫ್ ಲಾಗಿನ್','Staff login','स्टाफ़ लॉगिन')}</h4>`;
 if(!premium())return h+`<p class=mu>🔒 ${onlyMsg()}</p></div>`;
 return h+`<p class=mu style="word-break:break-all">${esc(staffUrl())}</p><button class=o onclick="copyStaff()">📋 ${M3('ಲಿಂಕ್ ಕಾಪಿ','Copy link','लिंक कॉपी')}</button>
 <div class=g><label>${M3('ಹೆಸರು','Name','नाम')}<input id=sfn></label><label>PIN<input id=sfp type=password inputmode=numeric maxlength=8></label></div><button onclick="addStaff()">➕ ${M3('ಸ್ಟಾಫ್ ಸೇರಿಸಿ','Add staff','स्टाफ़ जोड़ें')}</button>
 ${staffList().map(s=>{const sum=D.filter(x=>x.type=='txn'&&!x.del&&x.staffId==s.id&&x.date==today()).reduce((a,x)=>a+(+x.amt||0),0);return `<div class=li><span>${esc(s.name)}<br><small class=mu>${M3('ಇಂದು','Today','आज')} ₹${sum.toLocaleString('en-IN')}</small></span><span><button class=o onclick="resetPin('${s.id}')">🔑</button> <button class=o onclick="delStaff('${s.id}')">✕</button></span></div>`}).join('')}</div>`}
function planCard(){const p=premium(),c=lic();return `<div class="card plan ${p?'pro':''}"><b>${p?'👑 PREMIUM':'📴 CLASSIC'}${c.plan=='TRIAL'?' · TRIAL':''}</b><h3>${esc(c.shopName||'SBM Mart')}</h3>
 <p>${p?'✔':'✔ '+M3('ಬಿಲ್, ಸ್ಟಾಕ್, ಬಾಕಿ ಲೆಕ್ಕ (ಆಫ್‌ಲೈನ್)','Billing, stock, dues (offline)','बिल, स्टॉक, बकाया (ऑफ़लाइन)')+'<br>🔒'} ${M3('Online sync, Drive backup, ಸ್ಟಾಫ್ ಲಾಗಿನ್','Online sync, Drive backup, staff login','Online sync, Drive backup, स्टाफ़ लॉगिन')}</p>
 ${p?'':`<button onclick="upgrade()">👑 Premium</button>`}</div>`}
function upgrade(){window.open('https://wa.me/91'+SBM_SUPPORT_PHONE+'?text='+encodeURIComponent('SBM Mart Premium ಬೇಕು. Shop ID: '+lic().shopId))}
document.head.append(Object.assign(document.createElement('style'),{textContent:'.plan.pro{background:#0b3d27;color:#fff;border:2px solid #c9a227}.plan.pro b,.plan.pro h3{color:#f0d272}'}));
{const dash=V.dash,me=V.me;V.dash=()=>dash()+staffCard();V.me=()=>planCard()+me()+staffCard()}
/* Classic = this device only */
for(const n of ['sync','sbmCloudSave','sbmCloudPull','dailySnap'])if(typeof window[n]=='function'){const f=window[n];window[n]=async(...a)=>premium()?f(...a):undefined}
for(const n of ['gtoken','driveRestore'])if(typeof window[n]=='function'){const f=window[n];window[n]=(...a)=>{if(premium())return f(...a);toast(onlyMsg());return Promise.reject(new Error('premium'))}}
/* one device at a time: the old device signs out; staff sales arrive */
let checking=false;
async function liveCheck(){if(checking||document.hidden||!navigator.onLine)return;const c=lic();if(!c||!c.key)return;checking=true;
 try{const v=await sbmCall({action:'verify',key:c.key,device:sbmDevice()});
  if(v.status=='DEVICE_LIMIT'){localStorage.removeItem('sbmLicense');alert(M3('ಈ ಖಾತೆ ಈಗ ಬೇರೆ ಸಾಧನದಲ್ಲಿ ಲಾಗಿನ್ ಆಗಿದೆ. ಇಲ್ಲಿ ಬಳಸಲು Google ನಿಂದ ಮತ್ತೆ ಲಾಗಿನ್ ಆಗಿ.','This account is now in use on another device. Sign in with Google to use it here.','यह खाता दूसरे डिवाइस पर चल रहा है। यहाँ Google से फिर लॉगिन करें।'));location.reload()}
  else if(v.ok&&DB&&staffList().length)await sbmCloudPull()}catch(e){}checking=false}
setInterval(liveCheck,60000);document.addEventListener('visibilitychange',liveCheck);
