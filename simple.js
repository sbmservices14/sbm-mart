/* Sell-only and Buy-only screens, orders, gold-shop style home */
const S3=(k,e,h)=>LANG=='en'?e:LANG=='hi'?h:k;
const rs=n=>'₹'+(+n||0).toLocaleString('en-IN',{maximumFractionDigits:2});
const tot_s=a=>r2(a.reduce((s,x)=>s+(+x.amt||0),0));
const MODES=()=>[['Cash',S3('ನಗದು','Cash','नकद')],['QR','QR'],['Bank',S3('ಬ್ಯಾಂಕ್','Bank','बैंक')],['Pending',S3('ಬಾಕಿ','Credit','उधार')]];
const blank=d=>({dir:d||'S',wn:'',wp:'',mode:'Cash',rows:[],br:'',disc:'',paid:'',date:'',it:'',q:'',un:'',pr:'',idc:'',am:'',order:'',edit:'',pid:''});
let F_s=blank(),ORD={},RECQ='';
const inpF=(o,k,label,extra='',more='')=>`<label>${label}<input id=f_${k} value="${esc(o[k]||'')}" oninput="${o===F_s?'F_s':'ORD'}.${k}=this.value;${more}" ${extra}></label>`;
const bills=a=>{const g=new Map();[...a].sort((x,y)=>byDate(y,x)||(y.at||y.u||0)-(x.at||x.u||0)).forEach(x=>{const k=x.bid||x.id;if(!g.has(k))g.set(k,[]);g.get(k).push(x)});return[...g]};
const who=x=>x.party?pn(x.party):(x.wn||x.wp||t('directCust'));
function startBill(d){if(F_s.dir!=d||F_s.edit)F_s=blank(d);go('bil')}
const fits=(p,k)=>p.kind==k||p.kind=='B';
function partyOpts(k){const o=a=>a.sort((x,y)=>x.name.localeCompare(y.name)).map(p=>`<option value="${p.id}" ${p.id==F_s.pid?'selected':''}>${esc(p.name)}</option>`).join(''),other=PA().filter(p=>!fits(p,k));
 return o(PA().filter(p=>fits(p,k)))+(other.length?`<optgroup label="${S3('ಇತರೆ ಪಾರ್ಟಿಗಳು','Other parties','अन्य पार्टी')}">${o(other)}</optgroup>`:'')}
const items_s=()=>{const m={};[...tx()].sort((a,b)=>(a.u||0)-(b.u||0)).forEach(x=>{if(x.item&&!x.sm&&!x.ret&&x.dir==F_s.dir)m[x.item.toLowerCase()]={item:x.item,brand:x.brand,unit:x.unit,price:x.price}});return Object.values(m)};
function setF(k,v){F_s[k]=v;const e=$('#f_'+k);if(e)e.value=v}
function calcI(){const p=+F_s.pr;setF('am',p?r2(p*(+F_s.q||1)):'')}
function calcR(){const a=+F_s.am;setF('pr',a?r2(a/(+F_s.q||1)):'')}
function calcQ(){if(+F_s.pr)calcI();else if(+F_s.am)calcR()}
function pickI(){const i=items_s().find(i=>i.item==F_s.it);if(!i)return;Object.assign(F_s,{br:i.brand||'',un:i.unit||'',pr:i.price||''});calcI();['br','un','pr'].forEach(k=>{const e=$('#f_'+k);if(e)e.value=F_s[k]})}
const rowNet=x=>r2(x.amt-(x.idisc||0));
const billNet=()=>r2(F_s.rows.reduce((a,x)=>a+rowNet(x),0)-(+F_s.disc||0));
function showTot(){const e=$('#stot');if(e)e.textContent=rs(billNet())}
function addRow(){const am=r2(+F_s.am),d=r2(+F_s.idc||0);if(!F_s.it.trim()||!(am>0))return toast(S3('ಸಾಮಾನು ಮತ್ತು ಮೊತ್ತ ಹಾಕಿ','Enter item and amount','सामान और राशि डालें'));if(d<0||d>am)return toast(t('badDisc'));if(+F_s.q<0||+F_s.pr<0)return toast(t('needAmt'));
 F_s.rows.push({item:F_s.it.trim(),brand:F_s.br.trim(),qty:+F_s.q||'',unit:+F_s.q?F_s.un:'',price:+F_s.pr||0,amt:am,idisc:d});Object.assign(F_s,{br:'',it:'',q:'',un:'',pr:'',idc:'',am:''});r();return true}
