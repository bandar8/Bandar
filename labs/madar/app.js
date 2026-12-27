/* الصفحات والتنقل */
let Q=null;
const NM=()=>CFG.name||'مدار الكيمياء';
const nextL=()=>L[ST.last]&&!(best(ST.last)>=60)?L[ST.last]:ALL.find(l=>l.c==(L[ST.last]?.c||CO[0])&&!(best(l.id)>=60))||ALL.find(l=>!(best(l.id)>=60));
const wrongs=()=>Object.keys(ST.w).map(k=>{const [a,i]=k.split('.');return L[a]?.q[i]}).filter(Boolean);
const V={
home(){const done=ALL.filter(l=>best(l.id)>=60).length,n=nextL(),w=wrongs().length,nq=ALL.reduce((a,l)=>a+qsOf(l).length,0);
 return `<div class="hero"><div class="w"><div class="tx"><h1>${esc(NM())}</h1><p style="margin-top:8px;font-size:18px">اقرأ الفكرة، صِل البطاقات، ثم حل التحدي. كل درس تجتازه يرفع السائل في دورقك.</p><div class="row">${n?`<a class="b y" href="#l-${n.id}">${done||ST.last?'<span>تابع: '+F(n.t)+'</span>':'ابدأ أول درس'}</a>`:'<a class="b y" href="#daily">تحدي اليوم</a>'}</div></div>${scene(done/ALL.length*100)}</div></div>
<div class="stats"><div><b>${done}/${ALL.length}</b><span>درسًا مجتازًا</span></div><div><b>${ST.pts}</b><span>نقطة</span></div><div><b>${nq}</b><span>سؤالًا بتلميح</span></div></div>
<section class="w p"><h2>اختر مقررك</h2><div class="cs">${CO.map(c=>{const p=prog(c);return `<a class="cc" style="--c:${c.c}" href="#c-${c.id}">${art(c.id)}<h3>${F(c.t)}</h3><p>${c.g}<br>${p.n} من ${c.ls.length} درسًا</p><span class="bar"><i style="width:${p.p}%"></i></span></a>`}).join('')}</div></section>
<section class="w p" style="padding-top:6px"><h2>العب وراجع</h2><div class="play">
<a class="pl" href="#daily">${flask(ST.day==today()?100:35,'#ff5d3d')}<span><h3>تحدي اليوم</h3>${ST.day==today()?'أنهيته اليوم. عد غدًا أو العبه من جديد.':'عشرة أسئلة من كل المقررات.'}</span></a>
<a class="pl" href="#sprint"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="34" r="22" fill="#ffc629"/><circle cx="30" cy="34" r="16" fill="#fff"/><path d="M30 34V23M30 34l7 5" stroke="#0d2b31" stroke-width="4" stroke-linecap="round"/><path d="M24 7h12M30 7v5M47 15l4-4" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/></svg><span><h3>سباق 60 ثانية</h3>كم إجابة صحيحة تجمع؟${ST.sp?` رقمك ${ST.sp}.`:''}</span></a>
<a class="pl" href="#lab">${flask(70,'#19b5a5')}<span><h3>المختبر</h3>ست تجارب تتحكم فيها بيدك.</span></a>
${w?`<a class="pl" href="#fix"><svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="25" fill="#b3243f"/><path d="M41 24a13 13 0 1 0 2 9" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M43 13v12H31z" fill="#fff"/></svg><span><h3>أصلح أخطاءك</h3>${w} من الأسئلة تنتظر محاولة ثانية.</span></a>`:''}</div></section>`},
course(id){const c=CO.find(c=>c.id==id);if(!c)return V.home();const p=prog(c);return `<div style="--c:${c.c}"><div class="top"><div class="w">${art(c.id,'big')}<a class="bk" href="#home">الرئيسية</a><h1>${F(c.t)}</h1><p>${c.g}، ${c.ls.length} درسًا. اجتزت ${p.n}.</p></div></div><div class="w" style="padding-bottom:30px">${c.us.map(u=>`<section class="ch"><h2>الفصل ${['','الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع'][u.n]}: ${F(u.t)}</h2><div class="lsg">${u.ls.map(l=>`<a class="ls" href="#l-${l.id}">${tube(best(l.id),c.c)}<b><bdi dir="ltr">${l.n}</bdi> ${F(l.t)}</b><i>${best(l.id)==null?'':best(l.id)+'%'}</i></a>`).join('')}</div></section>`).join('')}</div></div>`},
lesson(id){const l=L[id];if(!l)return V.home();const nx=ALL[ALL.indexOf(l)+1];return `<div style="--c:${l.c.c}"><div class="top"><div class="w"><a class="bk" href="#c-${l.c.id}"><span>${F(l.c.t)}، الفصل ${l.u.n}</span></a><h1>${F(l.t)}</h1></div></div>
<div class="w" style="padding-block:20px 30px;display:grid;gap:26px"><section><h2 style="font-size:25px;margin-bottom:10px">الفكرة</h2><ul class="id">${l.p.map(x=>`<li>${F(x)}</li>`).join('')}</ul></section>
<section><h2 style="font-size:25px">صِل البطاقات</h2><p class="mut" style="margin-bottom:10px" id="mh">اضغط بطاقة من اليمين ثم ما يناسبها من اليسار.</p><div class="mt" id="mt"></div></section>
<section class="row"><a class="b y" style="flex:1;min-width:220px;font-size:19px;min-height:56px" href="#q-${l.id}">ابدأ التحدي: ${qsOf(l).length} أسئلة</a>${nx&&nx.c==l.c?`<a class="b g" href="#l-${nx.id}">الدرس التالي</a>`:''}</section>${best(id)!=null?`<p class="mut">أفضل نتيجة لك ${best(id)}%.${best(id)>=60?` <a href="#cert-${id}" style="color:var(--t);font-weight:600">اعرض شهادتك</a>`:''}</p>`:''}</div></div>`},
lab(){return `<div class="top"><div class="w"><h1>المختبر</h1><p>حرّك وغيّر وراقب ما يحدث.</p></div></div><div class="w p" style="padding-block:20px"><div class="cs">${LAB.map(([k,t,s,c],i)=>`<a class="cc" style="--c:${['#0b7a84','#7a3fb0','#2461a8','#c2560c','#b3243f','#4a5b13'][i]}" href="#lab-${k}"><svg viewBox="0 0 170 170" aria-hidden="true">${LART[k]}</svg><h3 style="font-size:26px">${t}</h3><p style="max-width:62%">${s}</p></a>`).join('')}</div></div>`},
exp(k){const x=LAB.find(x=>x[0]==k);if(!x)return V.lab();return `<div class="w" style="padding-block:10px 24px;max-width:760px"><a href="#lab" style="display:inline-flex;align-items:center;min-height:44px;color:var(--t);font-weight:600;text-decoration:none">كل التجارب</a><h1 style="font-size:32px;margin-bottom:12px">${x[1]}</h1><div id="x"></div></div>`},
board(){const b=CFG.board,T=b.slice(0,3),o=[T[1],T[0],T[2]];return `<div class="top"><div class="w"><h1>لوحة الأوائل</h1><p>النقاط من التحديات والمختبر.</p></div></div><div class="w p" style="padding-block:26px">${b.length?`<div class="pod">${o.map((x,i)=>x?`<div style="height:${[130,170,108][i]}px"><b>${[2,1,3][i]}</b>${esc(x.n)}<br>${x.p}</div>`:'').join('')}</div><table style="margin-top:0"><tbody>${b.slice(3).map((x,i)=>`<tr><td style="width:40px">${i+4}</td><td>${esc(x.n)}</td><td>${x.p} نقطة</td></tr>`).join('')}</tbody></table>`:`<div class="res">${flask(20,'#ffc629').replace('<svg','<svg style="width:120px"')}<h2>المراكز ما زالت شاغرة</h2><p style="max-width:32em">أرسل نتيجتك للمعلم من صفحة «حسابي». عندما ينشر اللوحة تظهر الأسماء هنا.</p></div>`}<p class="hn" style="margin-top:22px"><b>رصيدك الآن ${ST.pts} نقطة</b>الإجابة الصحيحة 10، ومع التلميح 5، وثلاث إجابات متتالية تزيدك 5.</p></div>`},
me(){const r=Object.entries(ST.r).filter(([k])=>L[k]).sort((a,b)=>(b[1].d||'').localeCompare(a[1].d||''));return `<div class="top"><div class="w"><h1>${esc(ST.name)||'حسابي'}</h1><p>${ST.cls?'الصف '+F(ST.cls)+'، ':''}${ST.pts} نقطة، الدروس التي جربتها: ${r.length}</p></div></div><div class="w" style="padding-bottom:30px">
<div class="tc"><div class="row"><button class="b y" data-a="send">أرسل نتيجتي للمعلم</button><button class="b g" data-a="name">${ST.name?'تعديل الاسم':'اكتب اسمك'}</button><button class="b g" data-a="snd">${ST.snd?'كتم الصوت':'تشغيل الصوت'}</button></div><p class="mut sm" style="margin-top:8px">يُنسخ رمز نتيجتك، ثم الصقه لمعلمك في واتساب.</p></div>
${CO.map(c=>bar(F(c.t),prog(c).p,c.c)).join('')}
<div class="tc" style="margin-top:20px"><h2>شهاداتي</h2>${r.filter(x=>x[1].b>=60).length?r.filter(x=>x[1].b>=60).map(([k,x])=>`<a class="ls" href="#cert-${k}">${tube(x.b,L[k].c.c)}<b>${F(L[k].t)}<br><span class="mut sm">${F(L[k].c.t)}</span></b><i>${x.b}%</i></a>`).join(''):'<p>اجتز درسًا بنتيجة 60% فأكثر لتظهر شهادته هنا.</p>'}</div>
<div class="tc"><h2>رمز المعلم</h2><label for="tk">إذا أرسل معلمك رمزًا، الصقه هنا</label><input id="tk" placeholder="#T1..." autocomplete="off"><p style="margin-top:10px"><button class="b g" data-a="tcode">تفعيل</button></p></div>
<p class="mut sm">تقدمك محفوظ في هذا الجهاز والمتصفح فقط.</p>${OWN||window.TEST_OWNER?'<p style="margin-top:16px"><a class="b" href="#teacher">لوحة المعلم</a></p>':''}</div>`},
cert(id){const l=L[id];if(!l||!(best(id)>=60))return V.me();return `<div class="w res"><h1>شهادتك</h1><img class="cert" id="ci" alt="شهادة إنجاز درس ${esc(l.t)}"><div class="row" style="justify-content:center"><button class="b y" data-a="dlc" data-i="${id}">حفظ الصورة</button><a class="b g" href="#l-${id}">العودة للدرس</a></div><p class="mut sm">أو اضغط مطولًا على الصورة لحفظها.</p></div>`},
teacher(){return V_teacher()}};
const LART={atom:ART.k1,mol:ART.k21,cell:ART.k3,
 gas:`<path d="M24 40v86h122V40" fill="none" stroke="#fff" stroke-width="7"/><rect x="30" y="52" width="110" height="16" rx="4" fill="#ffc629"/><path d="M85 52V14M62 14h46" stroke="#ffc629" stroke-width="10" stroke-linecap="round"/>${[[48,92],[78,84],[104,104],[126,86],[62,112],[90,112]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#8fe3ff"/>`).join('')}`,
 rate:`<circle cx="52" cy="98" r="28" fill="#ff5d3d"/><circle cx="118" cy="74" r="28" fill="#5fb6ff"/><path d="M85 30v22M60 38l9 18M112 122l8 18M85 146v-20" stroke="#ffc629" stroke-width="8" stroke-linecap="round"/>`,
 ph:`<path d="M50 22v92a35 35 0 1 0 70 0V22" fill="#fff" fill-opacity=".25" stroke="#fff" stroke-width="7"/><path d="M54 70h62v44a31 31 0 0 1-62 0z" fill="#ffc629"/><path d="M54 104h62v10a31 31 0 0 1-62 0z" fill="#4cb04a"/><circle cx="76" cy="124" r="6" fill="#fff"/><circle cx="96" cy="92" r="5" fill="#fff"/>`};

/* لعبة الوصل */
function matchGame(l){const el=$('#mt');if(!el)return;const A=shuf(l.m.map((x,i)=>i)),B=shuf(l.m.map((x,i)=>i));let s=null,d=0;
 el.innerHTML=A.map((a,i)=>`<button data-s="a" data-v="${a}">${F(l.m[a][0])}</button><button data-s="b" data-v="${B[i]}">${F(l.m[B[i]][1])}</button>`).join('');
 el.onclick=e=>{const b=e.target.closest('button');if(!b||b.classList.contains('dn'))return;SND.tap();if(!s||s.dataset.s==b.dataset.s){s?.classList.remove('on');s=b;b.classList.add('on');return}
  if(s.dataset.v==b.dataset.v){[s,b].forEach(x=>{x.classList.remove('on');x.classList.add('dn')});SND.pop();if(++d==4){SND.ok();$('#mh').textContent='أحسنت، أكملت كل البطاقات.';if(!ST.w['m'+l.id]){boom()}}}
  else{const p=s;[p,b].forEach(x=>{x.classList.add('shk');setTimeout(()=>x.classList.remove('shk'),400)});p.classList.remove('on');SND.no()}s=null}}

/* التحدي */
const mk=q=>{const o=q.tf?['صحيحة','خاطئة']:shuf(q.o);return{k:q.k,own:q.own?q:0,o,a:o.indexOf(q.o[0]),s:-1,h:0,f:0}};
const qOf=x=>x.own||L[x.k.split('.')[0]].q[+x.k.split('.')[1]];
const start=(mode,qs,l)=>{Q={mode,l:l?.id||'',q:qs.map(mk),i:0,st:0,pts:0,t:mode=='sprint'?60:0,ms:Date.now(),end:0};ST.last=l?.id||ST.last;save();drawQ()};
const icon={x:'<path d="M6 6l12 12M18 6 6 18"/>',s1:'<path d="M4 9v6h4l5 4V5L8 9zM17 9q2 3 0 6"/>',s0:'<path d="M4 9v6h4l5 4V5L8 9zM17 9l4 6M21 9l-4 6"/>'};
let tick;
function drawQ(){document.body.classList.add('quiz');const q=Q.q[Q.i],D=qOf(q),l=D.l?.c?D.l:L[Q.l||D.l],c=l.c.c,ok=Q.q.filter(x=>x.f&&x.s==x.a).length;
 $('#v').innerHTML=`<div style="--c:${c}"><div class="qh"><div class="w"><button class="ib" data-z="exit" aria-label="خروج"><svg viewBox="0 0 24 24">${icon.x}</svg></button>${Q.mode=='sprint'?`<b class="d" id="tm" style="flex:1;font-size:26px">${Q.t}</b><b>${ok} صحيحة</b>`:`<div class="dots" role="img" aria-label="السؤال ${Q.i+1} من ${Q.q.length}">${Q.q.map((x,i)=>`<i class="${x.f?(x.s==x.a?'r':'x'):i==Q.i?'n':''}"></i>`).join('')}</div><b>${Q.i+1}/${Q.q.length}</b>`}<button class="ib" data-z="snd" aria-label="الصوت"><svg viewBox="0 0 24 24">${icon['s'+(ST.snd?1:0)]}</svg></button></div></div>
