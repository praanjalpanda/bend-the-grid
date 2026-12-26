// ---------- practice questions, exam mode, replay, look-ups on the web, other languages, and more ways to save ----------
const anyOf_=l=>l[Math.floor(Math.random()*l.length)],roll=(a,b,no=[])=>{let v;do v=a+Math.floor(Math.random()*(b-a+1));while(no.includes(v));return v},plus_=v=>`${v<0?'-':'+'} ${Math.abs(v)}`,line1=(a,b,v='x')=>`${a===1?'':a===-1?'-':a}${v}${b?' '+plus_(b):''}`;
const TOPICS={ // each gives { ask, maths, answer (a number, a list, or a formula), how, graph }
  'Solve for x':()=>{const a=roll(2,9),x=roll(-9,9),b=roll(-12,12,[0]);return{ask:'Solve for x.',maths:`${line1(a,b)} = ${a*x+b}`,answer:x,how:`Take ${b} from both sides, then divide by ${a}.`,graph:[`y=${line1(a,b)}`,`y=${a*x+b}`]}},
  Quadratics:()=>{const p=roll(-7,7),q=roll(-7,7,[p]),b=-p-q,c=p*q;return{ask:'Find both values of x. Put a comma between them.',maths:`x^2 ${b?plus_(b).replace(/ 1$/,' ')+'x ':''}${c?plus_(c)+' ':''}= 0`,answer:[p,q],how:`Look for two numbers that multiply to ${c} and add to ${b}: it factors as (x ${plus_(-p)})(x ${plus_(-q)}).`,graph:[`y=x^2+(${b})x+(${c})`]}},
  Fractions:()=>{const b=roll(2,9),d=roll(2,9),a=roll(1,b-1),c=roll(1,d-1),op=anyOf_(['+','-']);return{ask:'Work this out. A fraction or a decimal is fine.',maths:`${a}/${b} ${op} ${c}/${d}`,answer:op==='+'?a/b+c/d:a/b-c/d,how:`Write both over ${b*d}: ${a*d}/${b*d} ${op} ${c*b}/${b*d}.`}},
  Percentages:()=>{const p=5*roll(1,19),n=20*roll(1,30);return{ask:'Work this out.',maths:`${p}% of ${n}`,answer:p*n/100,how:`${p}/100 times ${n}.`}},
  Powers:()=>{const a=roll(2,9),b=roll(2,6),c=roll(1,b-1),k=anyOf_([0,1]);return k?{ask:'Write it as one power of x, like x^5.',maths:`(x^${a})^${b}`,answer:`x^${a*b}`,how:'A power of a power: multiply them.'}:{ask:'Write it as one power of x, like x^5.',maths:`(x^${a+b})/(x^${c})`,answer:`x^${a+b-c}`,how:'Dividing: take the powers away.'}},
  Logarithms:()=>{const b=anyOf_([2,3,5,10]),e=roll(1,b===2?8:4);return{ask:`What is the log of this, with base ${b}?`,maths:`${b**e}`,answer:e,how:`${b} to what power is ${b**e}?`}},
  Slopes:()=>{const a=roll(-5,5,[0]),n=roll(2,5),b=roll(-9,9);return{ask:'What is the derivative?',maths:`${line1(a,0,`x^${n}`)} ${b?plus_(b).replace(/ 1$/,' ')+'x':''}`,answer:`${a*n}x^${n-1}+(${b})`,how:'Bring the power down, and take one off it.',graph:[`y=${a}x^${n}+(${b})x`]}},
  'More slopes':()=>{const k=roll(2,6);return anyOf_([()=>({ask:'What is the derivative?',maths:`sin(${k}x)`,answer:`${k}cos(${k}x)`,how:'The slope of sin is cos, times the slope of the inside.'}),()=>({ask:'What is the derivative?',maths:`e^(${k}x)`,answer:`${k}e^(${k}x)`,how:'It keeps its shape, times the slope of the inside.'}),()=>({ask:'What is the derivative?',maths:`x ln(x)`,answer:'ln(x)+1',how:'Product rule: slope of the first times the second, plus the first times the slope of the second.'}),()=>({ask:'What is the derivative?',maths:`x^${k} sin(x)`,answer:`${k}x^${k-1} sin(x)+x^${k} cos(x)`,how:'Product rule.'})])()},
  Integrals:()=>{const n=roll(1,4),b=roll(1,4),k=n+1;return{ask:'Work out this integral.',maths:`int(${k}x^${n},x,0,${b})`,answer:b**k,how:`Add one to the power and divide by it: x^${k}, from 0 to ${b}.`,graph:[`between(${k}x^${n}, 0, 0, ${b})`]}},
  Triangles:()=>{const[a,b,c]=anyOf_([[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29]]),k=roll(1,3);return{ask:`A right triangle has short sides ${a*k} and ${b*k}. How long is the long side?`,maths:'',answer:c*k,how:`Square them, add, and take the root: √(${(a*k)**2} + ${(b*k)**2}).`}},
  Lines:()=>{const m=roll(-4,4,[0]),b=roll(-6,6),p=roll(-4,3),q=roll(p+1,5);return{ask:`A line goes through (${p}, ${m*p+b}) and (${q}, ${m*q+b}). What is y? Give a formula in x.`,maths:'',answer:`${m}x+(${b})`,how:`Slope: change in y over change in x, ${m*q-m*p}/${q-p}. Then fit it through one of the points.`,graph:[`(${p}, ${m*p+b})`,`(${q}, ${m*q+b})`]}},
  Circles:()=>{const a=roll(-5,5,[0]),b=roll(-5,5,[0]),r=roll(1,8);return{ask:'What is the radius of this circle?',maths:`(x ${plus_(-a)})^2 + (y ${plus_(-b)})^2 = ${r*r}`,answer:r,how:'The number on the right is the radius squared.',graph:[`(x-(${a}))^2+(y-(${b}))^2=${r*r}`]}},
  Angles:()=>{const[t,v]=anyOf_([['sin(30°)',.5],['cos(60°)',.5],['tan(45°)',1],['sin(45°)',Math.SQRT1_2],['cos(30°)',Math.sqrt(3)/2],['sin(90°)',1],['cos(180°)',-1],['tan(60°)',Math.sqrt(3)]]);return{ask:`What is ${t}? You can type sqrt(2)/2.`,maths:'',answer:v,how:'Use the triangles with angles 30, 60, 90 and 45, 45, 90.'}},
  Averages:()=>{const l=Array.from({length:5},()=>roll(1,20));return{ask:`What is the average of ${l.join(', ')}?`,maths:'',answer:l.reduce((a,b)=>a+b,0)/5,how:`Add them up (${l.reduce((a,b)=>a+b,0)}) and divide by 5.`}},
  Primes:()=>{const n=anyOf_([12,18,20,28,30,42,45,60,66,70,84,90]),f=FN.nextprime?LISTF.primefactors:null;return{ask:`Which primes multiply to make ${n}? List them all, with repeats.`,maths:'',answer:(m=>{const o=[];for(let p=2;m>1;p++)while(m%p===0){o.push(p);m/=p}return o})(n),how:'Keep dividing by 2, then 3, 5 and 7.'}}};
