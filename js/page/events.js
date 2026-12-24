// ---------- events ----------
function setTo(s,v){if(s.id[1]==='k'&&s.a!=='w')bendTo(s.a,v);else g[s.id]=v}
function setMorph(v){morph=v;$('morph').value=v*100;$('morphn').textContent=Math.round(v*100)+'%'}
let show_=0;const stopShow=()=>{cancelAnimationFrame(show_);show_=0;$('mplay').textContent='Play'};
$('morph').oninput=e=>{stopShow();setMorph(+e.target.value/100);update()};
$('mplay').onclick=()=>{if(show_)return stopShow();if(plain()&&morph===1)return say('Pick a grid first, then play it.');$('mplay').textContent='Stop';const t0=performance.now(),f=t=>{const k=(t-t0)/5000;if(k>=1){setMorph(1);stopShow();return update()}const w=.5+.5*Math.cos(2*Math.PI*k);setMorph(w>.999?1:+w.toFixed(3));update();show_=requestAnimationFrame(f)};show_=requestAnimationFrame(f)};
let land=()=>{}; // ends a grid move at once, so a switch holds the grid you chose and not one it was passing through
function go(to){stopShow();setMorph(1);cancelAnimationFrame(anim);g={...g,own:to.own??null};const a={...g},t0=performance.now(),T=matchMedia('(prefers-reduced-motion:reduce)').matches?0:800;ownBoxes.forEach((b,i)=>b.write(g.own?.[i]??''));const none=o=>!o.own&&Object.keys(PLAIN).every(k=>(o[k]??PLAIN[k])===PLAIN[k]),from=none(a),end=none(to);
  const f=t=>{const p=T?Math.min(1,Math.max(0,(t-t0)/T)):1,q=p*p*(3-2*p);for(const k in PLAIN)g[k]=p<1?a[k]+(to[k]-a[k])*q:to[k];slideIn=p<1?from?q*q:end?(1-q)**2:1:1;anim=p<1?requestAnimationFrame(f):0;update()};land=()=>{cancelAnimationFrame(anim);f(Infinity)};f(performance.now())}
