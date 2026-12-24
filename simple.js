/* Simple home, buy/sell, orders, reports */
const S3=(k,e,h)=>LANG=='en'?e:LANG=='hi'?h:k;
const rs=n=>'₹'+(+n||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const tot_s=a=>r2(a.reduce((s,x)=>s+(+x.amt||0),0));
const MODES=()=>[['Cash',S3('ನಗದು','Cash','नकद')],['QR','QR'],['Bank',S3('ಬ್ಯಾಂಕ್','Bank','बैंक')],['Pending',S3('ಬಾಕಿ','Credit','उधार')]];
const blank=d=>({dir:d||'S',wn:'',wp:'',mode:'Cash',rows:[],br:'',disc:'',paid:'',date:'',it:'',q:'',un:'',pr:'',am:'',order:''});
let F_s=blank(),HD=today(),RF=today(),RT=today(),ORD={};
const inpF=(o,k,label,extra='')=>`<label>${label}<input value="${esc(o[k]||'')}" oninput="${o===F_s?'F_s':'ORD'}.${k}=this.value" ${extra}></label>`;
/* day or period summary: money actually received / paid, by method */
function sums(from,to){const ok=x=>x.date>=from&&x.date<=to,T=tx().filter(ok),E=ex().filter(ok),m={};MODES().forEach(([k])=>m[k]=[0,0]);
 const add=(k,i,v)=>{(m[k]=m[k]||[0,0])[i]+=+v||0};
 T.forEach(x=>{const i=x.dir=='S'?0:1;add(x.mode=='Pending'||x.mode=='Partial'?'Cash':x.mode,i,x.paid);m.Pending[i]+=(+x.amt||0)-(+x.paid||0)});
 py().filter(ok).forEach(p=>add(p.mode,p.dir=='out'?1:0,p.amt));E.forEach(e=>add(e.mode,1,e.amt));
 return{T,S:T.filter(x=>x.dir=='S'),P:T.filter(x=>x.dir=='P'),E,m}}
const modeTable=d=>`<table style="width:100%;text-align:right"><tr><th style="text-align:left"></th><th>${S3('ಬಂದದ್ದು','In','आया')}</th><th>${S3('ಕೊಟ್ಟದ್ದು','Out','गया')}</th></tr>${MODES().map(([k,n])=>`<tr><td style="text-align:left;padding:5px 0">${n}</td><td><b>${rs(d.m[k][0])}</b></td><td>${rs(d.m[k][1])}</td></tr>`).join('')}</table>`;
const bills=a=>{const g=new Map();[...a].sort((x,y)=>(y.at||y.u||0)-(x.at||x.u||0)).forEach(x=>{const k=x.bid||x.id;if(!g.has(k))g.set(k,[]);g.get(k).push(x)});return[...g]};
const who=x=>x.party?pn(x.party):(x.wn||x.wp||t('directCust'));
const bigBtn=(i,n,f,c)=>`<button style="background:${c};padding:18px;font-size:17px" onclick="${f}">${i} ${n}</button>`;

V.dash=()=>{const d=sums(HD,HD);return `${isRO()?'':licWarn()}${noticeH()}
<div class=card><div class=g><h3 style="margin:0">📒 ${S3('ದಿನದ ಲೆಕ್ಕ','Day book','दिन का हिसाब')}</h3><input type=date value="${HD}" onchange="HD=this.value||today();r()"></div>
<div class=g><div>${S3('ಮಾರಾಟ','Sales','बिक्री')}<h2 style="margin:4px 0;color:var(--c2)">${rs(tot_s(d.S))}</h2></div><div>${S3('ಖರೀದಿ','Purchase','खरीद')}<h2 style="margin:4px 0">${rs(tot_s(d.P))}</h2></div></div>${modeTable(d)}</div>
<div class=tiles>${[['🧾',S3('ಮಾರಾಟ','Sell','बेचें'),"startBill('S')",'#157347'],['📦',S3('ಖರೀದಿ','Buy','खरीदें'),"startBill('P')",'#8a5a00'],['📋',S3('ಆರ್ಡರ್','Orders','ऑर्डर')+` (${L('order').filter(o=>o.shop==cur&&!o.st).length})`,"go('ordr')",'#0b5c8a'],['📊',S3('ರಿಪೋರ್ಟ್','Report','रिपोर्ट'),"go('rpt')",'#5b2a86'],['💰',S3('ಬಾಕಿ ಹಣ','Dues','बकाया'),"go('pay')",'#a5282c'],['👥',S3('ಖಾತೆದಾರರು','Accounts','खाते'),"go('parties')",'#2d5f8b'],['🧺',S3('ಸರಕು / ಸ್ಟಾಕ್','Stock','स्टॉक'),"go('stock')",'#4d6b1f'],['💸',S3('ಖರ್ಚು','Expense','खर्च'),"oldEntry('X')",'#7a4a2b'],['👤',S3('ನನ್ನ ವಿವರ','My profile','प्रोफ़ाइल'),"go('me')",'#444c55']].map(([i,n,f,c])=>`<button class=tile style="background:${c}" onclick="${f}"><span>${i}</span>${n}</button>`).join('')}</div>
<div class=card><h4>${S3('ಈ ದಿನದ ಬಿಲ್‌ಗಳು','Bills of this day','इस दिन के बिल')}</h4>${bills(d.T).map(([k,a])=>`<div class=li onclick="billView('${esc(k)}')"><span>${a[0].dir=='P'?'📦':'🧾'} ${esc(who(a[0]))}<br><small class=mu>${esc(a.map(x=>x.item).join(', '))}</small></span><b>${rs(tot_s(a))}</b></div>`).join('')||`<p class=mu>${S3('ಇನ್ನೂ ಬಿಲ್ ಇಲ್ಲ','No bills yet','अभी कोई बिल नहीं')}</p>`}</div>`+staffCard()};

/* one screen for both buying and selling */
function startBill(d){if(F_s.dir!=d||!F_s.rows.length)F_s=blank(d);go('bil')}
const items_s=()=>{const m={};[...tx()].sort((a,b)=>(a.u||0)-(b.u||0)).forEach(x=>{if(x.item&&!x.sm)m[x.item.toLowerCase()+'|'+F_s.dir]={item:x.item,brand:x.brand,unit:x.unit,price:x.price,d:x.dir}});return Object.values(m).filter(i=>i.d==F_s.dir)};
function pickI(){const i=items_s().find(i=>i.item==F_s.it);if(i){F_s.br=i.brand||'';F_s.un=i.unit||'';F_s.pr=i.price||'';calcI();r()}}
function calcI(){const a=F_s.q*F_s.pr;if(a){F_s.am=r2(a);const e=$('#sam');if(e)e.value=F_s.am}}
function addRow(){if(!F_s.it.trim()||!(+F_s.am>0))return toast(S3('ಸಾಮಾನು ಮತ್ತು ಮೊತ್ತ ಹಾಕಿ','Enter item and amount','सामान और राशि डालें'));F_s.rows.push({item:F_s.it.trim(),brand:F_s.br.trim(),qty:+F_s.q||'',unit:+F_s.q?F_s.un:'',price:+F_s.pr||0,amt:r2(+F_s.am)});F_s.br=F_s.it=F_s.q=F_s.un=F_s.pr=F_s.am='';r()}
function editRow(i){const x=F_s.rows.splice(i,1)[0];Object.assign(F_s,{it:x.item,br:x.brand||'',q:x.qty,un:x.unit,pr:x.price||'',am:x.amt||''});r();scrollTo(0,0)}
V.bil=()=>{const s=F_s.dir=='S';return `<div class=card><div class=chips><button class="${s?'':'o'}" onclick="F_s.dir='S';r()">🧾 ${S3('ಮಾರಾಟ','Sell','बेचें')}</button><button class="${s?'o':''}" onclick="F_s.dir='P';r()">📦 ${S3('ಖರೀದಿ','Buy','खरीदें')}</button></div>
<label>${S3('ಸಾಮಾನು','Item','सामान')}<input value="${esc(F_s.it)}" list=sil oninput="F_s.it=this.value" onchange=pickI()></label><datalist id=sil>${items_s().map(i=>`<option value="${esc(i.item)}">`).join('')}</datalist>
<button class=o onclick="localStorage.sbmMore=localStorage.sbmMore=='1'?'':'1';r()">${localStorage.sbmMore=='1'?'▲ '+S3('ವಿವರ ಮರೆಮಾಡಿ','Hide details','विवरण छिपाएँ'):'▼ '+S3('ಬ್ರ್ಯಾಂಡ್, ರಿಯಾಯಿತಿ, ದಿನಾಂಕ','Brand, discount, date','ब्रांड, छूट, तारीख')}</button>
${localStorage.sbmMore=='1'?`<div class=g>${inpF(F_s,'br',S3('ಬ್ರ್ಯಾಂಡ್','Brand','ब्रांड'),'list=brl')}${inpF(F_s,'disc',S3('ಬಿಲ್ ರಿಯಾಯಿತಿ ₹','Bill discount ₹','बिल छूट ₹'),'type=number inputmode=decimal')}${inpF(F_s,'date',S3('ದಿನಾಂಕ','Date','तारीख'),'type=date')}${inpF(F_s,'paid',S3('ಈಗ ಕೊಟ್ಟ ಹಣ ₹ (ಭಾಗಶಃ)','Paid now ₹ (part)','अभी दिया ₹'),'type=number inputmode=decimal')}</div><datalist id=brl>${[...new Set(tx().map(x=>x.brand).filter(Boolean))].map(b=>`<option value="${esc(b)}">`).join('')}</datalist><button class=o onclick="oldEntry(F_s.dir)">📝 ${S3('ಹಳೆಯ ಪೂರ್ಣ ಫಾರ್ಮ್','Full old form','पुराना पूरा फ़ॉर्म')}</button>`:''}
<div class=g>${inpF(F_s,'q',S3('ಪ್ರಮಾಣ','Qty','मात्रा'),'type=number inputmode=decimal onchange=calcI()')}${inpF(F_s,'un','kg / pc / L')}${inpF(F_s,'pr',S3('ದರ','Rate','दर'),'type=number inputmode=decimal onchange=calcI()')}${inpF(F_s,'am',S3('ಮೊತ್ತ ₹','Amount ₹','राशि ₹'),'id=sam type=number inputmode=decimal')}</div><button class=o onclick=addRow()>➕ ${S3('ಸಾಮಾನು ಸೇರಿಸಿ','Add item','सामान जोड़ें')}</button></div>
<div class=card>${F_s.rows.map((x,i)=>`<div class=li><span onclick="editRow(${i})">✏️ ${esc(x.item)} ${esc(x.brand||'')} ${x.qty||''} ${esc(x.unit)}</span><span>${rs(x.amt)} <button class=o onclick="F_s.rows.splice(${i},1);r()">✕</button></span></div>`).join('')}<h2>${S3('ಒಟ್ಟು','Total','कुल')}: ${rs(tot_s(F_s.rows))}</h2>
<div class=g>${inpF(F_s,'wn',s?S3('ಗ್ರಾಹಕ ಹೆಸರು','Customer','ग्राहक'):S3('ಸರಬರಾಜುದಾರ','Supplier','सप्लायर'))}${inpF(F_s,'wp',S3('ಮೊಬೈಲ್','Mobile','मोबाइल'),'inputmode=tel maxlength=10')}</div>
<div class=chips>${MODES().map(([k,n])=>`<button class="${F_s.mode==k?'':'o'}" onclick="F_s.mode='${k}';r()">${n}</button>`).join('')}</div><button style="width:100%" onclick=saveBill()>💾 ${S3('ಬಿಲ್ ಸೇವ್','Save bill','बिल सेव')}</button></div>`};
function saveBill(){if(isRO())return toast(t('roNo'));if(F_s.it.trim()&&+F_s.am>0)addRow();if(!F_s.rows.length)return toast(S3('ಸಾಮಾನು ಸೇರಿಸಿ','Add an item','सामान जोड़ें'));
 if(F_s.rows.some(x=>!(x.amt>0)))return toast(S3('✏️ ಒತ್ತಿ ದರ/ಮೊತ್ತ ಹಾಕಿ','Tap ✏️ and enter the rate','✏️ दबाकर दर डालें'),4000);
 const credit=F_s.mode=='Pending',wn=F_s.wn.trim(),wp=F_s.wp.trim();if(wp&&!waNum(wp))return toast(S3('ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ತಪ್ಪು','Wrong mobile number','गलत मोबाइल नंबर'));
 const sub_=tot_s(F_s.rows),disc=r2(+F_s.disc||0),net=r2(sub_-disc);if(disc<0||disc>sub_)return toast(t('badDisc'));
 const paidNow=credit?0:(F_s.paid===''?net:r2(+F_s.paid));if(paidNow<0||paidNow>net)return toast(t('badPaid'));const due=paidNow<net-.009;
 let party='';if(due){if(!wn)return toast(S3('ಬಾಕಿಗೆ ಹೆಸರು ಬೇಕು','Name is needed for credit','उधार के लिए नाम चाहिए'));const kind=F_s.dir=='P'?'S':'C';let p=PA().find(p=>p.kind==kind&&p.name.toLowerCase()==wn.toLowerCase());if(!p){p={id:uid(),type:'party',shop:cur,name:wn,phone:wp,addr:'',kind};put(p)}party=p.id}
 const bid=uid(),at=Date.now();let dr=disc,rem=paidNow;F_s.rows.forEach((x,i)=>{const last=i==F_s.rows.length-1,d=Math.min(x.amt,last?dr:r2(sub_?disc*x.amt/sub_:0)),n=r2(x.amt-d);dr=r2(dr-d);const pd=last?rem:Math.min(n,rem);rem=r2(rem-pd);
  put({id:uid(),bid,at,type:'txn',shop:cur,date:F_s.date||today(),dir:F_s.dir,party,...x,gross:x.amt,amt:n,disc:d,idisc:0,paid:pd,mode:F_s.mode,wn:party?'':wn,wp:party?'':wp})});
 const o=F_s.order&&byId(F_s.order);if(o){o.st=2;put(o)}HD=F_s.date||today();F_s=blank(F_s.dir);toast(t('saved'));r();billView(bid)}

/* one preview for bills, orders and reports: View, Share, PDF, Print */
function docView(o){const d=document.createElement('div');d.className='mod';
 const table=`<table style="width:100%;border-collapse:collapse"><tr>${o.head.map(h=>`<th style="text-align:left;border-bottom:2px solid #888;padding:4px">${esc(h)}</th>`).join('')}</tr>${o.rows.map(a=>`<tr>${a.map(c=>`<td style="border-bottom:1px solid #ccc;padding:4px">${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
 const body=`<h3 style="margin:0">${esc(biz().name)}</h3><p>${esc([biz().phone,biz().addr].filter(Boolean).join(' · '))}</p><h4>${esc(o.title)}</h4>${table}${o.foot.map(([l,v])=>`<p style="text-align:right;margin:4px">${esc(l)}: <b>${esc(v)}</b></p>`).join('')}`;
 d.innerHTML=`<div class=bx style="max-width:560px;max-height:90vh;overflow:auto">${body}<div class=chips><button data-a=share>📤 ${S3('ಶೇರ್','Share','शेयर')}</button><button data-a=print>🖨️ ${S3('ಪ್ರಿಂಟ್','Print','प्रिंट')}</button><button class=o data-a=pdf>⬇️ PDF</button>${o.extra||''}<button class=o data-a=x>✕</button></div></div>`;
 const file=()=>{const P=mkDoc();pHead(P,o.title,fd(today()));pTable(P,o.head.map(h=>({h,w:1/o.head.length})),o.rows.map(a=>a.map(String)),{foot:o.foot.map(([l,v])=>({l,v}))});pFoot(P);return new File([pdfBytes(P.pages)],o.file+'.pdf',{type:'application/pdf'})};
 d.onclick=e=>{const a=e.target.dataset.a;if(e.target==d||a=='x')return d.remove();
  if(a=='pdf')dl(file(),o.file+'.pdf');
  if(a=='share'){const f=file();if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:o.title}).catch(()=>{});else{dl(f,f.name);window.open('https://wa.me/'+(o.phone?'91'+o.phone:'')+'?text='+encodeURIComponent([biz().name,o.title,...o.rows.map(x=>x.join(' ')),...o.foot.map(x=>x.join(': '))].join('\n')),'_blank')}}
  if(a=='print'){const w=document.createElement('iframe');w.style.cssText='position:fixed;width:0;height:0;border:0';document.body.append(w);w.contentDocument.write('<meta charset=utf-8><body style="font:13px sans-serif">'+body);w.contentDocument.close();setTimeout(()=>{w.contentWindow.print();setTimeout(()=>w.remove(),60000)},200)}
  if(o.on&&o.on[a]){d.remove();o.on[a]()}};
 document.body.append(d)}
const itemHead=()=>[S3('ಸಾಮಾನು','Item','सामान'),S3('ಪ್ರಮಾಣ','Qty','मात्रा'),S3('ದರ','Rate','दर'),S3('ಮೊತ್ತ','Amount','राशि')];
function billView(k){const a=tx().filter(x=>(x.bid||x.id)==k);if(!a.length)return;const x=a[0],paid=r2(a.reduce((s,y)=>s+(+y.paid||0),0));
 docView({title:(x.dir=='S'?S3('ಮಾರಾಟ ಬಿಲ್','Sale bill','बिक्री बिल'):S3('ಖರೀದಿ ಬಿಲ್','Purchase bill','खरीद बिल'))+' · '+who(x)+' · '+fd(x.date),file:'Bill_'+x.date,phone:waNum(x.wp||(byId(x.party)||{}).phone),head:itemHead(),rows:a.map(y=>[(y.item+' '+(y.brand||'')).trim(),((y.qty||'')+' '+(y.unit||'')).trim(),y.price||'',rs(y.amt)]),
 foot:[...(sum(a,'disc')>0?[[S3('ರಿಯಾಯಿತಿ','Discount','छूट'),rs(sum(a,'disc'))]]:[]),[S3('ಒಟ್ಟು','Total','कुल'),rs(tot_s(a))],[S3('ಪಾವತಿ','Paid','भुगतान'),rs(paid)+' '+x.mode],[S3('ಬಾಕಿ','Balance','बाकी'),rs(tot_s(a)-paid)]],
 extra:`<button class=o data-a=del>🗑</button>`,on:{del:()=>{if(isRO())return toast(t('roNo'));if(confirm(t('delQ'))){a.forEach(y=>{y.del=1;put(y)});r()}}}})}

/* orders, including ones received on WhatsApp */
const OST=()=>[S3('ಬಾಕಿ','Pending','लंबित'),S3('ಸಿದ್ಧ','Ready','तैयार'),S3('ಕೊಟ್ಟಾಯಿತು','Delivered','दिया गया')];
/* "Rice 5 kg" / "ಅಕ್ಕಿ - 2" per line */
const parseLines=s=>String(s||'').split(/[\n,]+/).map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^(.*?)[\s\-:=]+(\d+(?:\.\d+)?)\s*([^\d\s]{0,8})$/);return m?{item:m[1].trim(),qty:+m[2],unit:m[3]}:{item:l,qty:'',unit:''}});
function saveOrder(){if(isRO())return toast(t('roNo'));if(!(ORD.name||'').trim()||!(ORD.note||'').trim())return toast(S3('ಹೆಸರು ಮತ್ತು ಸಾಮಾನು ಪಟ್ಟಿ ಹಾಕಿ','Enter name and item list','नाम और सामान सूची डालें'));put({id:uid(),type:'order',shop:cur,name:ORD.name.trim(),phone:ORD.phone||'',note:ORD.note,due:ORD.due||'',adv:+ORD.adv||0,date:today(),st:0});ORD={};toast(t('saved'));r()}
function orderBill(id){const o=byId(id);F_s=blank('S');F_s.wn=o.name;F_s.wp=waNum(o.phone);F_s.order=id;const I=items_s();F_s.rows=parseLines(o.note).map(x=>{const k=I.find(i=>i.item.toLowerCase()==x.item.toLowerCase()),price=k?+k.price||0:0;return{...x,unit:x.unit||(k&&k.unit)||'',price,amt:r2(price*(+x.qty||0))}});go('bil')}
function orderView(id){const o=byId(id);docView({title:S3('ಆರ್ಡರ್','Order','ऑर्डर')+' · '+o.name+(o.due?' · '+fd(o.due):''),file:'Order_'+o.date,phone:waNum(o.phone),head:itemHead().slice(0,2),rows:parseLines(o.note).map(x=>[x.item,(x.qty+' '+x.unit).trim()]),foot:[[S3('ಸ್ಥಿತಿ','Status','स्थिति'),OST()[o.st||0]],...(o.adv?[[S3('ಮುಂಗಡ','Advance','अग्रिम'),rs(o.adv)]]:[])]})}
function nextOrder(id){const o=byId(id);o.st=((o.st||0)+1)%3;put(o);r()}
function delOrder(id){if(!confirm(t('delQ')))return;const o=byId(id);o.del=1;put(o);r()}
V.ordr=()=>`<div class=card><h3>📋 ${S3('ಹೊಸ ಆರ್ಡರ್','New order','नया ऑर्डर')}</h3><div class=g>${inpF(ORD,'name',S3('ಗ್ರಾಹಕ ಹೆಸರು','Customer','ग्राहक'))}${inpF(ORD,'phone',S3('ಮೊಬೈಲ್','Mobile','मोबाइल'),'inputmode=tel maxlength=10')}${inpF(ORD,'due',S3('ಕೊಡುವ ದಿನ','Delivery date','देने की तारीख'),'type=date')}${inpF(ORD,'adv',S3('ಮುಂಗಡ ₹','Advance ₹','अग्रिम ₹'),'type=number')}</div>
<label>${S3('WhatsApp ಸಂದೇಶ ಇಲ್ಲಿ paste ಮಾಡಿ (ಒಂದು ಸಾಲಿಗೆ ಒಂದು ಸಾಮಾನು)','Paste the WhatsApp message (one item per line)','WhatsApp संदेश यहाँ paste करें')}<textarea rows=5 style="width:100%" oninput="ORD.note=this.value" placeholder="ಅಕ್ಕಿ 5 kg">${esc(ORD.note||'')}</textarea></label><button onclick=saveOrder()>💾 ${S3('ಆರ್ಡರ್ ಸೇವ್','Save order','ऑर्डर सेव')}</button></div>
<div class=card>${L('order').filter(o=>o.shop==cur).sort((a,b)=>(a.st||0)-(b.st||0)||String(a.due||'9').localeCompare(b.due||'9')).map(o=>`<div style="border-bottom:1px solid var(--bd);padding:10px 0"><b>${esc(o.name)}</b> ${o.due?'· '+fd(o.due):''}<div class=mu style="white-space:pre-line">${esc(o.note)}</div><div class=chips><button onclick="nextOrder('${o.id}')">${OST()[o.st||0]}</button>${(o.st||0)<2?`<button class=o onclick="orderBill('${o.id}')">🧾 ${S3('ಬಿಲ್ ಮಾಡಿ','Make bill','बिल बनाएँ')}</button>`:''}<button class=o onclick="orderView('${o.id}')">👁 ${S3('ನೋಡಿ / ಶೇರ್','View / Share','देखें / शेयर')}</button><button class=o onclick="delOrder('${o.id}')">🗑</button></div></div>`).join('')||`<p class=mu>${S3('ಆರ್ಡರ್ ಇಲ್ಲ','No orders','कोई ऑर्डर नहीं')}</p>`}</div>`;

/* report */
function period(n){const d=today();RT=d;RF=n=='d'?d:n=='m'?d.slice(0,7)+'-01':d.slice(0,4)+'-01-01';r()}
function repInfo(){const d=sums(RF,RT),days={},top={};d.T.forEach(x=>{const a=days[x.date]=days[x.date]||[0,0];a[x.dir=='S'?0:1]+=+x.amt||0});d.S.forEach(x=>top[x.item]=(top[x.item]||0)+(+x.amt||0));
 const s=tot_s(d.S),p=tot_s(d.P),e=tot_s(d.E);return{d,days:Object.entries(days).sort().reverse(),top:Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,5),sum:[[S3('ಮಾರಾಟ','Sales','बिक्री'),rs(s)],[S3('ಖರೀದಿ','Purchase','खरीद'),rs(p)],[S3('ಖರ್ಚು','Expense','खर्च'),rs(e)],[S3('ಮಾರಾಟ − ಖರೀದಿ − ಖರ್ಚು','Sales − purchase − expense','बिक्री − खरीद − खर्च'),rs(s-p-e)]]}}
function repView(){const i=repInfo();docView({title:S3('ರಿಪೋರ್ಟ್','Report','रिपोर्ट')+' '+fd(RF)+' – '+fd(RT),file:'Report_'+RF+'_'+RT,head:[S3('ದಿನ','Date','तारीख'),S3('ಮಾರಾಟ','Sales','बिक्री'),S3('ಖರೀದಿ','Purchase','खरीद')],rows:i.days.map(([k,a])=>[fd(k),rs(a[0]),rs(a[1])]),foot:[...i.sum,...MODES().map(([k,n])=>[n,'+'+rs(i.d.m[k][0])+' / −'+rs(i.d.m[k][1])])]})}
V.rpt=()=>{const i=repInfo();return `<div class=card><h3>📊 ${S3('ರಿಪೋರ್ಟ್','Report','रिपोर्ट')}</h3><div class=chips><button class=o onclick="period('d')">${S3('ಇಂದು','Today','आज')}</button><button class=o onclick="period('m')">${S3('ಈ ತಿಂಗಳು','This month','इस महीने')}</button><button class=o onclick="period('y')">${S3('ಈ ವರ್ಷ','This year','इस साल')}</button></div><div class=g><input type=date value="${RF}" onchange="RF=this.value||RF;r()"><input type=date value="${RT}" onchange="RT=this.value||RT;r()"></div>
${i.sum.map(([l,v])=>`<div class=li><span>${l}</span><b>${v}</b></div>`).join('')}</div><div class=card><h4>💵 ${S3('ಹಣ ಹೇಗೆ ಬಂತು / ಹೋಯಿತು','Money in and out','पैसा आया / गया')}</h4>${modeTable(i.d)}</div>
<div class=card><h4>🏆 ${S3('ಹೆಚ್ಚು ಮಾರಾಟವಾದ ಸಾಮಾನು','Top selling items_s','सबसे ज़्यादा बिके')}</h4>${i.top.map(([n,v])=>`<div class=li><span>${esc(n)}</span><b>${rs(v)}</b></div>`).join('')}<button class=o onclick="go('rep')">📈 ${S3('ವಿವರವಾದ ರಿಪೋರ್ಟ್','Detailed report','विस्तृत रिपोर्ट')}</button><button onclick=repView()>👁 ${S3('ನೋಡಿ / ಶೇರ್ / ಪ್ರಿಂಟ್','View / Share / Print','देखें / शेयर / प्रिंट')}</button></div>`};

/* old bottom menu: Home, Dues, Sell, Buy, Settings */
const oldQa=qa;
function oldEntry(d){oldQa(d)}
qa=d=>d=='S'||d=='P'?startBill(d):oldQa(d);
{const render=r;r=function(){render();if(tab=='bil')[...$('#nav').children].forEach((a,i)=>a.classList.toggle('on',i==(F_s.dir=='S'?2:3)))}}
document.head.append(Object.assign(document.createElement('style'),{textContent:'#m .chips button:not(.o){background:#157347!important;color:#fff!important;border-color:#157347!important}#m .chips button.o{background:transparent!important;color:var(--t)!important;border:1px solid var(--bd)!important}'}));