let quiz=null;const score={right:0,asked:0};
function gradeOf(t,want){t=t.trim().replace(/^(x|y)\s*=\s*/i,'');if(!t)return null;const env={};if(typeof want==='number'){const v=evalText(t.replace(/%$/,''),env);return Number.isFinite(v)?Math.abs(v-want)<=5e-4*Math.max(1,Math.abs(want)):null}
  if(Array.isArray(want)){const l=t.replace(/\bor\b|\band\b|x\s*=/g,',').split(/[,;]/).filter(s=>s.trim()).map(s=>evalText(s,env));if(!l.every(Number.isFinite))return null;const a=[...l].sort((x,y)=>x-y),b=[...want].sort((x,y)=>x-y);return a.length===b.length&&a.every((v,i)=>Math.abs(v-b[i])<1e-6)}
  const f=go_(()=>comp(tree(tokens(t))));if(!f)return null;const g=comp(tree(tokens(want)));return[.37,1.3,2.1,3.7].every(x=>Math.abs(f(x)-g(x))<=1e-6*(1+Math.abs(g(x))))}
function newQuestion(){const names=Object.keys(TOPICS),n=$('topic').value||'';quiz=TOPICS[names.includes(n)?n:anyOf_(names)]();$('quizq').textContent=quiz.ask;$('quizm').innerHTML=quiz.maths?pretty(quiz.maths):'';$('quiza').value='';$('quizsaid').textContent='';$('quizgraph').hidden=!quiz.graph||dim===3;quiz.tries=0}
const answerShown=()=>pretty(Array.isArray(quiz.answer)?quiz.answer.join(', '):typeof quiz.answer==='number'?numeric(quiz.answer):go_(()=>tidy(tree(tokens(quiz.answer))))||quiz.answer);
$('practise').addEventListener('toggle',e=>{if(e.newState!=='open')return;if(!$('topic').options.length)$('topic').innerHTML=['Mixed',...Object.keys(TOPICS)].map(n=>`<option>${n}</option>`).join('');if(!quiz)newQuestion()});$('topic').onchange=newQuestion;
$('quizf').onsubmit=e=>{e.preventDefault();if(!quiz||quiz.done)return newQuestion_();const ok=gradeOf($('quiza').value,quiz.answer);if(ok===null)return void($('quizsaid').textContent='I can’t read that. Try something like 3, 1/2 or 2x+1.');if(ok){if(!quiz.tries)score.right++;if(!quiz.tries)score.asked++;quiz.done=true;$('quizsaid').innerHTML=`Right. ${score.right} of ${score.asked} at the first try. Press Enter for another.`}else{if(!quiz.tries)score.asked++;quiz.tries++;$('quizsaid').textContent=`Not yet. ${quiz.how}`}};
const newQuestion_=()=>{newQuestion();$('quiza').focus()};$('quiznext').onclick=newQuestion_;$('quizshow').onclick=()=>{if(!quiz)return;if(!quiz.tries&&!quiz.done)score.asked++;quiz.tries++;quiz.done=true;$('quizsaid').innerHTML=`<span class="m">${answerShown()}</span><br>${esc(quiz.how)}`};$('quizgraph').onclick=()=>{if(quiz?.graph){for(const t of quiz.graph)insert(null,toTex(t),{quiet:true});$('practise').hidePopover()}};