function editRow(i){const x=F_s.rows.splice(i,1)[0];Object.assign(F_s,{it:x.item,br:x.brand||'',q:x.qty,un:x.unit,pr:x.price||'',idc:x.idisc||'',am:x.amt||''});r();scrollTo(0,0)}
function toggleMore(){localStorage.sbmMore=localStorage.sbmMore=='1'?'':'1';r()}
function recent(){const q=RECQ.trim().toLowerCase();return bills(tx().filter(x=>x.dir==F_s.dir&&!x.sm)).filter(([k,a])=>!q||a.some(x=>[who(x),x.item,x.brand,x.wp,fd(x.date)].join(' ').toLowerCase().includes(q))).slice(0,30).map(([k,a])=>{const due=r2(tot_s(a)-sum(a,'paid')),b=(f,i)=>`<button class=o onclick="${f}('${esc(k)}'${f=='billView'?'':''})">${i}</button>`;
 return `<div style="border-bottom:1px solid var(--bd);padding:10px 0"><div class=li style="border:0;padding:0"><span><b>${esc(who(a[0]))}</b><br><small class=mu>${fd(a[0].date)} · ${esc(a.map(x=>x.item).join(', '))}</small></span><span style="text-align:right"><b>${rs(tot_s(a))}</b>${due>0?`<br><small class=red>${S3('ಬಾಕಿ','Due','बाकी')} ${rs(due)}</small>`:''}</span></div>
 <div class=chips>${b('billView','👁 '+S3('ನೋಡಿ','View','देखें'))}${b('billPrint','🖨️ '+S3('ಪ್ರಿಂಟ್','Print','प्रिंट'))}${b('billShare','📤 '+S3('ಶೇರ್','Share','शेयर'))}${a[0].ret?'↩':b('billEdit','✏️')}${isRO()?'':b('billDel','🗑')}</div></div>`}).join('')||`<p class=mu>${S3('ಇನ್ನೂ ಬಿಲ್ ಇಲ್ಲ','No bills yet','अभी कोई बिल नहीं')}</p>`}
