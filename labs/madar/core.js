/* الأساس: قراءة الدروس، تنسيق الصيغ، حفظ التقدم، الأصوات، الرسوم */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const SUB='₀₁₂₃₄₅₆₇₈₉₊₋ₙ',SUBT='0123456789+−n',SUP='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ᵐⁿ',SUPT='0123456789+−mn';
const ss=t=>esc(t).replace(new RegExp(`[${SUB}]+`,'g'),m=>'<sub>'+[...m].map(c=>SUBT[SUB.indexOf(c)]).join('')+'</sub>')
 .replace(new RegExp(`[${SUP}]+`,'g'),m=>'<sup>'+[...m].map(c=>SUPT[SUP.indexOf(c)]).join('')+'</sup>');
/* كل صيغة أو رقم داخل النص العربي يُعزل ليُقرأ من اليسار إلى اليمين */
const F=s=>String(s??'').split(/([^\u0600-\u06FF«»…]+)/).map((t,i)=>{
 if(i%2==0)return esc(t);
 if(!/[A-Za-z0-9Δλνδ°□⁺⁻]/.test(t))return esc(t);
 let a='',b='',ch=1;const bal=x=>(x.match(/\(/g)||[]).length-(x.match(/\)/g)||[]).length;
 while(ch&&t){ch=0;
  if(/^[\s.,:!\-]/.test(t)||(t[0]=='('&&bal(t)>0)||(t[0]==')')){a+=t[0];t=t.slice(1);ch=1;continue}
  const z=t.at(-1);if(/[\s.,:!\-]/.test(z)||(z==')'&&bal(t)<0)||z=='('){b=z+b;t=t.slice(0,-1);ch=1}}
 return esc(a)+(t?`<bdi dir="ltr">${ss(t)}</bdi>`:'')+esc(b)}).join('');

const COL={k1:'#0b7a84',k21:'#7a3fb0',k22:'#c2560c',k3:'#b3243f'};
const CO=[];
for(const src of window.SRC){let c,u,l;for(const line of src.trim().split('\n')){const t=line[0],b=line.slice(2),p=b.split('|');
 if(t=='#'){c={id:p[0],t:p[1],g:p[2],ls:[],us:[],c:COL[p[0]]};CO.push(c)}
 if(t=='&'){u={n:p[0],t:p[1],ls:[]};c.us.push(u)}
 if(t=='@'){l={n:p[0],t:p[1],id:c.id+'-'+c.ls.length,c,u,i:c.ls.length,q:[]};c.ls.push(l);u.ls.push(l)}
 if(t=='*')l.p=b.split(';');
 if(t=='=')l.m=b.split(';').map(x=>x.split('~'));
 if(t=='?')l.q.push({q:p[0],o:p.slice(1,5),h:p[5],e:p[6]});
 if(t=='!')l.q.push({q:p[0],o:p[1]=='1'?['صحيحة','خاطئة']:['خاطئة','صحيحة'],h:p[2],e:p[3],tf:1})}}
const ALL=CO.flatMap(c=>c.ls),L=Object.fromEntries(ALL.map(l=>[l.id,l]));
ALL.forEach(l=>l.q.forEach((q,i)=>{q.k=l.id+'.'+i;q.l=l}));

/* تقدم الطالب محفوظ في متصفحه */
const KEY='madar1';let ST={id:Math.random().toString(36).slice(2,10),name:'',cls:'',pts:0,r:{},w:{},mol:[],snd:1,cfg:null,day:''};
try{ST=Object.assign(ST,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
/* إعدادات المعلم: الاسم واللون والأسئلة ولوحة الأوائل */
let CFG={name:'',teacher:'',color:'',q:[],board:[],v:0};
const useCfg=(c,keep)=>{if(!c||typeof c!='object'||(c.v||0)<(CFG.v||0))return;
 CFG={name:String(c.name||'').slice(0,40),teacher:String(c.teacher||'').slice(0,40),color:/^(plum|green|blue)$/.test(c.color)?c.color:'',board:(Array.isArray(c.board)?c.board:[]).slice(0,10).map(b=>({n:String(b.n||'').slice(0,40),p:+b.p||0,c:+b.c||0})),v:+c.v||0,
  q:(Array.isArray(c.q)?c.q:[]).filter(q=>L[q.l]&&q.q&&Array.isArray(q.o)&&q.o.length>=2).map(q=>({l:q.l,q:String(q.q),o:q.o.slice(0,4).map(String),h:String(q.h||''),e:String(q.e||'')}))};
 if(CFG.color)document.documentElement.dataset.c=CFG.color;else delete document.documentElement.dataset.c;
 if(keep){ST.cfg=CFG;save()}};
useCfg(ST.cfg);
const qsOf=l=>l.q.concat(CFG.q.filter(x=>x.l==l.id).map((x,i)=>({...x,l,k:l.id+'.t'+i,own:1})));
const enc=o=>{const b=new TextEncoder().encode(JSON.stringify(o));let s='';b.forEach(x=>s+=String.fromCharCode(x));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const dec=s=>JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));
const sum=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h.toString(36).slice(-4).padStart(4,'0')};