// exam mode: the graphs stay, the worked answers go
let examFrom=0,examTick=0;const examOff=o=>opt.exam&&(o.kind==='cas'||o.answer)?{kind:'error',error:'Answers like this are off in exam mode.',need:[]}:o;
function applyExam(){const on=opt.exam;document.documentElement.toggleAttribute('data-exam',on);$('exambar').hidden=!on;clearInterval(examTick);if(!on){examFrom=0;return}examFrom||=Date.now();const show=()=>{const s=Math.floor((Date.now()-examFrom)/1000);$('examtime').textContent=`Exam mode, ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};show();examTick=setInterval(show,1000)}
$('examend').onclick=()=>{opt.exam=false;build()};

// watch the graph being built, one row at a time
let replaying=0;function replay(){if(replaying)return;const l=rows[dim],hid=l.map(r=>r.hide),n=l.length;if(n<2)return say('Add a few things first, then replay them.');$('views').hidePopover();l.forEach(r=>r.hide=true);let i=0;const end=()=>{clearInterval(replaying);replaying=0;l.forEach((r,k)=>r.hide=hid[k]);drawRows();changed()},next=()=>{if(rows[dim]!==l||i>=n)return end();l[i].hide=hid[i];i++;fast=false;changed()};next();replaying=setInterval(next,800)}
$('replay').onclick=replay;

// move along the active curve with the keyboard, and hear where it is
let walkAt=-1;function walk_curve(d){const L=traced.get(active)?.flat().filter(p=>p[0]>=0&&p[1]>=0&&p[0]<=W&&p[1]<=H);if(dim===3||!L?.length)return;walkAt=walkAt<0?Math.floor(L.length/2):Math.max(0,Math.min(L.length-1,walkAt+d*Math.max(1,Math.round(L.length/60))));const p=L[walkAt],q=back(p),G=now(),I=place(G,A.env).inv,a=I&&!plain()?I.at(...q):q,t=$('tip');t.textContent=`(${a.map(v=>nm(+v.toPrecision(4))).join(', ')})`;t.style.left=p[0]+'px';t.style.top=p[1]+'px';t.hidden=false;$('spoken').textContent=`x ${nm(+a[0].toPrecision(3))}, y ${nm(+a[1].toPrecision(3))}`}
cv.addEventListener('keydown',e=>{if(e.key==='.'||e.key===','){e.preventDefault();walk_curve(e.key==='.'?1:-1)}else if(e.key==='Escape')walkAt=-1});

// ---------- saving as SVG and STL ----------
const saveFile=(name,data,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),9000);told(`${name} sent to your downloads.`)};
class Pencil{ // the few canvas calls this page uses, written down as SVG
  constructor(w,h){this.w=w;this.h=h;this.o=[];this.d='';this.globalAlpha=1;this.lineWidth=1;this.fillStyle=this.strokeStyle='#000';this.font='13px sans-serif';this.textAlign='left';this.dash=[];this.pics=new Map();this.defs=[];this.lineCap=this.lineJoin='round'}
  setTransform(){}clearRect(){}save(){}restore(){this.cut=this.move=null}clip(){this.cut=this.d}transform(...m){this.move=m.map(v=>+v.toFixed(5)).join(' ')}measureText(t){return{width:7*t.length}}n(v){return+v.toFixed(2)}beginPath(){this.d=''}moveTo(x,y){this.d+=`M${this.n(x)} ${this.n(y)}`}lineTo(x,y){this.d+=(this.d?'L':'M')+this.n(x)+' '+this.n(y)}closePath(){this.d+='Z'}rect(x,y,w,h){this.d+=`M${this.n(x)} ${this.n(y)}h${this.n(w)}v${this.n(h)}h${this.n(-w)}Z`}
  arc(x,y,r){this.d+=`M${this.n(x+r)} ${this.n(y)}A${this.n(r)} ${this.n(r)} 0 1 0 ${this.n(x-r)} ${this.n(y)}A${this.n(r)} ${this.n(r)} 0 1 0 ${this.n(x+r)} ${this.n(y)}`}setLineDash(l){this.dash=l}a(){return this.globalAlpha<1?` opacity="${this.n(this.globalAlpha)}"`:''}
  fill(){if(this.d)this.o.push(`<path d="${this.d}" fill="${this.fillStyle}"${this.a()}/>`)}stroke(){if(this.d)this.o.push(`<path d="${this.d}" fill="none" stroke="${this.strokeStyle}" stroke-width="${this.n(this.lineWidth)}"${this.dash.length?` stroke-dasharray="${this.dash.map(v=>this.n(v)).join(' ')}"`:''}${this.a()}/>`)}
  text(t,x,y,p){const m=/([\d.]+)px/.exec(this.font);this.o.push(`<text x="${this.n(x)}" y="${this.n(y)}" font-family="Hanken Grotesk, sans-serif" font-weight="600" font-size="${m?m[1]:13}" text-anchor="${{center:'middle',right:'end'}[this.textAlign]||'start'}" dominant-baseline="central" ${p}>${esc(t)}</text>`)}fillText(t,x,y){this.text(t,x,y,`fill="${this.fillStyle}"`)}strokeText(t,x,y){this.text(t,x,y,`fill="none" stroke="${this.strokeStyle}" stroke-width="${this.lineWidth}" stroke-linejoin="round"`)}
  drawImage(img,x=0,y=0,w=this.w,h=this.h){if(this.cut){let id=this.pics.get(img);if(!id){const c=document.createElement('canvas');c.width=img.naturalWidth;c.height=img.naturalHeight;c.getContext('2d').drawImage(img,0,0);id='p'+this.pics.size;this.pics.set(img,id);this.defs.push(`<image id="${id}" href="${c.toDataURL('image/jpeg',.85)}" width="${c.width}" height="${c.height}"/>`)}const k='c'+this.defs.length;this.defs.push(`<clipPath id="${k}"><path d="${this.cut}"/></clipPath>`);this.o.push(`<g clip-path="url(#${k})"${this.a()}><use href="#${id}" transform="matrix(${this.move})"/></g>`);return}let u;try{const c=document.createElement('canvas');c.width=img.naturalWidth||img.width;c.height=img.naturalHeight||img.height;c.getContext('2d').drawImage(img,0,0);u=c.toDataURL()}catch{return}this.o.push(`<image href="${u}" x="${this.n(x)}" y="${this.n(y)}" width="${this.n(w)}" height="${this.n(h)}" preserveAspectRatio="none"${this.a()}/>`)}
  toString(){return`<svg xmlns="http://www.w3.org/2000/svg" width="${this.w}" height="${this.h}" viewBox="0 0 ${this.w} ${this.h}"><defs>${this.defs.join('')}</defs><rect width="100%" height="100%" fill="${css('--bg')}"/>${this.o.join('')}</svg>`}}
function svgOf(){const real=ctx,hand=opt.hand,p=new Pencil(Math.round(W),Math.round(H));fast=false;opt.hand=false;ctx=p;try{draw2()}finally{ctx=real;opt.hand=hand;later()}return p.toString()}
$('svg').onclick=()=>{if(dim===3)return told('SVG works for flat graphs. Use Save picture or STL in 3D.');saveFile('bent-grid.svg',svgOf(),'image/svg+xml')};
function stlOf(){const{vert,tri}=geo.solid||{};if(!tri?.length)return null;const n=tri.length/3,b=new DataView(new ArrayBuffer(84+50*n));b.setUint32(80,n,true);let o=84;for(let i=0;i<tri.length;i+=3){const[p,q,r]=[0,1,2].map(k=>[0,1,2].map(j=>vert[tri[i+k]*6+j])),m=cross(vadd(q,p,-1),vadd(r,p,-1)),l=vlen(m)||1;for(const v of[m.map(c=>c/l),p,q,r])for(const c of v){b.setFloat32(o,c,true);o+=4}o+=2}return b.buffer}
$('stl').onclick=()=>{const b=dim===3&&stlOf();if(!b)return told('Switch to 3D and draw a surface first.');saveFile('bent-grid.stl',b,'model/stl')};

// ---------- questions for free public services. Nothing is sent until you ask one ----------
const MONEY=new Set('usd eur gbp inr jpy cny aud cad chf sek nok dkk nzd zar brl mxn sgd hkd krw try idr myr php thb pln czk huf ron ils isk bgn'.split(' ')),SKY={0:'clear sky',1:'mostly clear',2:'some cloud',3:'cloudy',45:'fog',48:'freezing fog',51:'light drizzle',53:'drizzle',55:'heavy drizzle',61:'light rain',63:'rain',65:'heavy rain',66:'freezing rain',67:'freezing rain',71:'light snow',73:'snow',75:'heavy snow',80:'showers',81:'showers',82:'heavy showers',85:'snow showers',86:'snow showers',95:'thunderstorm',96:'thunderstorm with hail',99:'thunderstorm with hail'};
const ask_=async u=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(u,{signal:c.signal,referrerPolicy:'no-referrer',credentials:'omit'});if(!r.ok)throw Error(r.status);return await r.json()}finally{clearTimeout(t)}};
function liveAsk(t){const s=t.trim().toLowerCase().replace(/[?.!]+$/,'').replace(/^(what is|what's|whats|tell me|show me)( the)? (?=weather|temperature|\d)/,'');let m;
  if(m=/^(?:weather|temperature)(?: like)?(?: today| now)?(?: in| at| for)? (.+)$/.exec(s))return async()=>{const g=(await ask_(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(m[1])}`)).results?.[0];if(!g)return`I don’t know a place called ${m[1]}.`;const w=(await ask_(`https://api.open-meteo.com/v1/forecast?latitude=${g.latitude}&longitude=${g.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`)).current;return`${g.name}, ${g.country||''}: ${w.temperature_2m} °C, ${SKY[w.weather_code]||'unknown sky'}, humidity ${w.relative_humidity_2m}%, wind ${w.wind_speed_10m} km/h. From Open-Meteo.`};
  if((m=/^(-?\d*\.?\d+)? ?([a-z]{3}) (?:to|in|into) ([a-z]{3})$/.exec(s))&&MONEY.has(m[2])&&MONEY.has(m[3])&&m[2]!==m[3])return async()=>{const r=await ask_(`https://api.frankfurter.dev/v1/latest?base=${m[2].toUpperCase()}&symbols=${m[3].toUpperCase()}`),k=r.rates[m[3].toUpperCase()],n=m[1]?+m[1]:1;return`${n} ${m[2].toUpperCase()} = ${+(n*k).toPrecision(7)} ${m[3].toUpperCase()}. European Central Bank rates for ${r.date}, from Frankfurter.`};
  if(m=/^(?:who|what|where)(?: is|'s| are| was| were) (?:an? |the )?(.+)$|^(?:look up|lookup|define|wiki|wikipedia) (.+)$/.exec(s))return Object.assign(async()=>{const q=m[1]||m[2],r=await ask_(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(q.replace(/ /g,'_'))}?redirect=true`).catch(()=>null);if(!r?.extract||r.type==='disambiguation')return`I found no page called “${q}” on Wikipedia.`;const x=r.extract.length>420?r.extract.slice(0,420).replace(/\s\S*$/,'')+'…':r.extract;return`${r.title}: ${x} From Wikipedia, CC BY-SA.`},{last:true});return null}
async function runLive(f){const out=$('wordsaid');out.textContent='Looking it up…';try{const t=await f();out.textContent='';$('words').value='';insert(null,t,{type:'note',quiet:true})}catch{out.textContent=navigator.onLine===false?'You’re offline, so I can’t look that up.':'That service didn’t answer. Try again in a moment.'}}

// ---------- other languages, for the buttons and headings ----------
const TONGUES={es:'Español',fr:'Français',de:'Deutsch',hi:'हिन्दी'},SAID=`Examples|Ejemplos|Exemples|Beispiele|उदाहरण
Help|Ayuda|Aide|Hilfe|मदद
Share|Compartir|Partager|Teilen|साझा करें
View|Vista|Affichage|Ansicht|दृश्य
Grid|Cuadrícula|Grille|Gitter|ग्रिड
Equations|Ecuaciones|Équations|Gleichungen|समीकरण
+ Add equation|+ Añadir ecuación|+ Ajouter une équation|+ Gleichung hinzufügen|+ समीकरण जोड़ें
Table|Tabla|Tableau|Tabelle|तालिका
Note|Nota|Note|Notiz|नोट
Folder|Carpeta|Dossier|Ordner|फ़ोल्डर
Text|Texto|Texte|Text|पाठ
Image|Imagen|Image|Bild|चित्र
Go|Ir|OK|Los|चलें
Keep equation|Mantener ecuación|Garder l’équation|Gleichung behalten|समीकरण रखें
Keep shape|Mantener forma|Garder la forme|Form behalten|आकृति रखें
Retain when I switch|Conservar al cambiar|Conserver au changement|Beim Wechsel festhalten|बदलने पर बनाए रखें
Reset|Restablecer|Réinitialiser|Zurücksetzen|रीसेट
Hide|Ocultar|Masquer|Ausblenden|छिपाएँ
Play|Reproducir|Lire|Abspielen|चलाएँ
Stop|Parar|Arrêter|Stopp|रोकें
Ready-made|Prediseñadas|Prêtes|Fertige|तैयार
Axes|Ejes|Axes|Achsen|अक्ष
Tools|Herramientas|Outils|Werkzeuge|औज़ार
Meaning|Significado|Sens|Bedeutung|अर्थ
Show|Mostrar|Afficher|Anzeigen|दिखाएँ
Properties|Propiedades|Propriétés|Eigenschaften|गुण
Find anything|Buscar|Rechercher|Suchen|कुछ भी खोजें
Use it|Usar|Utiliser|Benutzen|इस्तेमाल करें
Take it off|Quitar|Retirer|Entfernen|हटाएँ
Symmetry|Simetría|Symétrie|Symmetrie|सममिति
Fit a shape|Ajustar a una forma|Épouser une forme|Form ausfüllen|आकृति में बिठाएँ
Let it flow|Dejar fluir|Laisser couler|Fließen lassen|बहने दें
Bend light|Doblar la luz|Courber la lumière|Licht biegen|प्रकाश मोड़ें
Make a grid|Crear una cuadrícula|Créer une grille|Gitter machen|ग्रिड बनाएँ
Points|Puntos|Points|Punkte|बिंदु
+ Add a point|+ Añadir un punto|+ Ajouter un point|+ Punkt hinzufügen|+ बिंदु जोड़ें
Your rule|Tu regla|Votre règle|Eigene Regel|आपका नियम
How far to bend it|Cuánto doblarla|Degré de courbure|Wie stark biegen|कितना मोड़ें
Keep lines at 90°|Líneas a 90°|Lignes à 90°|Linien bei 90°|रेखाएँ 90° पर रखें
Show the plain grid behind|Mostrar la cuadrícula normal detrás|Montrer la grille simple derrière|Einfaches Gitter dahinter zeigen|पीछे सादा ग्रिड दिखाएँ
Show handles to drag the grid|Mostrar tiradores|Montrer les poignées|Griffe zeigen|खींचने के हैंडल दिखाएँ
Reset view|Restablecer vista|Réinitialiser la vue|Ansicht zurücksetzen|दृश्य रीसेट करें
Tool|Herramienta|Outil|Werkzeug|औज़ार
Move|Mover|Déplacer|Verschieben|हिलाएँ
Copy link|Copiar enlace|Copier le lien|Link kopieren|लिंक कॉपी करें
Copy code|Copiar código|Copier le code|Code kopieren|कोड कॉपी करें
Save picture|Guardar imagen|Enregistrer l’image|Bild speichern|चित्र सहेजें
Large picture|Imagen grande|Grande image|Großes Bild|बड़ा चित्र
Print|Imprimir|Imprimer|Drucken|प्रिंट करें
Embed code|Código para insertar|Code d’intégration|Einbettungscode|एम्बेड कोड
Save|Guardar|Enregistrer|Speichern|सहेजें
Older versions|Versiones anteriores|Versions précédentes|Ältere Versionen|पुराने संस्करण
Open link or code|Abrir enlace o código|Ouvrir un lien ou un code|Link oder Code öffnen|लिंक या कोड खोलें
Save and share|Guardar y compartir|Enregistrer et partager|Speichern und teilen|सहेजें और साझा करें
Everything you can type|Todo lo que puedes escribir|Tout ce que vous pouvez écrire|Alles, was du eingeben kannst|जो कुछ आप लिख सकते हैं
How the graph looks|Aspecto del gráfico|Aspect du graphique|Aussehen des Graphen|ग्राफ़ कैसा दिखे
Colours|Colores|Couleurs|Farben|रंग
Same as device|Como el dispositivo|Comme l’appareil|Wie das Gerät|डिवाइस जैसा
Light|Claro|Clair|Hell|हल्का
Dark|Oscuro|Sombre|Dunkel|गहरा
Grid lines|Líneas de la cuadrícula|Lignes de la grille|Gitterlinien|ग्रिड रेखाएँ
Half-step lines|Líneas intermedias|Lignes intermédiaires|Zwischenlinien|आधे चरण की रेखाएँ
Numbers|Números|Nombres|Zahlen|संख्याएँ
Mark crossings, peaks and dips|Marcar cruces, picos y valles|Marquer croisements, pics et creux|Schnittpunkte, Hoch- und Tiefpunkte markieren|कटान, शिखर और गर्त दिखाएँ
Angles in degrees|Ángulos en grados|Angles en degrés|Winkel in Grad|कोण डिग्री में
Lock the view|Bloquear la vista|Verrouiller la vue|Ansicht sperren|दृश्य लॉक करें
Strong contrast|Alto contraste|Contraste élevé|Starker Kontrast|तेज़ कंट्रास्ट
Practice questions|Ejercicios|Exercices|Übungsaufgaben|अभ्यास प्रश्न
Next question|Siguiente|Question suivante|Nächste Frage|अगला प्रश्न
Show me|Muéstrame|Montrez-moi|Zeig es mir|दिखाएँ
Check|Comprobar|Vérifier|Prüfen|जाँचें
Exam mode|Modo examen|Mode examen|Prüfungsmodus|परीक्षा मोड
Language|Idioma|Langue|Sprache|भाषा
Plain|Normal|Simple|Einfach|सादा
Tilted|Inclinada|Inclinée|Schief|झुका हुआ
Polar|Polar|Polaire|Polar|ध्रुवीय
Common|Comunes|Courantes|Häufige|सामान्य
Graph paper|Papel milimetrado|Papier graphique|Zeichenpapier|ग्राफ़ पेपर
Physics|Física|Physique|Physik|भौतिकी
Maps of the Earth|Mapas de la Tierra|Cartes de la Terre|Erdkarten|पृथ्वी के नक्शे
Make your own|Haz la tuya|Créez la vôtre|Eigene bauen|अपना बनाएँ
Pieces|A trozos|Par morceaux|Stückweise|टुकड़ों में
Sheet|Hoja|Feuille|Tabellenblatt|शीट
Calculus|Cálculo|Analyse|Analysis|कलन
Functions|Funciones|Fonctions|Funktionen|फलन
Signs|Signos|Signes|Zeichen|चिह्न
Greek|Griego|Grec|Griechisch|यूनानी
Point|Punto|Point|Punkt|बिंदु
Segment|Segmento|Segment|Strecke|रेखाखंड
Line|Recta|Droite|Gerade|रेखा
Ray|Semirrecta|Demi-droite|Strahl|किरण
Arrow|Flecha|Flèche|Pfeil|तीर
Circle from centre|Círculo desde el centro|Cercle par son centre|Kreis vom Mittelpunkt|केंद्र से वृत्त
Where two curves meet|Donde se cortan dos curvas|Intersection de deux courbes|Schnitt zweier Kurven|दो वक्र जहाँ मिलते हैं
Circle through 3 points|Círculo por 3 puntos|Cercle par 3 points|Kreis durch 3 Punkte|3 बिंदुओं से वृत्त
Polygon|Polígono|Polygone|Vieleck|बहुभुज
Regular polygon|Polígono regular|Polygone régulier|Regelmäßiges Vieleck|सम बहुभुज
Arc|Arco|Arc|Bogen|चाप
Midpoint|Punto medio|Milieu|Mittelpunkt|मध्यबिंदु
Middle line|Mediatriz|Médiatrice|Mittelsenkrechte|लंब समद्विभाजक
Perpendicular line|Perpendicular|Perpendiculaire|Senkrechte|लंब रेखा
Parallel line|Paralela|Parallèle|Parallele|समांतर रेखा
Angle bisector|Bisectriz|Bissectrice|Winkelhalbierende|कोण समद्विभाजक
Tangent|Tangente|Tangente|Tangente|स्पर्श रेखा
Ellipse|Elipse|Ellipse|Ellipse|दीर्घवृत्त
Hyperbola|Hipérbola|Hyperbole|Hyperbel|अतिपरवलय
Parabola|Parábola|Parabole|Parabel|परवलय
Conic through 5 points|Cónica por 5 puntos|Conique par 5 points|Kegelschnitt durch 5 Punkte|5 बिंदुओं से शांकव
Reflect|Reflejar|Symétrie|Spiegeln|परावर्तन
Rotate 90°|Girar 90°|Tourner de 90°|Um 90° drehen|90° घुमाएँ
Translate|Trasladar|Translater|Verschieben|स्थानांतरण
Enlarge × 2|Ampliar × 2|Agrandir × 2|Vergrößern × 2|2 गुना बड़ा करें
Distance|Distancia|Distance|Abstand|दूरी
Angle|Ángulo|Angle|Winkel|कोण
Area|Área|Aire|Fläche|क्षेत्रफल
Slope|Pendiente|Pente|Steigung|ढाल
Line at right angles to a curve|Normal a una curva|Normale à une courbe|Normale einer Kurve|वक्र पर अभिलंब
Best-fitting circle|Círculo osculador|Cercle osculateur|Krümmungskreis|सबसे सटीक वृत्त
Circle inside a triangle|Círculo inscrito|Cercle inscrit|Inkreis|अंतर्वृत्त
Centre of the outer circle|Circuncentro|Centre du cercle circonscrit|Umkreismittelpunkt|परिकेंद्र
Where the heights meet|Ortocentro|Orthocentre|Höhenschnittpunkt|लंबकेंद्र
Outline around points|Contorno de puntos|Contour des points|Hülle um Punkte|बिंदुओं की बाहरी रेखा
Pen: draw and get its equation|Lápiz: dibuja y obtén su ecuación|Stylo : dessinez, obtenez l’équation|Stift: zeichnen und Gleichung erhalten|कलम: बनाएँ और समीकरण पाएँ
Paint squares|Pintar cuadros|Peindre des carrés|Kästchen ausmalen|खाने रंगें
Rubber|Borrador|Gomme|Radierer|रबर
Front|Frente|Face|Vorne|सामने
Side|Lado|Côté|Seite|बगल
Top|Arriba|Dessus|Oben|ऊपर
Corner|Esquina|Coin|Ecke|कोना
Spin|Girar|Tourner|Drehen|घुमाएँ
Log-polar|Log-polar|Log-polaire|Log-polar|लॉग-ध्रुवीय
Elliptic|Elíptica|Elliptique|Elliptisch|दीर्घवृत्तीय
Parabolic|Parabólica|Parabolique|Parabolisch|परवलयिक
Bipolar|Bipolar|Bipolaire|Bipolar|द्विध्रुवीय
Stretched|Estirada|Étirée|Gestreckt|खिंचा हुआ
Isometric|Isométrica|Isométrique|Isometrisch|सममितीय
Hexagonal|Hexagonal|Hexagonale|Hexagonal|षट्कोणीय
Log x|Log x|Log x|Log x|लॉग x
Log y|Log y|Log y|Log y|लॉग y
Log both|Log ambos|Log x et y|Log beide|दोनों लॉग
Spiral|Espiral|Spirale|Spirale|सर्पिल
Globe|Globo|Globe|Globus|ग्लोब
Distances and angles|Distancias y ángulos|Distances et angles|Abstände und Winkel|दूरियाँ और कोण
The hyperbolic plane|El plano hiperbólico|Le plan hyperbolique|Die hyperbolische Ebene|अतिपरवलयिक समतल
Your own rule|Tu propia regla|Votre propre règle|Eigene Regel|आपका अपना नियम
Whole grid|Toda la cuadrícula|Toute la grille|Ganzes Gitter|पूरा ग्रिड
Direction (°)|Dirección (°)|Direction (°)|Richtung (°)|दिशा (°)
Radius of curvature|Radio de curvatura|Rayon de courbure|Krümmungsradius|वक्रता त्रिज्या
Meeting point, how far out|Punto de encuentro, a qué distancia|Point de rencontre, à quelle distance|Treffpunkt, wie weit draußen|मिलन बिंदु कितनी दूर
Spacing, × each step|Separación, × cada paso|Espacement, × à chaque pas|Abstand, × je Schritt|दूरी, हर चरण ×
Step size, ×|Tamaño del paso, ×|Taille du pas, ×|Schrittweite, ×|चरण का आकार, ×
Spread out from the middle|Separación desde el centro|Écart depuis le centre|Von der Mitte gestreckt|बीच से फैलाव
How fast the bend changes|Rapidez con que cambia la curva|Vitesse de variation de la courbure|Wie schnell sich die Krümmung ändert|मोड़ कितनी तेज़ी से बदलता है
Twist, waves and more|Torsión, ondas y más|Torsion, ondes et plus|Drehung, Wellen und mehr|मरोड़, तरंगें और अधिक
Twist: turns more, further out|Torsión: gira más hacia fuera|Torsion : tourne plus loin du centre|Drehung: weiter außen stärker|मरोड़: बाहर की ओर अधिक घुमाव
Pinch (+) or bulge (−)|Pellizco (+) o bulto (−)|Pincement (+) ou bosse (−)|Kneifen (+) oder Wölben (−)|दबाव (+) या उभार (−)
Squeeze along the diagonal|Compresión en diagonal|Compression en diagonale|Entlang der Diagonale stauchen|विकर्ण पर दबाव
Length of those waves|Longitud de esas ondas|Longueur de ces ondes|Länge dieser Wellen|इन तरंगों की लंबाई
Roughness|Aspereza|Rugosité|Rauheit|खुरदरापन
Many grids in one|Varias cuadrículas en una|Plusieurs grilles en une|Viele Gitter in einem|एक में कई ग्रिड
+ Add another grid|+ Añadir otra cuadrícula|+ Ajouter une grille|+ Weiteres Gitter|+ एक और ग्रिड जोड़ें
Your graphs|Tus gráficas|Vos graphiques|Deine Graphen|आपके ग्राफ़
Axes, grid lines and background|Ejes, líneas y fondo|Axes, lignes et fond|Achsen, Linien und Hintergrund|अक्ष, रेखाएँ और पृष्ठभूमि
Show the evolute of each line|Mostrar la evoluta de cada línea|Montrer la développée de chaque ligne|Evolute jeder Linie zeigen|हर रेखा का इवोल्यूट दिखाएँ
Cyclides|Cíclidas|Cyclides|Zykliden|साइक्लाइड
Join them|Unirlas|Les joindre|Verbinden|जोड़ें
Background|Fondo|Arrière-plan|Hintergrund|पृष्ठभूमि
Name of x-axis|Nombre del eje x|Nom de l’axe x|Name der x-Achse|x-अक्ष का नाम
Name of y-axis|Nombre del eje y|Nom de l’axe y|Name der y-Achse|y-अक्ष का नाम
Name of z-axis|Nombre del eje z|Nom de l’axe z|Name der z-Achse|z-अक्ष का नाम
Step on the x-axis|Paso en el eje x|Pas sur l’axe x|Schritt auf der x-Achse|x-अक्ष पर चरण
Step on the y-axis|Paso en el eje y|Pas sur l’axe y|Schritt auf der y-Achse|y-अक्ष पर चरण
Arrows on the axes|Flechas en los ejes|Flèches sur les axes|Pfeile an den Achsen|अक्षों पर तीर
Big lines and numbers, for a projector|Líneas y números grandes, para proyector|Lignes et nombres épais, pour projecteur|Große Linien und Zahlen, für Beamer|प्रोजेक्टर के लिए बड़ी रेखाएँ और अंक
Same scale on both axes|Misma escala en ambos ejes|Même échelle sur les deux axes|Gleicher Maßstab auf beiden Achsen|दोनों अक्षों पर समान पैमाना
Fit height to the graph|Ajustar altura al gráfico|Ajuster la hauteur au graphique|Höhe an Graph anpassen|ऊँचाई ग्राफ़ के अनुसार करें
Play as music|Tocar como música|Jouer en musique|Als Musik abspielen|संगीत की तरह बजाएँ
Notebook page: a wide list beside a smaller graph|Cuaderno: lista ancha junto a un gráfico menor|Cahier : liste large et graphique réduit|Notizbuch: breite Liste, kleinerer Graph|नोटबुक: चौड़ी सूची और छोटा ग्राफ़
Left edge of view|Borde izquierdo|Bord gauche|Linker Rand|दृश्य का बायाँ किनारा
Right edge of view|Borde derecho|Bord droit|Rechter Rand|दृश्य का दायाँ किनारा
Bottom edge of view|Borde inferior|Bord inférieur|Unterer Rand|दृश्य का निचला किनारा
Top edge of view|Borde superior|Bord supérieur|Oberer Rand|दृश्य का ऊपरी किनारा
Topic|Tema|Sujet|Thema|विषय
Graph it|Graficar|Tracer|Zeichnen|ग्राफ़ बनाएँ
Everywhere else|En el resto|Partout ailleurs|Sonst überall|बाकी हर जगह
Copy|Copiar|Copier|Kopieren|कॉपी
Drawing…|Dibujando…|Tracé en cours…|Zeichne…|बना रहा है…
Mandelbrot|Mandelbrot|Mandelbrot|Mandelbrot|मैंडलब्रॉट
Heart|Corazón|Cœur|Herz|दिल
Shaded areas|Zonas sombreadas|Zones ombrées|Schattierte Flächen|छायांकित क्षेत्र
Slope field|Campo de pendientes|Champ de pentes|Richtungsfeld|ढाल क्षेत्र
Bell curve|Campana de Gauss|Courbe en cloche|Glockenkurve|घंटी वक्र
Heat map|Mapa de calor|Carte de chaleur|Heatmap|ताप मानचित्र
Bar chart|Gráfico de barras|Diagramme en barres|Balkendiagramm|दंड आरेख
Orbit round the sun|Órbita alrededor del sol|Orbite autour du soleil|Bahn um die Sonne|सूर्य की परिक्रमा
Straight flight on a map|Vuelo recto en un mapa|Vol direct sur une carte|Gerader Flug auf einer Karte|नक्शे पर सीधी उड़ान
Music from an equation|Música de una ecuación|Musique d’une équation|Musik aus einer Gleichung|समीकरण से संगीत`.split('\n').map(l=>l.split('|'));
let tongue=local_.get(KEY+'-lang')||'en';const firstText=new WeakMap(),inTongue=t=>{const i=Object.keys(TONGUES).indexOf(tongue)+1;return i?SAID.find(r=>r[0]===t)?.[i]||t:t};
function translate(root=document.body){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentElement?.closest('script,style,.mq-editable-field,.m,textarea,#cmdl,#quizm')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT});for(let n;n=w.nextNode();){const was=firstText.get(n),t=was&&n.data===was[1]?was[0]:n.data,k=t.trim();if(!k)continue;const v=t.replace(k,()=>inTongue(k));if(v!==n.data)n.data=v;if(v!==t)firstText.set(n,[t,v])}}
$('lang').innerHTML=`<option value="en">English</option>${Object.entries(TONGUES).map(([k,n])=>`<option value="${k}">${n} (partly translated)</option>`).join('')}`;$('lang').value=tongue;$('lang').onchange=e=>{tongue=e.target.value;local_.set(KEY+'-lang',tongue);document.documentElement.lang=tongue;translate();watchWords()};
let watching=null;function watchWords(){watching?.disconnect();if(tongue==='en')return;watching=new MutationObserver(l=>{watching.disconnect();for(const m of l)for(const n of m.addedNodes)n.nodeType===1?translate(n):n.parentElement&&translate(n.parentElement);watching.observe(document.body,{childList:true,subtree:true})});watching.observe(document.body,{childList:true,subtree:true})}
if(tongue!=='en'){document.documentElement.lang=tongue;translate();watchWords()}