V.bil=()=>{const s=F_s.dir=='S',more=localStorage.sbmMore=='1';return `<div class=card><h3>${s?'🧾 '+S3('ಮಾರಾಟ','Sell','बिक्री'):'📦 '+S3('ಖರೀದಿ','Buy','खरीद')}${F_s.edit?' ✏️':''}</h3>
<div class=g>${inpF(F_s,'date',S3('ದಿನಾಂಕ','Date','तारीख'),'type=date').replace('value=""',`value="${today()}"`)}<label>${S3('ಪಾರ್ಟಿ','Party','पार्टी')}<select onchange="F_s.pid=this.value;r()"><option value="">${S3('ನೇರ ಗ್ರಾಹಕ / Walk-in','Walk-in','सीधा ग्राहक')}</option>${partyOpts(s?'C':'S')}</select></label></div>
${F_s.pid?`<p class=mu>📱 ${esc((byId(F_s.pid)||{}).phone||'—')}</p>`:`<div class=g>${inpF(F_s,'wn',s?S3('ಗ್ರಾಹಕ ಹೆಸರು','Customer name','ग्राहक का नाम'):S3('ಸರಬರಾಜುದಾರ','Supplier','सप्लायर'))}${inpF(F_s,'wp',S3('ಮೊಬೈಲ್ (ಬಿಲ್ ಕಳುಹಿಸಲು)','Mobile (to send bill)','मोबाइल'),'type=tel inputmode=tel maxlength=10')}</div><button class=o onclick=newContact()>👤➕ ${S3('ಹೊಸ ಸಂಪರ್ಕ ಸೇವ್','Save new contact','नया संपर्क सेव')}</button>`}
${inpF(F_s,'it',S3('ಸಾಮಾನು','Item','सामान'),'list=sil onchange=pickI()')}<datalist id=sil>${items_s().map(i=>`<option value="${esc(i.item)}">`).join('')}</datalist>
<div class=g>${inpF(F_s,'q',S3('ಪ್ರಮಾಣ','Qty','मात्रा'),'type=number inputmode=decimal','calcQ()')}${inpF(F_s,'un','kg / pc / L')}${inpF(F_s,'pr',S3('ದರ','Rate','दर'),'type=number inputmode=decimal','calcI()')}${inpF(F_s,'am',S3('ಮೊತ್ತ ₹','Amount ₹','राशि ₹'),'type=number inputmode=decimal','calcR()')}${inpF(F_s,'idc',S3('ಈ ಸಾಮಾನಿನ ರಿಯಾಯಿತಿ ₹','Item discount ₹','सामान पर छूट ₹'),'type=number inputmode=decimal')}${more?inpF(F_s,'br',S3('ಬ್ರ್ಯಾಂಡ್','Brand','ब्रांड')):''}</div>
<button class=o onclick=addRow()>➕ ${S3('ಸಾಮಾನು ಸೇರಿಸಿ','Add item','सामान जोड़ें')}</button></div>
<div class=card>${F_s.rows.map((x,i)=>`<div class=li><span onclick="editRow(${i})">✏️ ${esc(x.item)} ${esc(x.brand||'')} ${x.qty||''} ${esc(x.unit)}${x.idisc?`<br><small class=mu>− ${rs(x.idisc)}</small>`:''}</span><span>${rs(rowNet(x))} <button class=o onclick="F_s.rows.splice(${i},1);r()">✕</button></span></div>`).join('')}
${inpF(F_s,'disc',S3('ಒಟ್ಟು ಬಿಲ್ ರಿಯಾಯಿತಿ ₹','Total bill discount ₹','कुल बिल छूट ₹'),'type=number inputmode=decimal','showTot()')}
<h2>${S3('ಒಟ್ಟು','Total','कुल')}: <span id=stot>${rs(billNet())}</span></h2>
<div class=chips>${MODES().map(([k,n])=>`<button class="${F_s.mode==k?'':'o'}" onclick="F_s.mode='${k}';r()">${n}</button>`).join('')}</div>
<button class=o onclick=toggleMore()>${more?'▲ '+S3('ಮರೆಮಾಡಿ','Hide','छिपाएँ'):'▼ '+S3('ಬ್ರ್ಯಾಂಡ್, ಭಾಗಶಃ ಪಾವತಿ','Brand, part payment','ब्रांड, आंशिक भुगतान')}</button>
${more?`<div class=g>${inpF(F_s,'paid',S3('ಈಗ ಕೊಟ್ಟ ಹಣ ₹','Paid now ₹','अभी दिया ₹'),'type=number inputmode=decimal')}</div>`:''}
${F_s.edit?`<button class=o onclick="F_s=blank(F_s.dir);r()">✕</button>`:''}</div>
${s&&more&&!F_s.edit?smCard():''}
<div class=card><h4>🕘 ${s?S3('ಇತ್ತೀಚಿನ ಮಾರಾಟ','Recent sales','हाल की बिक्री'):S3('ಇತ್ತೀಚಿನ ಖರೀದಿ','Recent purchases','हाल की खरीद')}</h4><input placeholder="🔍" value="${esc(RECQ)}" oninput="RECQ=this.value;$('#rec').innerHTML=recent()"><div id=rec>${recent()}</div></div><div style="height:90px"></div><div id=bar><button onclick=saveBill()>💾 ${S3('ಬಿಲ್ ಸೇವ್','Save bill','बिल सेव')}</button><button onclick=viewBillBtn() style="background:#8a5a00">👁 ${S3('ನೋಡಿ / ಪ್ರಿಂಟ್ / ಶೇರ್','View / Print / Share','देखें / प्रिंट / शेयर')}</button></div>`};
function viewBillBtn(){if(F_s.rows.length||F_s.it.trim()){const k=saveBill();if(k)billView(k);return}const b=bills(tx().filter(x=>x.dir==F_s.dir&&!x.sm))[0];b?billView(b[0]):toast(S3('ಬಿಲ್ ಇಲ್ಲ','No bill yet','कोई बिल नहीं'))}
function newContact(){const n=F_s.wn.trim(),p=F_s.wp.trim();if(!n)return toast(t('needName'));if(p&&!waNum(p))return toast(S3('ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ತಪ್ಪು','Wrong mobile number','गलत नंबर'));const kind=F_s.dir=='P'?'S':'C';let c=PA().find(x=>fits(x,kind)&&x.name.toLowerCase()==n.toLowerCase());if(!c){c={id:uid(),type:'party',shop:cur,name:n,phone:p,addr:'',kind};put(c)}F_s.pid=c.id;toast(t('saved'));r()}
function saveBill(){if(isRO())return toast(t('roNo'));
 /* check the date BEFORE old rows are removed, or an edited bill can be lost */
 if(wrongDate())return toast(t('badDate'),5000);if((F_s.date||today())>today())return toast(t('noFuture'),3500);
if(F_s.it.trim()&&!addRow())return;if(!F_s.rows.length)return toast(S3('ಸಾಮಾನು ಸೇರಿಸಿ','Add an item','सामान जोड़ें'));
 const sub=r2(F_s.rows.reduce((a,x)=>a+rowNet(x),0)),disc=r2(+F_s.disc||0),net=r2(sub-disc);if(disc<0||disc>sub)return toast(t('badDisc'));
 const credit=F_s.mode=='Pending',wn=F_s.wn.trim(),wp=F_s.wp.trim();if(wp&&!waNum(wp))return toast(S3('ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ತಪ್ಪು','Wrong mobile number','गलत मोबाइल नंबर'));
 const paidNow=F_s.paid===''?(credit?0:net):r2(+F_s.paid),mode=credit&&paidNow>0?'Cash':F_s.mode;if(paidNow<0||paidNow>net)return toast(t('badPaid'));
 let party=F_s.pid;if(!party&&paidNow<net-.009){if(!wn)return toast(S3('ಬಾಕಿಗೆ ಹೆಸರು ಬೇಕು','Name is needed for credit','उधार के लिए नाम चाहिए'));const kind=F_s.dir=='P'?'S':'C';let p=PA().find(p=>fits(p,kind)&&p.name.toLowerCase()==wn.toLowerCase());if(!p){p={id:uid(),type:'party',shop:cur,name:wn,phone:wp,addr:'',kind};put(p)}party=p.id}
 const pt=party&&byId(party);if(pt&&!fits(pt,F_s.dir=='P'?'S':'C')){pt.kind='B';put(pt)}
  let bid=uid(),at=Date.now(),st={};if(F_s.edit){const o=tx().filter(x=>(x.bid||x.id)==F_s.edit);if(o.length){bid=F_s.edit;at=o[0].at||at;if(o[0].staffId)st={staffId:o[0].staffId,by:o[0].by}}o.forEach(x=>{x.del=2;put(x)})}
 let dr=disc,rem=paidNow;F_s.rows.forEach((x,i)=>{const last=i==F_s.rows.length-1,b=rowNet(x),d=Math.min(b,last?dr:r2(sub?disc*b/sub:0)),n=r2(b-d);dr=r2(dr-d);const pd=last?rem:Math.min(n,rem);rem=r2(rem-pd);
  put({id:uid(),bid,at,type:'txn',shop:cur,date:F_s.date||today(),dir:F_s.dir,party,...x,gross:x.amt,amt:n,disc:r2(d+x.idisc),paid:pd,mode,wn:party?'':wn,wp:party?'':wp,...st,...(F_s.order?{oid:F_s.order}:{})})});
 const o=F_s.order&&byId(F_s.order);if(o){o.st=2;put(o)}F_s=blank(F_s.dir);toast(t('saved'));r();return bid}