$('sl').addEventListener('input',e=>{const s=SL.find(s=>s.id===e.target.id);if(!s)return;cancelAnimationFrame(anim);anim=0;slideIn=1;const v=+e.target.value;setTo(s,/inv|rad/.test(s.t)?tidyInv(v):v);setMorph(1);update()});
$('sl').addEventListener('change',e=>{const s=SL.find(s=>s.id+'n'===e.target.id);if(!s)return;cancelAnimationFrame(anim);anim=0;slideIn=1;const v=KIND[s.t][4](e.target.value.trim().replace('−','-').replace('°',''));if(Number.isFinite(v))setTo(s,v+0);setMorph(1);e.target.value=KIND[s.t][3](g[s.id]);update()});
for(const[i,d]of[['d2',2],['d3',3]])$(i).addEventListener('input',()=>{cancelAnimationFrame(anim);anim=0;slideIn=1;playing.clear();dim=d;build()});
$('sl').addEventListener('click',e=>{const a=e.target.dataset.reset;if(!a)return;setMorph(1);for(const k in PLAIN)if(k[0]===a&&k!=='sa'&&k!=='sb')g[k]=PLAIN[k];update()});$('plainb').onclick=()=>go(PLAIN);
for(const b of document.querySelectorAll('[role=tab]'))b.onclick=()=>openTab(b.id);
const showGrid=on=>{document.body.classList.toggle('nogrid',!on);$('gridb').setAttribute('aria-expanded',on);local_.set(KEY+'-grid',on)};$('gridb').onclick=()=>showGrid(document.body.classList.contains('nogrid'));$('hideg').onclick=()=>showGrid(false);if(innerWidth>1020)showGrid(local_.get(KEY+'-grid')??true);else{document.body.classList.add('nogrid');$('gridb').setAttribute('aria-expanded',false)}
$('sl').addEventListener('toggle',e=>{const a=e.target.dataset?.ax;if(a)e.target.open?openAx.add(a):openAx.delete(a)},true);
function openTab(id){const l=$(id).parentNode;for(const b of l.children){const on=b.id===id,p=$(b.getAttribute('aria-controls'));b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;l.id==='ptabs'?p.classList.toggle('off',!on):p.hidden=!on}} // the outer pair only takes turns on a phone; on a laptop both panels show
for(const t of document.querySelectorAll('[role=tablist]'))t.onkeydown=e=>{const l=[...t.children],d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;const b=l[(l.indexOf(document.activeElement)+d+l.length)%l.length];openTab(b.id);b.focus()};
const look=t=>{if(t==='light'||t==='dark')document.documentElement.dataset.theme=t;else if($('theme').dataset.was)delete document.documentElement.dataset.theme;$('theme').dataset.was=t==='auto'?'':t};$('theme').onchange=e=>{look(e.target.value);local_.set(KEY+'-theme',e.target.value)};{const t=local_.get(KEY+'-theme');if(t==='light'||t==='dark'){$('theme').value=t;look(t)}}
$('pre').addEventListener('click',e=>{const p=e.target.closest('[data-p]')?.dataset.p;if(p)go({...PLAIN,...(dim===2?PRE2:PRE3)[p]})});
$('ex').addEventListener('click',e=>{const p=e.target.dataset.e;if(!p)return;playing.clear();rows[dim]=paint(EX[dim][p].map(([t,o])=>mk(t,JSON.parse(JSON.stringify(o||{})))));active=rows[dim][0].id;useTool('move');drawRows();changed();if($('exs').matches(':popover-open'))$('exs').hidePopover()});
$('add').onclick=()=>insert(null);$('undo').onclick=()=>step_(-1);$('redo').onclick=()=>step_(1);
$('addt').onclick=()=>{const used=new Set(rows[dim].flatMap(q=>q.cols||[]));let n=1;while(used.has('x_'+n))n++;insert(null,'',{type:'table',cols:dim===2?['x_'+n,'y_'+n]:['x_'+n,'y_'+n,'z_'+n],data:[]})};
$('addi').onclick=()=>$('file').click();$('file').onchange=e=>{addImage(e.target.files[0]);e.target.value=''};
$('pad').addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});$('pad').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='padt'){padOpen=!padOpen;local_.set(KEY+'-pad',padOpen);drawPad()}else if(b.dataset.tab){padTab=b.dataset.tab;drawPad()}else pressKey(b.dataset.do)});padOpen=local_.get(KEY+'-pad')??(innerWidth>680&&innerHeight>820);
$('addn').onclick=()=>insert(null,'',{type:'note'});$('addf').onclick=()=>insert(null,'',{type:'folder'});
$('tool').onchange=e=>useTool(e.target.value);
$('ask').onsubmit=e=>{e.preventDefault();askWords()};$('find').oninput=drawHelp;$('cmdl').onclick=e=>{const c=e.target.closest('[data-cmd]')?.dataset.cmd;if(c)addLines(c.split('; '))};
for(const box of[$('set'),$('gridopts')])box.addEventListener('input',e=>{const k=e.target.dataset.o;if(!k)return;opt[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;if(k==='deg'){setDegrees(opt.deg);for(const r of[...rows[2],...rows[3]])for(const q of['hi','hi2'])if(r[q]===(opt.deg?'2pi':'360'))r[q]=opt.deg?'360':'2pi';for(const u of ui.values())u.sig='';changed()}else if(k==='right')update();else{later();remember()}});
$('win').addEventListener('change',()=>{const a=+$('wa').value,b=+$('wb').value;if(!(b>a))return;const v=views[2];v.x=(a+b)/2;v.w=Math.max(1e-4,Math.min(1e9,(b-a)*Math.min(W,H)/W));later();remember()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&tool!=='move')useTool('move');if((e.ctrlKey||e.metaKey)&&!e.altKey&&/^[zy]$/i.test(e.key)){e.preventDefault();step_(e.key.toLowerCase()==='y'||e.shiftKey?1:-1)}},true);
const zoom=(k,X,Y)=>{const view=views[dim],r=cv.getBoundingClientRect(),S=Math.min(r.width,r.height)/view.w,w=Math.min(1e9,Math.max(dim===2?1e-4:.05,view.w*k)),q=1-w/view.w;if(X!=null&&dim===2){view.x+=(X-r.left-r.width/2)/S*q;view.y-=(Y-r.top-r.height/2)/S*q}view.w=w;fast=true;later();remember()};
$('zi').onclick=()=>zoom(.8);$('zo').onclick=()=>zoom(1.25);$('zr').onclick=()=>{views[dim]={...HOME[dim]};later();remember()};
if(document.fullscreenEnabled){$('fs').hidden=false;$('fs').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>{})}}
cv.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.0012),e.clientX,e.clientY)},{passive:false});
const fingers=new Map();let hold=null; // one finger moves, two fingers zoom
cv.addEventListener('pointerdown',e=>{fingers.set(e.pointerId,[e.clientX,e.clientY]);try{cv.setPointerCapture(e.pointerId)}catch{}if(fingers.size>1){hold=null;return}if(e.button)return;
  if(dim===2&&tool==='pen'){const keep=rows[2].at(-1)?.keep??true,q=local(back(spot(e)),keep);if(q)hold={pen:[[...q,0]],keep,px:[spot(e)]};return}
  if(dim===2&&tool!=='move'){pick(e);return}point(e);
  if(dim===2){const s=spot(e),h=grips().find(h=>{const p=pxOf(h.p);return Math.hypot(p[0]-s[0],p[1]-s[1])<14});if(h){hold={grip:h};$('tip').hidden=true;return}}
  if(dim===2){const s=spot(e),d=pins().find(q=>q.r.type===''&&q.o.literal&&Math.hypot(q.p[0]-s[0],q.p[1]-s[1])<14);if(d){hold={drag:d.r,name:d.name};active=d.r.id;return}}hold={}});