<div class="w qz"><div class="qt">${flask(Q.mode=='sprint'?Math.min(100,ok*8):ok/Q.q.length*100,c)}<div><p class="mut sm">${D.tf?'هل العبارة صحيحة؟':F(l.t)}</p><h1>${F(D.q)}</h1></div></div>
<div class="op">${q.o.map((o,i)=>`<button data-o="${i}" ${q.f?'disabled':''} class="${q.f?(i==q.a?'r':i==q.s?'x':''):i==q.s?'on':''}" ${q.f?'':`aria-pressed="${i==q.s}"`}><span class="k">${'أبجد'[i]}</span><span>${F(o)}</span></button>`).join('')}</div>
${q.h&&!q.f?`<div class="hn"><b>تلميح</b>${F(D.h)}</div>`:''}${q.f?`<div class="ex" role="status"><b style="color:var(--${q.s==q.a?'ok':'no'})">${q.s==q.a?['إجابة صحيحة','أحسنت','ممتاز'][Q.i%3]+(Q.st>=3?`، ${Q.st} متتالية`:''):'الإجابة الصحيحة: '+F(q.o[q.a])}</b>${F(D.e)}</div>`:''}</div>
<div class="ft"><div class="w">${!q.f&&Q.mode!='sprint'&&D.h?`<button class="b g" data-z="hint" ${q.h?'disabled':''}>تلميح</button>`:''}${q.f?`<button class="b y" data-z="next">${Q.i+1<Q.q.length?'السؤال التالي':'اعرض النتيجة'}</button>`:`<button class="b" data-z="ok" ${q.s<0?'disabled':''}>تأكيد الإجابة</button>`}</div></div></div>`;
 clearInterval(tick);if(Q.mode=='sprint')tick=setInterval(()=>{Q.t--;if($('#tm'))$('#tm').textContent=Q.t;if(Q.t<=0){clearInterval(tick);endQ()}},1000)}
function check(){const q=Q.q[Q.i],D=qOf(q),good=q.s==q.a;q.f=1;if(good){Q.st++;let p=q.h?5:10;if(Q.st%3==0)p+=5;Q.pts+=p;SND.ok();delete ST.w[q.k];if(Q.st%3==0)boom(innerWidth/2,innerHeight*.4,34)}else{Q.st=0;SND.no();if(!q.own)ST.w[q.k]=1}save();
 if(Q.mode=='sprint'){if(Q.i+1<Q.q.length){Q.i++;drawQ()}else endQ()}else{drawQ();$('[data-z=next]').focus({preventScroll:true});$('.ex').scrollIntoView({block:'nearest'})}}
function endQ(){clearInterval(tick);const A=Q.q.filter(x=>x.f),ok=A.filter(x=>x.s==x.a).length,p=Math.round(ok/(Q.mode=='sprint'?A.length||1:Q.q.length)*100),l=L[Q.l],sec=Math.round((Date.now()-Q.ms)/1000);Q.end=1;ST.pts+=Q.pts;
 if(Q.mode=='lesson'){const r=ST.r[Q.l]||{b:0,n:0};let w=0;Q.q.forEach(x=>{if(!x.own&&x.s!=x.a)w|=1<<+x.k.split('.')[1]});ST.r[Q.l]={b:Math.max(r.b,p),n:r.n+1,w,d:today()}}
 if(Q.mode=='daily')ST.day=today();let rec=0;if(Q.mode=='sprint'&&ok>(ST.sp||0)){ST.sp=ok;rec=1}save();
 const bad=A.filter(x=>x.s!=x.a),c=l?.c.c||'var(--p2)',nx=l&&ALL[ALL.indexOf(l)+1];document.body.classList.remove('quiz');
 $('#v').innerHTML=`<div class="w res" style="--c:${c}"><svg class="rg" viewBox="0 0 190 190" role="img" aria-label="${p}%"><circle cx="95" cy="95" r="80" fill="none" stroke="var(--s)" stroke-width="20"/><circle cx="95" cy="95" r="80" fill="none" stroke="${c}" stroke-width="20" stroke-linecap="round" stroke-dasharray="${p*5.0265} 600" transform="rotate(-90 95 95)"/><text x="95" y="110" text-anchor="middle" font-size="46" font-weight="800" fill="var(--ink)" font-family="Baloo Bhaijaan 2,Tahoma" direction="ltr">${Q.mode=='sprint'?ok:p+'%'}</text></svg>