function qa(d){if(d=='S'||d=='P')return startBill(d);go('entry')}
function billEdit(k){if(isRO())return toast(t('roNo'));const a=tx().filter(x=>(x.bid||x.id)==k);if(!a.length||a[0].ret)return;const x=a[0],p=byId(x.party)||{},net=tot_s(a),paid=r2(sum(a,'paid')),bd=r2(a.reduce((s,y)=>s+(+y.disc||0)-(+y.idisc||0),0));
 F_s=Object.assign(blank(x.dir),{edit:k,pid:x.party||'',wn:x.party?p.name:x.wn||'',wp:x.party?p.phone||'':x.wp||'',mode:x.mode,date:x.date,disc:bd>0?bd:'',paid:x.mode!='Pending'&&paid<net?paid:'',order:x.oid||'',rows:a.map(y=>({item:y.item,brand:y.brand||'',qty:y.qty,unit:y.unit,price:y.price,amt:+y.gross||+y.amt,idisc:+y.idisc||0}))});go('bil')}

/* view, share, print, PDF: one preview for bills and orders */
function printHtml(body){$('#prn')?.remove();const p=document.createElement('div');p.id='prn';p.innerHTML=body;document.body.append(p);document.body.classList.add('prn');addEventListener('afterprint',()=>{document.body.classList.remove('prn');p.remove()},{once:true});window.print()}
function docView(o,act){const table=`<table style="width:100%;border-collapse:collapse"><tr>${o.head.map(h=>`<th style="text-align:left;border-bottom:2px solid #888;padding:4px">${esc(h)}</th>`).join('')}</tr>${o.rows.map(a=>`<tr>${a.map(c=>`<td style="border-bottom:1px solid #ccc;padding:4px">${esc(c)}</td>`).join('')}</tr>`).join('')}</table>`;
 const body=`<h3 style="margin:0">${esc(biz().name)}</h3><p>${esc([biz().phone,biz().addr].filter(Boolean).join(' · '))}</p><h4>${esc(o.title)}</h4>${table}${o.foot.map(([l,v])=>`<p style="text-align:right;margin:4px">${esc(l)}: <b>${esc(v)}</b></p>`).join('')}`;
 const file=()=>{const P=mkDoc();pHead(P,o.title,fd(today()));pTable(P,o.head.map(h=>({h,w:1/o.head.length})),o.rows.map(a=>a.map(String)),{foot:o.foot.map(([l,v])=>({l,v}))});pFoot(P);return new File([pdfBytes(P.pages)],o.file+'.pdf',{type:'application/pdf'})};
 const run=a=>{if(a=='wa')window.open('https://wa.me/91'+o.phone+'?text='+encodeURIComponent([biz().name,o.title,...o.rows.map(x=>x.filter(Boolean).join(' | ')),...o.foot.map(x=>x.join(': '))].join('\n')),'_blank');if(a=='print')printHtml(body);if(a=='pdf')dl(file(),o.file+'.pdf');
  if(a=='share'){const f=file();if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],title:o.title}).catch(()=>{});else{dl(f,f.name);window.open('https://wa.me/'+(o.phone?'91'+o.phone:'')+'?text='+encodeURIComponent([biz().name,o.title,...o.rows.map(x=>x.join(' ')),...o.foot.map(x=>x.join(': '))].join('\n')),'_blank')}}};
 if(act)return run(act);
 const d=document.createElement('div');d.className='mod';d.innerHTML=`<div class=bx style="max-width:560px;max-height:90vh;overflow:auto">${body}<div class=chips><button data-a=share>📤 ${S3('ಶೇರ್','Share','शेयर')}</button><button data-a=print>🖨️ ${S3('ಪ್ರಿಂಟ್','Print','प्रिंट')}</button><button class=o data-a=pdf>⬇️ PDF</button>${o.phone?`<button data-a=wa style="background:#1faf54">WhatsApp ${o.phone}</button>`:''}${o.extra||''}<button class=o data-a=x>✕</button></div></div>`;
 d.onclick=e=>{const a=e.target.dataset.a;if(e.target==d||a=='x')return d.remove();if(o.on&&o.on[a]){d.remove();o.on[a]()}else if(a)run(a)};document.body.append(d)}