cv.addEventListener('pointermove',e=>{const was=fingers.get(e.pointerId);if(!was){if(tool==='move')point(e);return}const v=views[dim],r=cv.getBoundingClientRect(),S=Math.min(r.width,r.height)/v.w,dx=e.clientX-was[0],dy=e.clientY-was[1];
  if(fingers.size===2){const o=[...fingers].find(([k])=>k!==e.pointerId)[1],a=Math.hypot(was[0]-o[0],was[1]-o[1]),b=Math.hypot(e.clientX-o[0],e.clientY-o[1]);fingers.set(e.pointerId,[e.clientX,e.clientY]);if(a>5&&b>5)zoom(a/b,(e.clientX+o[0])/2,(e.clientY+o[1])/2);return}
  fingers.set(e.pointerId,[e.clientX,e.clientY]);if(!hold||!dx&&!dy)return;
  if(hold.pen){const s=spot(e),l=hold.px.at(-1);if(Math.hypot(s[0]-l[0],s[1]-l[1])<4)return;const q=local(back(s),hold.keep);if(q){hold.pen.push([+q[0].toFixed(3),+q[1].toFixed(3),0]);hold.px.push(s);ctx.strokeStyle=css('--ink');ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(...l);ctx.lineTo(...s);ctx.stroke()}return}
  if(hold.grip){const was={...g};hold.grip.set(back(spot(e)));if(Object.keys(PLAIN).some(k=>!Number.isFinite(g[k])))g=was;update();return}
  if(hold.drag){const q=local(back(spot(e)),hold.drag.keep);if(q){const d=S>200?3:2;hold.drag.far=isFar(q,back(spot(e)),hold.drag.keep);rewriteRow(hold.drag,pt(+q[0].toFixed(d),+q[1].toFixed(d),hold.name?.replace(/_(\w+)/,'_{$1}')));changed()}return}
  if(dim===3){v.yaw-=dx*.008;v.tip=Math.max(-1.57,Math.min(1.57,v.tip+dy*.008))}else{v.x-=dx/S;v.y+=dy/S;fast=true}later();remember()});
for(const t of['pointerup','pointercancel'])cv.addEventListener(t,e=>{fingers.delete(e.pointerId);if(hold?.pen&&hold.pen.length>1)insert(null,'',{type:'pen',pts:[hold.pen],keep:hold.keep,quiet:true});hold=null});
cv.addEventListener('pointerleave',()=>{$('tip').hidden=true});
glc.addEventListener('webglcontextlost',e=>e.preventDefault());glc.addEventListener('webglcontextrestored',()=>{gl=null;geo={};later()});
const ro=new ResizeObserver(later);ro.observe(cv);
const mo=new MutationObserver(()=>{sketches();later()});mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{sketches();later()});document.fonts?.ready.then(later);
addEventListener('hashchange',()=>{if(/^#[gsd]-/.test(location.hash))receive(location.hash)});

const hot=window.claude?.hot,start=d=>{const linked=/^#[gsd]-/.test(location.hash)&&!d?.g,old=local_.get(KEY);if(linked&&old)keepAs('Before opening a link or code',old);try{load(d?.g?d:old)}catch{}active=rows[dim][0].id;drawSaved();build();buttons();if(linked)receive(location.hash,true)};
hot?.snapshot?.(state);hot?.ready?hot.ready(start):start(hot?.data)