<h1>${Q.mode=='sprint'?(rec?'رقم قياسي جديد لك':'انتهى الوقت'):grade(p)}</h1><p>${l?F(l.t)+'. ':''}${ok} صحيحة من ${A.length}، و${Q.pts} نقطة${Q.mode=='sprint'?'':`، في ${sec<60?sec+' ثانية':Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')+' دقيقة'}`}.</p>
<div class="row" style="justify-content:center">${Q.mode=='lesson'&&p>=60?`<a class="b y" href="#cert-${Q.l}">شهادتي</a>`:''}${nx&&p>=60&&nx.c==l.c?`<a class="b" href="#l-${nx.id}">الدرس التالي</a>`:''}<button class="b g" data-a="again">حاول من جديد</button>${Q.mode=='lesson'?'<button class="b g" data-a="send">أرسل نتيجتي للمعلم</button>':'<a class="b g" href="#home">الرئيسية</a>'}</div>
${bad.length?`<div class="mis"><h2 style="margin-top:14px">راجع أخطاءك</h2>${bad.map(x=>{const D=qOf(x);return `<div>${F(D.q)}<br><b>${F(x.o[x.a])}</b><br><span class="mut">${F(D.e)}</span></div>`}).join('')}</div>`:''}</div>`;
 scrollTo(0,0);if(p>=60&&A.length){SND.win();boom()}
 if(Q.mode=='lesson'&&!ST.name)askName()}
const again=()=>{const m=Q?.mode,l=L[Q?.l];if(m=='lesson')start(m,shuf(qsOf(l)),l);else route()};

/* الاسم والشهادة */
function askName(then){const d=$('#dlg');d.innerHTML=`<form method="dialog"><h2>اسمك في الشهادة</h2><label for="nm">الاسم</label><input id="nm" maxlength="40" autocomplete="name" value="${esc(ST.name)}"><label for="nc">الصف</label><input id="nc" maxlength="20" placeholder="مثال: 2/1" value="${esc(ST.cls)}"><div class="row" style="margin-top:16px"><button class="b y" id="ns">حفظ</button><button class="b g" id="nx">لاحقًا</button></div></form>`;
 d.showModal();$('#ns').onclick=e=>{const v=$('#nm').value.trim();if(!v){e.preventDefault();$('#nm').focus();return}ST.name=v;ST.cls=$('#nc').value.trim();save();setTimeout(()=>{then?then():/^#(me|cert)/.test(location.hash)&&route()})};$('#nx').onclick=()=>{}}
async function cert(id){try{await Promise.race([Promise.all(['800 60px "Baloo Bhaijaan 2"','500 30px "Readex Pro"'].map(f=>document.fonts.load(f,'كيمياء'))),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 const l=L[id],r=ST.r[id],W=1200,H=850,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d'),P=getComputedStyle(document.documentElement).getPropertyValue('--p').trim()||'#07525c';
 const T=(t,x,y,f,col,al='center')=>{g.font=f+' "Baloo Bhaijaan 2","Readex Pro",Tahoma';g.fillStyle=col;g.textAlign=al;g.direction='rtl';let k=+f.match(/(\d+)px/)[1];while(g.measureText(t).width>880&&k>24){k-=2;g.font=f.replace(/\d+px/,k+'px')+' "Baloo Bhaijaan 2","Readex Pro",Tahoma'}g.fillText(t,x,y)};
 g.fillStyle='#fff';g.fillRect(0,0,W,H);g.fillStyle=P;g.fillRect(0,0,W,150);g.fillRect(0,H-26,W,26);
 g.save();g.beginPath();g.rect(0,0,W,H);g.clip();const at=(x,y,s)=>{g.lineWidth=5*s;for(let i=0;i<3;i++){g.strokeStyle=l.c.c+'55';g.beginPath();g.ellipse(x,y,150*s,54*s,i*Math.PI/3,0,7);g.stroke()}g.fillStyle='#ff5d3d';g.beginPath();g.arc(x,y,24*s,0,7);g.fill();for(let i=0;i<3;i++){g.fillStyle='#ffc629';g.beginPath();g.arc(x+150*s*Math.cos(i*Math.PI/3),y+150*s*Math.sin(i*Math.PI/3),14*s,0,7);g.fill()}};at(70,H-90,1.15);at(W-60,250,1);g.restore();
 T('شهادة إنجاز',W/2,102,'800 74px','#fff');T(NM(),W/2,212,'700 34px',P);T('تُمنح للطالب',W/2,280,'600 30px','#4a666b');T(ST.name||'اسم الطالب',W/2,368,'800 78px','#0d2b31');T('لاجتيازه درس',W/2,432,'600 30px','#4a666b');T(l.t,W/2,500,'800 50px',l.c.c);T(`مقرر ${l.c.t.split(' ')[0]} \u2066${l.c.t.split(' ')[1]}\u2069`,W/2,552,'600 32px','#0d2b31');
 g.lineWidth=16;g.strokeStyle='#e3eeec';g.beginPath();g.arc(W/2,665,72,0,7);g.stroke();g.strokeStyle=l.c.c;g.lineCap='round';g.beginPath();g.arc(W/2,665,72,-Math.PI/2,-Math.PI/2+Math.PI*2*r.b/100);g.stroke();T('\u2066'+r.b+'%\u2069',W/2,681,'800 44px','#0d2b31');
 T(grade(r.b),W/2,784,'800 36px','#0d2b31');T('المعلم',W-250,650,'600 26px','#4a666b');T(CFG.teacher||'',W-250,694,'700 34px','#0d2b31');T('التاريخ',250,650,'600 26px','#4a666b');T('\u2066'+(r.d||today())+'\u2069',250,694,'700 34px','#0d2b31');return c}
async function showCert(id){const c=await cert(id);if($('#ci'))$('#ci').src=c.toDataURL('image/png')}

/* التنقل */
function route(){stop();stop=()=>{};clearInterval(tick);const h=location.hash.slice(1)||'home',m=h.match(/^([a-z]+)(?:-(.+))?$/)||[],v=$('#v');document.body.classList.remove('quiz');const [k,a]=[m[1],m[2]];
 if(k=='q'&&L[a])start('lesson',shuf(qsOf(L[a])),L[a]);
 else if(k=='daily')start('daily',shuf(ALL).slice(0,10).map(l=>shuf(l.q)[0]));
 else if(k=='sprint')start('sprint',shuf(ALL.flatMap(l=>l.q.filter(q=>q.q.length<80))).slice(0,60));
 else if(k=='fix'&&wrongs().length)start('fix',shuf(wrongs()).slice(0,10));
 else{Q=null;v.innerHTML=k=='c'?V.course(a):k=='l'?V.lesson(a):k=='lab'?(a?V.exp(a):V.lab()):k=='cert'?V.cert(a):k=='board'?V.board():k=='me'?V.me():k=='teacher'?V.teacher():V.home();
  if(k=='l'&&L[a])matchGame(L[a]);if(k=='lab'&&a&&X[a])X[a]($('#x'));if(k=='cert'&&best(a)>=60)showCert(a)}
 const t={c:'home',l:'home',cert:'me',teacher:'me'}[k]||k;$$('.nav a').forEach(x=>x.getAttribute('href')=='#'+(['lab','board','me'].includes(t)?t:'home')?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));scrollTo(0,0)}
$('#v').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const z=b.dataset.z,a=b.dataset.a;
 if(b.dataset.t)return tClick(b);
 if(b.dataset.o!=null&&Q&&!Q.end){const q=Q.q[Q.i];if(q.f)return;q.s=+b.dataset.o;SND.tap();if(Q.mode=='sprint')return check();$$('.op button').forEach((x,i)=>{x.classList.toggle('on',i==q.s);x.setAttribute('aria-pressed',i==q.s)});$('[data-z=ok]').disabled=false}
 if(z=='ok')check();if(z=='hint'){Q.q[Q.i].h=1;drawQ();SND.tap()}
 if(z=='next'){if(Q.i+1<Q.q.length){Q.i++;drawQ();scrollTo(0,0)}else endQ()}
 if(z=='snd'||a=='snd'){ST.snd=ST.snd?0:1;save();z?(b.innerHTML=`<svg viewBox="0 0 24 24">${icon['s'+ST.snd]}</svg>`):route()}
 if(z=='exit'){clearInterval(tick);location.hash=Q.mode=='lesson'?'l-'+Q.l:'home'}
 if(a=='again')again();if(a=='name')askName();
 if(a=='send'){if(!Object.keys(ST.r).length)return toast('حل تحديًا واحدًا أولًا');const go=()=>{const n=Object.values(ST.r);copy(`نتيجتي في ${NM()}\nالاسم: ${ST.name}\nالصف: ${ST.cls||'—'}\nالدروس: ${n.length}، المتوسط: ${Math.round(n.reduce((x,y)=>x+y.b,0)/n.length)}%\n${myCode()}`)};ST.name?go():askName(go)}
 if(a=='tcode'){const m=$('#tk').value.match(/#T1\.([\w-]+)\.(\w{4})/);try{if(!m||sum(m[1])!=m[2])throw 0;const c=dec(m[1]);CFG.v=0;useCfg(c,1);route();toast('تم. وصلتك إعدادات معلمك')}catch(x){toast('الرمز غير مكتمل. انسخه كاملًا')}}
 if(a=='dlc'){const c=await cert(b.dataset.i);const bl=await new Promise(r=>c.toBlob(r,'image/png'));if(!DL)return toast('اضغط مطولًا على الصورة لحفظها');try{await DL.save({filename:'شهادة إنجاز.png',data:bl})}catch(x){toast('لم تُحفظ. اضغط مطولًا على الصورة')}}});
$('#v').addEventListener('change',async e=>{if(e.target.id=='tf'&&e.target.files[0]){$('#tq').value=await e.target.files[0].text();toast('قُرئ الملف. راجعه ثم أضف الأسئلة')}});
addEventListener('hashchange',route);
/* عند تحديث الصفحة يعود الطالب إلى سؤاله */
const hot=window.claude?.hot;hot?.snapshot?.(()=>({Q:Q&&!Q.end?Q:null}));
const go=d=>{route();if(d?.Q&&/^#(q|daily|sprint|fix)/.test(location.hash)){Q=d.Q;drawQ()}boot()};
hot?.ready?hot.ready(go):go(hot?.data??{});