const itemHead=()=>[S3('ಸಾಮಾನು','Item','सामान'),S3('ಪ್ರಮಾಣ','Qty','मात्रा'),S3('ದರ','Rate','दर'),S3('ಮೊತ್ತ','Amount','राशि')];
function billView(k,act){const a=tx().filter(x=>(x.bid||x.id)==k);if(!a.length)return;const x=a[0],paid=r2(sum(a,'paid')),disc=r2(sum(a,'disc'));
 docView({title:(x.dir=='S'?S3('ಮಾರಾಟ ಬಿಲ್','Sale bill','बिक्री बिल'):S3('ಖರೀದಿ ಬಿಲ್','Purchase bill','खरीद बिल'))+' · '+who(x)+' · '+fd(x.date),file:'Bill_'+x.date,phone:waNum(x.wp||(byId(x.party)||{}).phone),head:itemHead(),
 rows:a.map(y=>[(y.item+' '+(y.brand||'')).trim(),((y.qty||'')+' '+(y.unit||'')).trim(),y.price||'',rs(+y.gross||+y.amt)]),
 foot:[...(disc>0?[[S3('ಉಪಮೊತ್ತ','Subtotal','उप-योग'),rs(tot_s(a)+disc)],[S3('ರಿಯಾಯಿತಿ','Discount','छूट'),'− '+rs(disc)]]:[]),[S3('ಒಟ್ಟು','Total','कुल'),rs(tot_s(a))],[S3('ಪಾವತಿ','Paid','भुगतान'),rs(paid)+' '+x.mode],[S3('ಬಾಕಿ','Balance','बाकी'),rs(tot_s(a)-paid)]],
 extra:`<button class=o data-a=del>🗑</button>`,on:{del:()=>billDel(k)}},act)}