const shuf=a=>{a=[...a];for(let i=a.length;i-->1;){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const toast=t=>{const s=document.createElement('span');s.textContent=t;$('#toast').replaceChildren(s);clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').replaceChildren(),2600)};
const copy=async t=>{try{await navigator.clipboard.writeText(t);toast('نُسخ. الصقه الآن في واتساب');return true}catch(e){
 const d=$('#dlg');d.innerHTML='<h2>انسخ النص</h2><textarea id="cpy" readonly></textarea><p style="margin-top:12px"><button class="b" id="cx">إغلاق</button></p>';$('#cpy').value=t;d.showModal();$('#cpy').select();$('#cx').onclick=()=>d.close()}};
const grade=p=>p>=95?'ممتاز مرتفع':p>=90?'ممتاز':p>=85?'جيد جدًا مرتفع':p>=80?'جيد جدًا':p>=75?'جيد مرتفع':p>=70?'جيد':p>=60?'مقبول':'يحتاج مراجعة';
const best=id=>ST.r[id]?.b??null;
const prog=c=>{const n=c.ls.filter(l=>best(l.id)>=60).length;return{n,p:Math.round(n/c.ls.length*100)}};

/* الأصوات */
let AC;const tone=(f,t=0,d=.12,ty='sine',g=.13)=>{if(!ST.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();AC.resume();const o=AC.createOscillator(),v=AC.createGain(),n=AC.currentTime+t;o.type=ty;o.frequency.setValueAtTime(f,n);v.gain.setValueAtTime(g,n);v.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(v).connect(AC.destination);o.start(n);o.stop(n+d)}catch(e){}};
const SND={tap:()=>tone(520,0,.05,'triangle',.07),ok:()=>[523,659,784].forEach((f,i)=>tone(f,i*.07,.22)),no:()=>{tone(210,0,.2,'triangle');tone(160,.1,.25,'triangle')},win:()=>[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,i*.1,.3)),pop:()=>tone(880,0,.09)};
/* احتفال: ذرات وجزيئات تتساقط */
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function boom(x=innerWidth/2,y=innerHeight*.35,n=60){if(calm())return;let c=$('#fx');if(!c){c=document.createElement('canvas');c.id='fx';document.body.append(c)}
 const d=Math.min(2,devicePixelRatio||1);c.width=innerWidth*d;c.height=innerHeight*d;const g=c.getContext('2d');g.scale(d,d);
 const C=['#ffc629','#ff5d3d','#19b5a5','#8c55d8','#3f8efc'];
 const P=Array.from({length:n},()=>{const a=Math.random()*6.28,s=3+Math.random()*9;return{x,y,u:Math.cos(a)*s,v:Math.sin(a)*s-5,r:3+Math.random()*6,c:C[Math.random()*5|0],m:Math.random()<.4,a}});
 let k=0;const f=()=>{g.clearRect(0,0,innerWidth,innerHeight);for(const p of P){p.x+=p.u;p.y+=p.v;p.v+=.3;p.u*=.985;p.a+=.08;g.fillStyle=p.c;g.globalAlpha=Math.max(0,1-k/85);
  if(p.m){g.beginPath();g.arc(p.x+Math.cos(p.a)*p.r*1.3,p.y+Math.sin(p.a)*p.r*1.3,p.r*.65,0,7);g.arc(p.x-Math.cos(p.a)*p.r*1.3,p.y-Math.sin(p.a)*p.r*1.3,p.r*.65,0,7);g.fill()}g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill()}
  if(++k<86)requestAnimationFrame(f);else c.remove()};f()}

/* الرسوم */
let uid=0;
const tube=(p,c)=>{const h=p==null?0:Math.max(8,46*p/100),i=++uid;return `<svg viewBox="0 0 30 62" aria-hidden="true"><defs><clipPath id="t${i}"><path d="M7 5v41a8 8 0 0 0 16 0V5z"/></clipPath></defs><g clip-path="url(#t${i})"><rect x="6" y="${54.5-h}" width="18" height="${h}" fill="${c}"/><ellipse cx="15" cy="${54.5-h}" rx="9" ry="2" fill="#fff" opacity="${h?.45:0}"/></g><path d="M7 5v41a8 8 0 0 0 16 0V5" fill="none" stroke="var(--mut)" stroke-width="2"/><path d="M4 5h22" stroke="var(--mut)" stroke-width="3" stroke-linecap="round"/><path d="M11 12v28" stroke="#fff" stroke-width="2" opacity=".5" stroke-linecap="round"/></svg>`};
const flask=(p,c,extra='')=>{const y=100-62*p/100,i=++uid;return `<svg viewBox="0 0 84 104" aria-hidden="true"><defs><clipPath id="f${i}"><path d="M34 8v28L9 86a9 9 0 0 0 8 13h50a9 9 0 0 0 8-13L50 36V8z"/></clipPath></defs><g clip-path="url(#f${i})"><rect width="84" height="104" fill="var(--s)"/><rect y="${y}" width="84" height="104" fill="${c}"/><path class="wv" d="M0 ${y}q11-6 23 0t23 0 23 0 23 0 23 0 23 0v9H0z" fill="${c}"/><g class="bub" fill="#fff" opacity=".7"><circle cx="30" cy="98" r="3"/><circle cx="46" cy="100" r="2" style="animation-delay:-1.2s"/><circle cx="57" cy="98" r="3" style="animation-delay:-2.4s"/></g></g><path d="M34 8v28L9 86a9 9 0 0 0 8 13h50a9 9 0 0 0 8-13L50 36V8" fill="none" stroke="var(--ink)" stroke-width="3.500" stroke-linejoin="round"/><path d="M29 8h26" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M25 74l12-24" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>${extra}</svg>`};
const ART={
 k1:`<g fill="none" stroke="#fff" stroke-width="4" opacity=".85"><ellipse cx="85" cy="85" rx="72" ry="27"/><ellipse cx="85" cy="85" rx="72" ry="27" transform="rotate(60 85 85)"/><ellipse cx="85" cy="85" rx="72" ry="27" transform="rotate(120 85 85)"/></g><circle cx="77" cy="82" r="13" fill="#ff5d3d"/><circle cx="94" cy="80" r="13" fill="#ffc629"/><circle cx="85" cy="95" r="13" fill="#ff5d3d"/><circle cx="13" cy="85" r="8" fill="#ffc629"/><circle cx="121" cy="147" r="8" fill="#ffc629"/><circle cx="121" cy="23" r="8" fill="#ffc629"/>`,
 k21:`<path d="M85 78 40 122M85 78l45 44" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="85" cy="70" r="40" fill="#ff5d3d"/><path d="M57 98a40 40 0 0 0 66-17c-10 22-38 32-66 17z" fill="#0003"/><ellipse cx="72" cy="52" rx="11" ry="7" fill="#fff" opacity=".55" transform="rotate(-35 72 52)"/><circle cx="37" cy="126" r="24" fill="#f7fbff"/><circle cx="133" cy="126" r="24" fill="#f7fbff"/><path d="M21 143a24 24 0 0 0 40-15c-7 14-23 21-40 15zM117 143a24 24 0 0 0 40-15c-7 14-23 21-40 15z" fill="#0002"/><path d="M66 24q-8-14-20-8M104 24q8-14 20-8" stroke="#ffc629" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="1 9"/>`,
 k22:`<path d="M85 22l55 32v63l-55 32-55-32V54z" fill="none" stroke="#fff" stroke-width="10" stroke-linejoin="round"/><circle cx="85" cy="85" r="32" fill="none" stroke="#ffc629" stroke-width="8"/>${[[85,22],[140,54],[140,117],[85,149],[30,117],[30,54]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="#2b2f33"/><circle cx="${p[0]-4}" cy="${p[1]-5}" r="4" fill="#fff" opacity=".6"/>`).join('')}`,
 k3:`<path d="M20 82h52v58a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10zM98 82h52v58a10 10 0 0 1-10 10h-32a10 10 0 0 1-10-10z" fill="#fff" opacity=".28"/><path d="M20 104h52v36a10 10 0 0 1-10 10H30a10 10 0 0 1-10-10z" fill="#dbe9ef"/><path d="M98 104h52v36a10 10 0 0 1-10 10h-32a10 10 0 0 1-10-10z" fill="#38b6ff"/><path d="M37 50h16v82H37z" fill="#9aa7ad"/><path d="M117 50h16v82h-16z" fill="#ff9a4d"/><path d="M45 50V24h80v26" fill="none" stroke="#fff" stroke-width="5"/><circle cx="85" cy="24" r="19" fill="#ffc629"/><path d="M88 11 76 27h9l-3 11 13-16h-9z" fill="#2b2100"/><path d="M60 118V74h50v44" fill="none" stroke="#fff" stroke-width="9" opacity=".8"/>`};
const art=(k,cl='')=>`<svg class="${cl}" viewBox="0 0 170 170" aria-hidden="true">${ART[k]}</svg>`;
/* مشهد المختبر في الرئيسية: مستوى السائل هو تقدم الطالب */
const scene=p=>{const y=252-120*Math.max(.12,p/100);return `<svg class="sc" viewBox="0 0 620 330" role="img" aria-label="مختبر فيه دورق كبير يرتفع سائله مع تقدمك">
<defs><clipPath id="big"><path d="M283 60v74a90 90 0 1 0 74 0V60z"/></clipPath><clipPath id="cyl"><path d="M470 92h54v190h-54z"/></clipPath><linearGradient id="liq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc629"/><stop offset="1" stop-color="#ff5d3d"/></linearGradient></defs>
<circle cx="320" cy="190" r="150" fill="var(--p2)"/>
<g opacity=".55" stroke="#fff" fill="none" stroke-width="2.500"><ellipse cx="320" cy="190" rx="286" ry="66" transform="rotate(-14 320 190)"/><ellipse cx="320" cy="190" rx="270" ry="62" transform="rotate(16 320 190)"/></g>
<rect x="-2000" y="284" width="4620" height="60" fill="#0003"/>
<ellipse cx="320" cy="292" rx="112" ry="13" fill="#0004"/><ellipse cx="130" cy="292" rx="92" ry="10" fill="#0003"/><ellipse cx="497" cy="292" rx="52" ry="9" fill="#0003"/>
<g clip-path="url(#big)"><rect x="200" y="50" width="240" height="250" fill="#fff" opacity=".16"/><rect x="200" y="${y}" width="240" height="200" fill="url(#liq)"/><path class="wv" d="M170 ${y}q23-13 46 0t46 0 46 0 46 0 46 0 46 0 46 0v14H170z" fill="#ffc629"/><g class="bub" fill="#fff" opacity=".75"><circle cx="280" cy="276" r="6"/><circle cx="322" cy="280" r="4" style="animation-delay:-1s"/><circle cx="352" cy="274" r="7" style="animation-delay:-2s"/><circle cx="302" cy="282" r="3.500" style="animation-delay:-2.7s"/></g></g>
<path d="M283 60v74a90 90 0 1 0 74 0V60" fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round"/><path d="M272 58h96" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M253 178q-14 28 2 58" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".65"/>
<g><path d="M48 176h164" stroke="#e9b27a" stroke-width="16" stroke-linecap="round"/><path d="M58 176v110M202 176v110" stroke="#c98a4e" stroke-width="12" stroke-linecap="round"/>${[['#19c3b0',78,60],['#a35be8',116,86],['#ff7fae',154,44]].map(([c,x,h])=>`<path d="M${x-13} 132v118a13 13 0 0 0 26 0V132z" fill="#fff" opacity=".2"/><path d="M${x-13} ${262-h}v${h-12}a13 13 0 0 0 26 0v-${h-12}z" fill="${c}"/><path d="M${x-13} 132v118a13 13 0 0 0 26 0V132" fill="none" stroke="#fff" stroke-width="4"/><path d="M${x-18} 131h36" stroke="#fff" stroke-width="6" stroke-linecap="round"/><path d="M${x-6} 146v70" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>`).join('')}<path d="M44 284h172" stroke="#e9b27a" stroke-width="14" stroke-linecap="round"/></g>
<g><g clip-path="url(#cyl)"><rect x="466" y="90" width="62" height="200" fill="#fff" opacity=".17"/><rect x="466" y="178" width="62" height="110" fill="#5fd3ff"/><ellipse cx="497" cy="178" rx="27" ry="6" fill="#c9f1ff"/></g><path d="M470 90v192h54V90" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M462 90h70M456 285h82" stroke="#fff" stroke-width="8" stroke-linecap="round"/>${[120,144,168,192,216,240].map((v,i)=>`<path d="M${i%2?506:498} ${v}h${i%2?18:26}" stroke="#fff" stroke-width="3"/>`).join('')}</g>
<g><circle cx="52" cy="66" r="20" fill="#ff5d3d"/><circle cx="82" cy="86" r="13" fill="#fff"/><circle cx="26" cy="90" r="13" fill="#fff"/><ellipse cx="45" cy="58" rx="6" ry="4" fill="#fff" opacity=".6"/></g>
<g><circle cx="584" cy="62" r="15" fill="#ffc629"/><circle cx="558" cy="62" r="15" fill="#ffc629"/><ellipse cx="552" cy="56" rx="5" ry="3" fill="#fff" opacity=".7"/></g>
<g fill="#ffc629"><circle cx="44" cy="254" r="0"/><circle cx="596" cy="118" r="8"/><circle cx="60" cy="112" r="8"/></g></svg>`};
