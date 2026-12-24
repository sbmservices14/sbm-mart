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
function staffCard(){if(isRO())return '';const h=`<div class="card prem"><h4>👥 ${M3('ಸ್ಟಾಫ್ ಲಾಗಿನ್','Staff login','स्टाफ़ लॉगिन')}</h4><button data-see onclick="go('staffrep')">📊 ${M3('ಸ್ಟಾಫ್ ವರದಿ','Staff report','स्टाफ़ रिपोर्ट')}</button>`;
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
  else if(v.ok&&DB&&premium()&&staffList().length){const n0=D.filter(x=>x.staffId).length;await sbmCloudPull();const n=D.filter(x=>x.staffId).length-n0;
   if(n>0){toast(M3('ಸ್ಟಾಫ್‌ನಿಂದ ಹೊಸ ಮಾರಾಟ ಬಂದಿದೆ','New sales received from staff','स्टाफ़ से नई बिक्री आई'),4000);if(!document.querySelector('.mod')&&!document.activeElement.matches('input,select,textarea'))bgR()}}}catch(e){}checking=false}
setInterval(liveCheck,60000);document.addEventListener('visibilitychange',liveCheck);


/* ===== Staff report: who sold how much, to which customer, on which date ===== */
let SR={f:'',t:'',s:'',q:''};
const srFrom=()=>SR.f||today().slice(0,8)+'01',srTo=()=>SR.t||today();
const custName=x=>x.party?pn(x.party):(x.wn||x.wp||t('directCust'));
const staffName=id=>(byId(id)||{}).name||(D.find(x=>x.staffId==id&&x.by)||{}).by||'—';
function srBills(){const q=SR.q.trim().toLowerCase();
 return bills(tx().filter(x=>x.staffId&&x.dir=='S'&&x.date>=srFrom()&&x.date<=srTo()&&(!SR.s||x.staffId==SR.s))).filter(([k,a])=>!q||[custName(a[0]),a[0].wp,...a.map(x=>x.item+' '+(x.brand||''))].join(' ').toLowerCase().includes(q))}
function srGroup(B,key){const G=new Map();B.forEach(([k,a])=>{const id=key(a[0]);let g=G.get(id);if(!g)G.set(id,g={id,n:0,amt:0,disc:0,paid:0});g.n++;g.amt=r2(g.amt+tot_s(a));g.disc=r2(g.disc+sum(a,'disc'));g.paid=r2(g.paid+sum(a,'paid'))});return[...G.values()]}
const srHead=()=>[t('date'),M3('ಸ್ಟಾಫ್','Staff','स्टाफ़'),t('customer'),t('item'),t('amount')];
const srRows=B=>B.map(([k,a])=>[fd(a[0].date),staffName(a[0].staffId),custName(a[0]),a.map(x=>[x.item,x.brand,x.qty,x.unit].filter(Boolean).join(' ')).join(', '),tot_s(a)]);
function srView(){const B=srBills(),all=r2(B.reduce((s,[k,a])=>s+tot_s(a),0));
 docView({title:M3('ಸ್ಟಾಫ್ ವರದಿ','Staff report','स्टाफ़ रिपोर्ट')+' · '+(SR.s?staffName(SR.s)+' · ':'')+fd(srFrom())+' – '+fd(srTo()),file:'Staff_'+srFrom()+'_'+srTo(),phone:'',head:srHead(),rows:srRows(B).map(r=>[...r.slice(0,4),rs(r[4])]),foot:[[t('total'),rs(all)]]})}