const billDel=k=>delIds(tx().filter(x=>(x.bid||x.id)==k).map(x=>x.id));
/* one delete path for bills, expenses, payments and orders: confirm, recycle bin, Undo */
function delIds(ids){if(isRO())return toast(t('roNo'));const list=ids.map(byId).filter(x=>x&&!x.del);if(!list.length)return;
 const order=st=>list.forEach(x=>{const o=x.oid&&byId(x.oid);if(o&&!o.del){o.st=st;put(o)}});
 ask(`<h3>${t('delQ')}</h3><p>${list.map(lbl).join('<br>')}</p><p class=mu>${t('delNote')}</p>`,()=>{
  list.forEach(x=>{x.del=1;put(x)});order(1);if(list.some(x=>F_s.edit&&(x.bid||x.id)==F_s.edit))F_s=blank(F_s.dir);r();
  $('#undo')?.remove();const d=document.createElement('div');d.id='undo';d.className='toast';d.style.pointerEvents='auto';d.innerHTML=`<button>↩ ${S3('ಅಳಿಸಿದ್ದನ್ನು ವಾಪಸ್ ತನ್ನಿ','Undo delete','हटाया वापस लाएँ')}</button>`;
  d.firstChild.onclick=()=>{d.remove();restoreMany(list);order(2)};document.body.append(d);setTimeout(()=>d.remove(),10000)})}
const billPrint=k=>billView(k,'print'),billShare=k=>billView(k,'share');

