/* رمز النتيجة: الطالب يرسله في واتساب، والمعلم يلصقه فيظهر التقرير */
const myCode=()=>{const s=enc([1,ST.id,ST.name,ST.cls,ST.pts,Object.entries(ST.r).map(([id,r])=>[ALL.indexOf(L[id]),r.b,r.n,r.w||0,r.d||''])]);return '#M1.'+s+'.'+sum(s)};
const readCodes=t=>{const out=[];let bad=0;for(const m of t.matchAll(/#M1\.([\w-]+)\.(\w{4})/g)){try{if(sum(m[1])!=m[2])throw 0;const [,id,n,c,p,r]=dec(m[1]);
 out.push({id:String(id).replace(/\W/g,'').slice(0,12)||'x',n:String(n||'بدون اسم').slice(0,40),c:String(c||'').slice(0,20),p:+p||0,r:r.filter(x=>ALL[x[0]]).map(x=>[+x[0],Math.min(100,Math.max(0,+x[1]||0)),+x[2]||1,+x[3]||0,/^\d{4}-\d\d-\d\d$/.test(x[4])?x[4]:''])})}catch(e){bad++}}return{out,bad}};
let DB=null,OWN=false,DL=null,TS={},DEMO=false,TERR='';
const TK='madar-t1';
async function boot(){const C=window.claude;if(!C?.use)return;
 C.use('downloads').then(d=>{DL=d}).catch(()=>{});
 try{const u=await C.use('user');OWN=(await u?.isOwner?.())??false}catch(e){}
 try{DB=await C.use('db')}catch(e){}
 if(DB){try{const s=await DB.doc('config/main').get();if(s.exists)useCfg(s.data(),1)}catch(e){}}
 if(OWN&&DB){try{const s=await DB.collection('results').get();s.docs.forEach(d=>{const x=d.data();TS[x.id]=JSON.parse(JSON.stringify(x))})}catch(e){TERR='تعذر تحميل النتائج المحفوظة. أعد فتح الصفحة.'}}
 if(/^#(teacher|me|home|board)?$/.test(location.hash))route()}
const saveRes=async list=>{for(const s of list){const o=TS[s.id]&&norm(TS[s.id]);if(o){const m=Object.fromEntries(o.r.map(x=>[x[0],x]));for(const x of s.r)if(!m[x[0]]||x[2]>=m[x[0]][2])m[x[0]]=x;s={...s,p:Math.max(s.p,o.p),r:Object.values(m)}}
 TS[s.id]=s;if(DB)await DB.doc('results/'+s.id).set({...s,r:s.r.map(x=>({i:x[0],b:x[1],n:x[2],w:x[3],d:x[4]}))})}};
const norm=s=>({...s,r:s.r.map(x=>Array.isArray(x)?x:[x.i,x.b,x.n,x.w,x.d])});
const saveCfg=async c=>{c.v=Date.now();useCfg(c,1);if(DB)await DB.doc('config/main').set(JSON.parse(JSON.stringify(CFG)))};
/* طلاب وهميون لعرض شكل التقرير فقط */
const demo=()=>{const N=['طالب 1','طالب 2','طالب 3','طالب 4','طالب 5','طالب 6','طالب 7','طالب 8'];let z=11;const R=()=>(z=(z*16807)%2147483647)/2147483647;
 return N.map((n,i)=>({id:'d'+i,n,c:i%2?'2/1':'2/2',p:0,r:Array.from({length:9},(_,j)=>{const k=18+j+(i%3)*5,w=[0,1,2,4,8,3,9,5,0,16][R()*10|0],b=100-20*[...w.toString(2)].filter(x=>x=='1').length;return[k,b,1+(R()*3|0),w,'2026-12-'+(20+(R()*7|0))]})})).map(s=>({...s,p:s.r.reduce((a,x)=>a+x[1]/2,0)|0}))};
const rowsT=()=>(DEMO?demo():Object.values(TS).map(norm));
const bar=(t,p,k,e)=>`<div class="br"><span>${t}</span><span><i style="width:${p}%;${k?'--k:'+k:''}"></i></span><b>${e??p+'%'}</b></div>`;
function report(){const S=rowsT(),A=S.flatMap(s=>s.r.map(x=>({s,l:ALL[x[0]],b:x[1],n:x[2],w:x[3],d:x[4]}))),avg=a=>a.length?Math.round(a.reduce((x,y)=>x+y.b,0)/a.length):0;
 const by=(k)=>{const m=new Map();for(const a of A){const i=k(a);m.has(i)?m.get(i).push(a):m.set(i,[a])}return[...m]};
 const weak=by(a=>a.l).map(([l,a])=>({l,p:avg(a),n:a.length})).sort((a,b)=>a.p-b.p).slice(0,6);
 const hard=new Map();for(const a of A)a.l.q.forEach((q,i)=>{const h=hard.get(q)||{q,w:0,n:0};h.n++;if(a.w>>i&1)h.w++;hard.set(q,h)});
 return{S,A,avg:avg(A),att:A.reduce((x,a)=>x+a.n,0),cs:CO.map(c=>({c,a:A.filter(a=>a.l.c==c)})).map(x=>({...x,p:avg(x.a)})),
 dist:[['90 فأعلى',A.filter(a=>a.b>=90).length,'#0b8f58'],['من 70 إلى 89',A.filter(a=>a.b>=70&&a.b<90).length,'#2f86d6'],['من 50 إلى 69',A.filter(a=>a.b>=50&&a.b<70).length,'#e29a1a'],['أقل من 50',A.filter(a=>a.b<50).length,'#d0432b']],
 weak,hard:[...hard.values()].filter(h=>h.w).sort((a,b)=>b.w/b.n-a.w/a.n||b.w-a.w).slice(0,5),top:S.map(s=>({n:s.n,p:s.p,c:s.r.filter(x=>x[1]>=60).length,k:s.c,a:Math.round(s.r.reduce((t,x)=>t+x[1],0)/(s.r.length||1)),id:s.id})).sort((a,b)=>b.p-a.p)}}
const V_teacher=()=>{if(!OWN&&!window.TEST_OWNER){return `<section class="w p"><h1 style="font-size:32px">لوحة المعلم</h1><p style="margin-top:8px">تظهر هذه اللوحة لصاحب المنصة عندما يفتحها بحسابه.</p></section>`}
 const R=report(),has=R.A.length;const lv=p=>p>=80?'#0b8f58':p>=60?'#e29a1a':'#d0432b';
 return `<div class="top"><div class="w"><h1>لوحة المعلم</h1><p>الصق رموز الطلاب، وسيظهر التقرير فورًا.</p></div></div>
<div class="w">
<div class="tc"><h2>أضف نتائج الطلاب</h2><label for="tcode">الصق رسائل الطلاب كما وصلتك، رسالة أو عشرات الرسائل معًا</label><textarea id="tcode" placeholder="#M1..."></textarea><div class="row" style="margin-top:10px"><button class="b y" data-t="add">أضف النتائج</button><button class="b g" data-t="ask">انسخ رسالة طلب النتائج</button></div>${TERR?`<p style="color:var(--no)">${TERR}</p>`:''}${!DB&&!window.TEST_OWNER?'<p class="mut sm">الحفظ الدائم غير متاح في هذا العرض، فالنتائج هنا مؤقتة.</p>':''}</div>
${has?`${DEMO?'<p class="hn" style="margin-bottom:14px"><b>هذه بيانات مثال</b>أسماء ونتائج وهمية لترى شكل التقرير. <button class="b g" data-t="demo">أخفِ المثال</button></p>':''}
<div class="kp"><div><b>${R.S.length}</b>طلاب</div><div><b>${R.avg}%</b>متوسط النتائج</div><div><b>${R.att}</b>محاولات</div><div><b>${R.A.filter(a=>a.b>=60).length}</b>دروس مجتازة</div></div>
<div class="tg" style="padding-block:24px">
<div><h2>توزيع النتائج</h2>${R.dist.map(([t,n,k])=>bar(t,Math.round(n/has*100),k,n)).join('')}</div>
<div><h2>متوسط كل مقرر</h2>${R.cs.map(x=>bar(F(x.c.t),x.p,x.c.c,x.a.length?x.p+'%':'—')).join('')}</div>
<div><h2>الدروس الأضعف</h2>${R.weak.map(x=>bar(F(x.l.t),x.p,lv(x.p))).join('')}</div>
<div><h2>أسئلة أخطأ فيها الطلاب أكثر</h2>${R.hard.length?R.hard.map(h=>`<p style="padding:8px 0;border-bottom:1px solid var(--ln)">${F(h.q.q)} <span class="mut sm">أخطأ ${h.w} من ${h.n}</span></p>`).join(''):'<p>لا أخطاء مسجلة.</p>'}</div></div>
<div class="tc"><h2>الطلاب</h2><table><thead><tr><th>الاسم</th><th>الصف</th><th>المتوسط</th><th>النقاط</th></tr></thead><tbody>${R.top.map(s=>`<tr><td>${esc(s.n)}</td><td>${F(s.k)||'—'}</td><td>${s.a}%</td><td>${s.p}</td></tr>`).join('')}</tbody></table>
<div class="row" style="margin-top:14px"><button class="b" data-t="csv">تنزيل ملف Excel</button><button class="b g" data-t="copyr">نسخ التقرير</button>${DEMO?'':'<button class="b g" data-t="board">انشر لوحة الأوائل</button>'}</div></div>`
:`<div class="tc"><h2>لا توجد نتائج بعد</h2><p>عندما يضغط الطالب «أرسل نتيجتي للمعلم» ينسخ رمزًا قصيرًا. الصق الرمز في المربع أعلاه.</p><p style="margin-top:12px"><button class="b g" data-t="demo">اعرض تقريرًا ببيانات مثال</button></p></div>`}
<div class="tc"><h2>أسئلتك الخاصة</h2><p>انسخ الصفوف من Excel والصقها: السؤال، ثم الإجابة الصحيحة، ثم ثلاث إجابات خاطئة، ثم التلميح. أو اختر ملف <bdi dir="ltr">CSV</bdi>.</p>
<label for="tl">الدرس</label><select id="tl">${CO.map(c=>`<optgroup label="${esc(c.t)}">${c.ls.map(l=>`<option value="${l.id}">${l.n} ${esc(l.t)}</option>`).join('')}</optgroup>`).join('')}</select>
<label for="tq">الأسئلة</label><textarea id="tq"></textarea><label for="tf">ملف <bdi dir="ltr">CSV</bdi></label><input type="file" id="tf" accept=".csv,.txt,.tsv,text/csv,text/plain">
<div class="row" style="margin-top:10px"><button class="b y" data-t="addq">أضف الأسئلة</button></div>
${CFG.q.length?`<table style="margin-top:14px"><tbody>${CFG.q.map((q,i)=>`<tr><td>${F(q.q)}<br><span class="mut sm">${F(L[q.l].c.t+'، '+L[q.l].t)}</span></td><td style="width:70px"><button class="b g" data-t="delq" data-i="${i}">حذف</button></td></tr>`).join('')}</tbody></table>`:''}</div>
<div class="tc"><h2>هوية المنصة</h2><label for="tn">اسم المنصة</label><input id="tn" maxlength="40" value="${esc(CFG.name)}" placeholder="مدار الكيمياء"><label for="tt">اسم المعلم في الشهادة</label><input id="tt" maxlength="40" value="${esc(CFG.teacher)}" placeholder="اسم المعلم">
<p style="margin:12px 0 6px;font-weight:500">لون المنصة</p><div class="row sw">${[['','#07525c','فيروزي'],['blue','#173f8f','أزرق'],['plum','#63204f','توتي'],['green','#14532d','أخضر']].map(([k,c,t])=>`<button data-t="col" data-k="${k}" aria-label="${t}" aria-pressed="${CFG.color==k}" style="background:${c}"></button>`).join('')}</div>
<div class="row" style="margin-top:14px"><button class="b" data-t="cfg">حفظ الهوية</button></div></div>
<div class="tc"><h2>أوصل تعديلاتك للطلاب</h2><p>الأسئلة والاسم واللون ولوحة الأوائل تصل للطالب بهذا الرمز، ويلصقه مرة واحدة في صفحة «حسابي».</p><p style="margin-top:10px"><button class="b y" data-t="share">انسخ رمز المعلم</button></p></div></div>`};
const parseQ=(t,l)=>{const out=[];let bad=0;for(const ln of t.split(/\r?\n/)){if(!ln.trim())continue;let p;if(ln.includes('\t'))p=ln.split('\t');else if(ln.includes('|'))p=ln.split('|');else{p=[];let c='',q=0;for(const x of ln){if(x=='"')q^=1;else if((x==','||x==';')&&!q){p.push(c);c=''}else c+=x}p.push(c)}
 p=p.map(x=>x.trim().replace(/^"|"$/g,''));const o=p.slice(1,5).filter(Boolean);if(p[0]&&o.length>=2&&new Set(o).size==o.length)out.push({l,q:p[0].slice(0,300),o:o.map(x=>x.slice(0,120)),h:(p[5]||'').slice(0,200),e:(p[6]||'').slice(0,300)});else bad++}return{out,bad}};
async function tClick(b){const t=b.dataset.t;const guard=async f=>{b.disabled=true;try{await f()}catch(e){toast('تعذر الحفظ. حاول مرة أخرى')}b.disabled=false};
 const cur=()=>JSON.parse(JSON.stringify(CFG));
 if(t=='demo'){DEMO=!DEMO;route()}
 if(t=='add'){const {out,bad}=readCodes($('#tcode').value);if(!out.length)return toast(bad?'الرمز ناقص أو معدّل. اطلب نسخه من جديد':'لم أجد رمزًا يبدأ بـ #M1');await guard(async()=>{await saveRes(out);DEMO=false;route();toast(`أضيفت نتائج ${out.length}${bad?`، وتعذرت قراءة ${bad}`:''}`)})}
 if(t=='ask')copy('السلام عليكم\nبعد أن تنهي دروسك في '+(CFG.name||'مدار الكيمياء')+' افتح صفحة «حسابي»، واضغط «أرسل نتيجتي للمعلم»، ثم الصق الرسالة هنا.');
 if(t=='addq'){const {out,bad}=parseQ($('#tq').value,$('#tl').value);if(!out.length)return toast('اكتب السؤال ثم الإجابات في صف واحد');await guard(async()=>{const c=cur();c.q.push(...out);await saveCfg(c);route();toast(`أضيفت ${out.length}${bad?`، وتُركت ${bad} لنقص الإجابات`:''}`)})}
 if(t=='delq')await guard(async()=>{const c=cur();c.q.splice(+b.dataset.i,1);await saveCfg(c);route()});
 if(t=='col'){$$('.sw button').forEach(x=>x.setAttribute('aria-pressed',x==b));const k=b.dataset.k;if(k)document.documentElement.dataset.c=k;else delete document.documentElement.dataset.c}
 if(t=='cfg')await guard(async()=>{const c=cur();c.name=$('#tn').value.trim();c.teacher=$('#tt').value.trim();c.color=$('.sw [aria-pressed=true]').dataset.k;await saveCfg(c);toast('حُفظت الهوية')});
 if(t=='board')await guard(async()=>{const c=cur();c.board=report().top.slice(0,10).map(x=>({n:x.n,p:x.p,c:x.c}));await saveCfg(c);toast('نُشرت لوحة الأوائل')});
 if(t=='share'){const s=enc(CFG);copy('رمز المعلم لمنصة '+(CFG.name||'مدار الكيمياء')+':\n#T1.'+s+'.'+sum(s))}
 if(t=='copyr'){const R=report();copy(`${DEMO?'بيانات مثال\n':''}تقرير ${CFG.name||'مدار الكيمياء'} ${today()}\nالطلاب: ${R.S.length}\nمتوسط النتائج: ${R.avg}%\nالمحاولات: ${R.att}\n\nالدروس الأضعف:\n${R.weak.map(x=>`- ${x.l.t}: ${x.p}%`).join('\n')}\n\nالأوائل:\n${R.top.slice(0,5).map((x,i)=>`${i+1}. ${x.n}: ${x.p} نقطة`).join('\n')}`)}
 if(t=='csv'){const R=report(),q=x=>{x=String(x);if(/^[=+\-@]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'};const s='\ufeff'+[['الاسم','الصف','المقرر','الدرس','النتيجة %','المحاولات','التاريخ'],...R.A.map(a=>[a.s.n,a.s.c,a.l.c.t,a.l.n+' '+a.l.t,a.b,a.n,a.d])].map(r=>r.map(q).join(',')).join('\r\n');
  if(!DL)return copy(s);try{await DL.save({filename:'نتائج مدار الكيمياء.csv',data:new Blob([s],{type:'text/csv;charset=utf-8'})})}catch(e){toast('لم يُحفظ الملف')}}}