function srCsv(){const q=v=>'"'+String(v??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';dl(new Blob(['\ufeff'+[srHead(),...srRows(srBills())].map(r=>r.map(q).join(',')).join('\n')],{type:'text/csv'}),'Staff_'+srFrom()+'_'+srTo()+'.csv')}
function srSet(k,v){SR[k]=v;r()}
V.staffrep=()=>{const B=srBills(),G=srGroup(B,x=>x.staffId).sort((a,b)=>b.amt-a.amt),days=srGroup(B,x=>x.date).sort((a,b)=>b.id.localeCompare(a.id)),cust=srGroup(B,custName).sort((a,b)=>b.amt-a.amt);
 const ids=[...new Set([...staffList().map(s=>s.id),...tx().filter(x=>x.staffId).map(x=>x.staffId)])],total=r2(G.reduce((s,g)=>s+g.amt,0)),paid=r2(G.reduce((s,g)=>s+g.paid,0));
 const table=(title,first,rows,label)=>`<div class="card w"><h4>${title}</h4><table><thead><tr><th>${first}<th class=n>${M3('ಬಿಲ್','Bills','बिल')}<th class=n>${t('discS')}<th class=n>${t('amount')}</tr></thead><tbody>${rows.map(g=>`<tr><td>${label(g.id)}<td class=n>${g.n}<td class=n>${fmt(g.disc)}<td class=n><b>${fmt(g.amt)}</b></tr>`).join('')||`<tr><td colspan=4>${NO()}</td></tr>`}</tbody></table></div>`;
 return `<div class="card prem"><h3>📊 ${M3('ಸ್ಟಾಫ್ ವರದಿ','Staff report','स्टाफ़ रिपोर्ट')}</h3><div class=g><label>${t('from')}<input type=date value="${srFrom()}" onchange="srSet('f',this.value)"></label><label>${t('to')}<input type=date value="${srTo()}" onchange="srSet('t',this.value)"></label>
 <label>${M3('ಸ್ಟಾಫ್','Staff','स्टाफ़')}<select onchange="srSet('s',this.value)"><option value="">${t('all')}</option>${ids.map(id=>`<option value="${esc(id)}" ${id==SR.s?'selected':''}>${esc(staffName(id))}</option>`).join('')}</select></label><label>${M3('ಗ್ರಾಹಕ / ಸಾಮಾನು ಹುಡುಕಿ','Search customer / item','ग्राहक / सामान खोजें')}<input value="${esc(SR.q)}" onchange="srSet('q',this.value)"></label></div>
 <div class=chips><button class=o onclick="SR.f=SR.t=today();r()">${t('cToday')}</button><button class=o onclick="SR.f=SR.t='';r()">${t('thisMonth')}</button><button onclick="srView()">👁 ${M3('ನೋಡಿ / ಪ್ರಿಂಟ್ / ಶೇರ್','View / Print / Share','देखें / प्रिंट / शेयर')}</button><button class=o onclick="srCsv()">📊 Excel</button></div>
 <h2>${t('total')}: ${fmt(total)}</h2><p class=mu>${t('paid')}: ${fmt(paid)} · ${t('balance')}: ${fmt(r2(total-paid))}</p></div>
 <div class=prem>${table(M3('ಸ್ಟಾಫ್ ಪ್ರಕಾರ','By staff','स्टाफ़ के अनुसार'),M3('ಸ್ಟಾಫ್','Staff','स्टाफ़'),G,id=>`<button class=o onclick="srSet('s','${esc(id)}')">${esc(staffName(id))}</button>`)}
 ${table(M3('ದಿನಾಂಕ ಪ್ರಕಾರ','By date','तारीख के अनुसार'),t('date'),days,fd)}${table(M3('ಗ್ರಾಹಕ ಪ್ರಕಾರ','By customer','ग्राहक के अनुसार'),t('customer'),cust,esc)}
 <div class=card><h4>🧾 ${M3('ಬಿಲ್‌ಗಳು','Bills','बिल')} (${B.length})</h4>${B.slice(0,200).map(([k,a])=>`<div style="border-bottom:1px solid var(--bd);padding:10px 0"><div class=li style="border:0;padding:0"><span><b>${esc(custName(a[0]))}</b><br><small class=mu>${fd(a[0].date)} · 🧑‍💼 ${esc(staffName(a[0].staffId))} · ${esc(a.map(x=>x.item+' '+(x.brand||'')).join(', '))}</small></span><b>${fmt(tot_s(a))}</b></div><div class=chips><button class=o onclick="billView('${esc(k)}')">👁</button>${isRO()?'':`<button class=o onclick="billEdit('${esc(k)}')">✏️</button><button class=o onclick="billDel('${esc(k)}')">🗑</button>`}</div></div>`).join('')||NO()}</div></div>`};
{const rep=V.rep;V.rep=()=>`<div class="card np"><button onclick="go('staffrep')">📊 ${M3('ಸ್ಟಾಫ್ ವರದಿ','Staff report','स्टाफ़ रिपोर्ट')}</button></div>`+rep()}

/* ===== Classic: Premium features are visible but cannot be used ===== */
function lockPremium(){if(premium())return;
 document.querySelectorAll('#m button[onclick^="sync("]').forEach(b=>b.closest('.card')?.classList.add('prem'));
 document.querySelectorAll('#m .prem').forEach(c=>{if(c.classList.contains('locked'))return;c.classList.add('locked');
  c.querySelectorAll('input,select,button:not([data-see])').forEach(e=>{e.disabled=true});
  if(c.classList.contains('card'))c.insertAdjacentHTML('afterbegin',`<div class=note>🔒 ${onlyMsg()} <button data-see onclick="upgrade()">👑 Premium</button></div>`)})}
new MutationObserver(lockPremium).observe(document.getElementById('m'),{childList:true});
document.head.append(Object.assign(document.createElement('style'),{textContent:'.locked :disabled{opacity:.45;cursor:not-allowed}'}));