/* orders, including ones received on WhatsApp */
const OST=()=>[S3('ಬಾಕಿ','Pending','लंबित'),S3('ಸಿದ್ಧ','Ready','तैयार'),S3('ಕೊಟ್ಟಾಯಿತು','Delivered','दिया गया')];
/* "Rice 5 kg" / "ಅಕ್ಕಿ - 2" per line */
const parseLines=s=>String(s||'').split(/[\n,]+/).map(l=>l.trim()).filter(Boolean).map(l=>{const m=l.match(/^(.*?)[\s\-:=]+(\d+(?:\.\d+)?)\s*([^\d\s]{0,8})$/);return m?{item:m[1].trim(),qty:+m[2],unit:m[3]}:{item:l,qty:'',unit:''}});
function saveOrder(){if(isRO())return toast(t('roNo'));if(!(ORD.name||'').trim()||!(ORD.note||'').trim())return toast(S3('ಹೆಸರು ಮತ್ತು ಸಾಮಾನು ಪಟ್ಟಿ ಹಾಕಿ','Enter name and item list','नाम और सामान सूची डालें'));put({id:uid(),type:'order',shop:cur,name:ORD.name.trim(),phone:ORD.phone||'',note:ORD.note,due:ORD.due||'',adv:+ORD.adv||0,date:today(),st:0});ORD={};toast(t('saved'));r()}
function orderBill(id){const o=byId(id);F_s=blank('S');F_s.wn=o.name;F_s.wp=waNum(o.phone);F_s.order=id;const I=items_s();F_s.rows=parseLines(o.note).map(x=>{const k=I.find(i=>i.item.toLowerCase()==x.item.toLowerCase()),price=k?+k.price||0:0;return{...x,unit:x.unit||(k&&k.unit)||'',price,amt:r2(price*(+x.qty||0))}});go('bil')}
function orderView(id){const o=byId(id);docView({title:S3('ಆರ್ಡರ್','Order','ऑर्डर')+' · '+o.name+(o.due?' · '+fd(o.due):''),file:'Order_'+o.date,phone:waNum(o.phone),head:itemHead().slice(0,2),rows:parseLines(o.note).map(x=>[x.item,(x.qty+' '+x.unit).trim()]),foot:[[S3('ಸ್ಥಿತಿ','Status','स्थिति'),OST()[o.st||0]],...(o.adv?[[S3('ಮುಂಗಡ','Advance','अग्रिम'),rs(o.adv)]]:[])]})}
function nextOrder(id){const o=byId(id);o.st=((o.st||0)+1)%3;put(o);r()}
const delOrder=id=>delIds([id]);
V.ordr=()=>`<div class=card><h3>📋 ${S3('ಹೊಸ ಆರ್ಡರ್','New order','नया ऑर्डर')}</h3><div class=g>${inpF(ORD,'name',S3('ಗ್ರಾಹಕ ಹೆಸರು','Customer','ग्राहक'))}${inpF(ORD,'phone',S3('ಮೊಬೈಲ್','Mobile','मोबाइल'),'inputmode=tel maxlength=10')}${inpF(ORD,'due',S3('ಕೊಡುವ ದಿನ','Delivery date','देने की तारीख'),'type=date')}${inpF(ORD,'adv',S3('ಮುಂಗಡ ₹','Advance ₹','अग्रिम ₹'),'type=number')}</div>
<label>${S3('WhatsApp ಸಂದೇಶ ಇಲ್ಲಿ paste ಮಾಡಿ (ಒಂದು ಸಾಲಿಗೆ ಒಂದು ಸಾಮಾನು)','Paste the WhatsApp message (one item per line)','WhatsApp संदेश यहाँ paste करें')}<textarea rows=5 style="width:100%" oninput="ORD.note=this.value" placeholder="ಅಕ್ಕಿ 5 kg">${esc(ORD.note||'')}</textarea></label><button onclick=saveOrder()>💾 ${S3('ಆರ್ಡರ್ ಸೇವ್','Save order','ऑर्डर सेव')}</button></div>
<div class=card>${L('order').filter(o=>o.shop==cur).sort((a,b)=>(a.st||0)-(b.st||0)||String(a.due||'9').localeCompare(b.due||'9')).map(o=>`<div style="border-bottom:1px solid var(--bd);padding:10px 0"><b>${esc(o.name)}</b> ${o.due?'· '+fd(o.due):''}<div class=mu style="white-space:pre-line">${esc(o.note)}</div><div class=chips><button onclick="nextOrder('${o.id}')">${OST()[o.st||0]}</button>${(o.st||0)<2?`<button class=o onclick="orderBill('${o.id}')">🧾 ${S3('ಬಿಲ್ ಮಾಡಿ','Make bill','बिल बनाएँ')}</button>`:''}<button class=o onclick="orderView('${o.id}')">👁 ${S3('ನೋಡಿ / ಶೇರ್','View / Share','देखें / शेयर')}</button><button class=o onclick="delOrder('${o.id}')">🗑</button></div></div>`).join('')||`<p class=mu>${S3('ಆರ್ಡರ್ ಇಲ್ಲ','No orders','कोई ऑर्डर नहीं')}</p>`}</div>`;

/* home: same layout as the jewellery shop app */
function dayCard(day){const M=['Cash','QR','Bank','?'],T={};M.forEach(m=>T[m]=[0,0]);const ok=x=>x.date==day,add=(m,i,v)=>{T[M.includes(m)?m:'?'][i]+=+v||0};
 tx().filter(ok).forEach(x=>add(x.mode,x.dir=='S'?0:1,x.paid));py().filter(ok).forEach(x=>add(x.mode,x.dir=='in'?0:1,x.amt));ex().filter(ok).forEach(x=>add(x.mode,1,x.amt));
 const rows=M.filter(m=>m!='?'||T[m][0]||T[m][1]),sm=i=>fmt(r2(M.reduce((a,m)=>a+T[m][i],0)));
 return `<div class=card><h4>💵 ${S3('ದಿನದ ಲೆಕ್ಕ','Day totals','दिन का हिसाब')} <small class=mu>${fd(day)}</small></h4><table><tr><th><th class=n>${S3('ಬಂದದ್ದು','In','आया')}<th class=n>${S3('ಕೊಟ್ಟದ್ದು','Out','गया')}</tr>${rows.map(m=>`<tr><td>${m=='?'?S3('ಇತರೆ','Other','अन्य'):MODES().find(x=>x[0]==m)[1]}<td class="n ok">${fmt(r2(T[m][0]))}<td class="n red">${fmt(r2(T[m][1]))}</tr>`).join('')}<tfoot><tr><td>${t('total')}<td class=n>${sm(0)}<td class=n>${sm(1)}</tr></tfoot></table></div>`}
function weekChart(){const D7=[...Array(7)].map((_,i)=>{const d=new Date(today()+'T12:00:00Z');d.setUTCDate(d.getUTCDate()-6+i);const k=d.toISOString().slice(0,10),f=x=>tot_s(tx().filter(z=>z.date==k&&z.dir==x));return{k,s:f('S'),p:f('P')}}),m=Math.max(1,...D7.flatMap(d=>[d.s,d.p])),bar=(v,c)=>`<div title="${rs(v)}" style="width:40%;height:${v/m*100}px;background:${c};border-radius:4px 4px 0 0"></div>`;
 return `<div class=card onclick="go('more')"><h4>📊 ${S3('7 ದಿನದ ಚಾರ್ಟ್','7-day chart','7 दिन का चार्ट')}</h4><div style="display:flex;gap:6px">${D7.map(d=>`<div style="flex:1;text-align:center"><div style="height:100px;display:flex;align-items:flex-end;justify-content:center;gap:2px">${bar(d.s,'#157347')}${bar(d.p,'#c9a227')}</div><small class=mu>${d.k.slice(8)}</small></div>`).join('')}</div><small>🟩 ${S3('ಮಾರಾಟ','Sales','बिक्री')} &nbsp; 🟨 ${S3('ಖರೀದಿ','Purchase','खरीद')}</small></div>`}
{const home=V.dash;V.dash=()=>home().replace('<div class=tiles>',dayCard(today())+weekChart()+'<div class=tiles>').replace(/(<button class=tile[^>]*go\('pay'\)")/,m=>`<button class=tile style="background:#a5530b" onclick="go('ordr')"><span>📋</span>${S3('ಆರ್ಡರ್','Orders','ऑर्डर')}</button>`+m)}
/* highlight Sell / Buy in the bottom menu */
{const render=r;r=function(){render();if(tab=='bil')[...$('#nav').children].forEach((a,i)=>a.classList.toggle('on',i==(F_s.dir=='S'?2:3)))}}
document.head.append(Object.assign(document.createElement('style'),{textContent:'#m .chips button:not(.o){background:#157347!important;color:#fff!important}#m .chips button.o{background:transparent!important;color:var(--t)!important;border:1px solid var(--bd)!important}@media screen{#prn{display:none}}@media print{body.prn>*:not(#prn){display:none!important}body.prn #prn{display:block!important;color:#000}body.prn{background:#fff!important}}'}));
document.head.append(Object.assign(document.createElement('style'),{textContent:'#bar{position:fixed;left:0;right:0;bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:5;display:flex;gap:8px;max-width:640px;margin:auto;padding:0 10px}#bar button{flex:1;margin:0;box-shadow:0 4px 14px #0004}'}));
