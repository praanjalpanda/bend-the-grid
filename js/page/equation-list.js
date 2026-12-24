// ---------- equation list ----------
const ui=new Map();let quiet=false;
const NAMES=[...WORDS.filter(w=>!['sqrt','atan2'].includes(w)&&!/^a(sin|cos|tan)h?$/.test(w))].join(' ');
function maths(box,tex,set,name,keys={}){ // one maths box, or a plain one if the library did not load
  if(!MQ){const i=document.createElement('input');i.type='text';i.value=tex;i.setAttribute('aria-label',name);i.oninput=()=>set(i.value);i.onkeydown=e=>{if(e.key==='Enter')keys.enter?.()};box.replaceWith(i);return{focus:()=>i.focus(),write:v=>i.value=v,key:d=>{i.focus();const a=i.selectionStart,b=i.selectionEnd;if(d[0]==='k'){if(d==='k:Backspace')i.setRangeText('',a===b?Math.max(0,a-1):a,b,'end');else{const p=Math.max(0,a+(d==='k:Left'?-1:1));i.setSelectionRange(p,p)}}else i.setRangeText({'c:\\int':'int(','c:\\sum':'sum(','c:\\prod':'prod(','c:\\sqrt':'sqrt(','c:\\frac':'/','c:\\pi':'pi','c:\\theta':'theta','c:\\infty':'∞','c:\\le':'<=','c:\\ge':'>='}[d]??d.slice(2),a,b,'end');set(i.value)}}}
  const f=MQ.MathField(box,{spaceBehavesLikeTab:true,supSubsRequireOperand:true,charsThatBreakOutOfSupSub:'+-=<>~,',autoCommands:'pi theta phi sqrt infty',autoOperatorNames:NAMES,handlers:{edit:m=>{if(!quiet)set(m.latex())},enter:()=>keys.enter?.(),upOutOf:()=>keys.go?.(-1),downOutOf:()=>keys.go?.(1),deleteOutOf:d=>{if(d<0)keys.empty?.()}}});
  quiet=true;f.latex(tex);quiet=false;const ta=box.querySelector('textarea');let soft=false;ta.setAttribute('aria-label',name);if(touch&&padOpen)ta.inputMode='none';
  // Phone keyboards send text without key presses, which the maths library ignores. Its own handler runs first and empties the box, so nothing is typed twice.
  ta.addEventListener('keydown',e=>{soft=e.keyCode===229});ta.addEventListener('input',()=>setTimeout(()=>{const v=ta.value;if(v){ta.value='';for(const c of v)c==='\n'?keys.enter?.():f.typedText(c)}}));
  ta.addEventListener('beforeinput',e=>{if(soft&&e.inputType==='deleteContentBackward'&&!ta.value){e.preventDefault();f.keystroke('Backspace')}});
  return{focus:()=>f.focus(),write:v=>{quiet=true;f.latex(v);quiet=false},key:d=>{const v=d.slice(2);f.focus();if(d[0]==='k')f.keystroke(v);else if(d[0]==='t')f.typedText(v);else if(d[0]==='c')f.cmd(v);else{f.write(v);if(/\{\}$/.test(v))f.keystroke('Left')}f.focus()}}}
function field(box,r){const near=d=>{const l=rows[dim];for(let i=l.indexOf(r)+d;l[i];i+=d)if(ui.get(l[i].id)?.focus){ui.get(l[i].id).focus();return}};
  box.addEventListener('focusin',()=>{if(active!==r.id){active=r.id;for(const[i,u]of ui)u.li.classList.toggle('act',i===r.id);later()}});
  return maths(box,r.tex,v=>{r.tex=v;if(!v.trim())r.via=[];active=r.id;changed()},'Equation',{enter:()=>insert(r),go:near,empty:()=>{if(!r.tex&&rows[dim].length>1){near(-1);drop(r)}}})}
const commas=s=>{const o=[''];let n=0;for(const c of s){if('([{'.includes(c))n++;if(')]}'.includes(c))n--;c===','&&!n?o.push(''):o[o.length-1]+=c}return o};
const tinted=r=>{ // rgb(…) or hsv(…), which may use sliders, or #hex -> a plain colour, or nothing
  const t=(r.tint||'').trim();if(/^#[0-9a-f]{6}$/i.test(t))return t;const m=/^(rgb|hsv)\s*\((.*)\)$/i.exec(t);if(!m)return'';const v=commas(m[2]).map(s=>evalText(s,A.env));if(v.length!==3||!v.every(isFinite))return'';let c=v;if(m[1].toLowerCase()==='hsv'){const[h,s,k]=[v[0],Math.max(0,Math.min(1,v[1])),Math.max(0,Math.min(1,v[2]))],f=n=>{const q=(((n+h/60)%6)+6)%6;return 255*(k-k*s*Math.max(0,Math.min(q,4-q,1)))};c=[f(5),f(3),f(1)]}return`rgb(${c.map(n=>Math.round(Math.max(0,Math.min(255,n)))).join(', ')})`};
const colour=r=>tinted(r)||`var(--c${(r.col|0)%6})`,TOPS={note:r=>`<textarea aria-label="Note" rows="2" placeholder="Write a note">${esc(r.tex)}</textarea>`,folder:r=>`<input type="text" aria-label="Folder name" placeholder="Folder name" value="${esc(r.tex)}">`,table:()=>'<b>Table</b>',pen:()=>'<b>Pen drawing</b>',image:()=>'<b>Image</b>','':()=>'<span></span>'};
function drawRows(){ui.clear();$('rows').innerHTML='';let shut=false;for(const r of rows[dim]){
  const li=document.createElement('li');li.style.setProperty('--c',colour(r));li.className=r.type;if(r.type==='folder')shut=r.shut;else li.hidden=shut;
  li.innerHTML=`<div class="top">${r.type==='folder'?`<button class="fold" aria-expanded="${!r.shut}" aria-label="Open or close folder">${r.shut?'▸':'▾'}</button>`:r.type==='note'?'<i></i>':'<button class="eye" aria-label="Show or hide"></button>'}${TOPS[r.type](r)}<button class="more" aria-label="More options" aria-expanded="false">⋯</button><button class="del" aria-label="Delete this line">×</button></div><div class="opts" hidden></div><div class="ex"></div><div class="new"></div>`;$('rows').append(li);
  const u={li,ex:li.querySelector('.ex'),nw:li.querySelector('.new'),sig:''},eye=li.querySelector('.eye'),more=li.querySelector('.more'),o=li.querySelector('.opts');ui.set(r.id,u);
  if(eye){const s=()=>eye.setAttribute('aria-pressed',!r.hide);s();eye.onclick=()=>{r.hide=!r.hide;s();changed()}}
  li.querySelector('.del').onclick=()=>drop(r);u.nw.onclick=e=>{if(e.target.dataset.full){full=true;results()}};
  more.onclick=()=>{o.hidden=!o.hidden;more.setAttribute('aria-expanded',!o.hidden);if(!o.hidden)o.innerHTML=options(r)};
  o.addEventListener('click',e=>optClick(e,r));o.addEventListener('input',e=>{const k=e.target.dataset.s;if(k){r[k]=k==='width'?+e.target.value:e.target.value;if(k==='tint')for(const i of o.querySelectorAll('input[data-s=tint]'))if(i!==e.target){if(i.type==='text')i.value=r.tint;else if(tinted(r))i.value=hex(tinted(r))}changed()}});
  if(r.type==='')Object.assign(u,field(li.querySelector('.top>span'),r));
  else if(r.type==='folder'){const f=li.querySelector('.fold');f.onclick=()=>{r.shut=!r.shut;drawRows();changed()}}
  if(r.type==='note'||r.type==='folder')li.querySelector('.top textarea,.top input').oninput=e=>{r.tex=e.target.value;remember()};
  if(r.type==='table')tableUI(u.ex,r);
  u.ex.addEventListener('click',e=>extraClick(e,r));u.ex.addEventListener('input',e=>{if(e.target.type==='range')setNum(r,+e.target.value)});
  u.ex.addEventListener('change',e=>{if(e.target.dataset.retain){r.retain=e.target.checked;if(!r.retain)r.via=[];changed();return u.ex.querySelector('[data-retain]')?.focus()}const k=e.target.dataset.k;if(!k)return;const v=evalText(e.target.value,A.env);if(Number.isNaN(v)){e.target.value=r[k];return}r[k]=['min','max','ix','iy','iw'].includes(k)?k==='iw'?Math.max(.01,Math.abs(v)):v:e.target.value;if(/^(lo|hi)/.test(k))r.fixed=true;u.sig='';changed()})}}
const hex=c=>'#'+rgb(css(c)).map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('');
const options=r=>`${['note','folder','image'].includes(r.type)?'':`<div class="sw">${[0,1,2,3,4,5].map(c=>`<button data-c="${c}" style="background:var(--c${c})" aria-label="Colour ${c+1}" aria-pressed="${!r.tint&&r.col%6===c}"></button>`).join('')}</div>
  <label>Colour <input type="color" data-s="tint" aria-label="Pick any colour" value="${hex(colour(r))}"><input type="text" data-s="tint" placeholder="rgb(255, 0, 0) or hsv(120, 1, 1)" value="${esc(r.tint)}" aria-label="Colour as rgb or hsv"></label>
  <label>Line <select data-s="style">${['solid','dashed','dotted'].map(s=>`<option${r.style===s?' selected':''}>${s}</option>`).join('')}</select></label><label>Width <input type="range" data-s="width" min="1" max="8" step=".5" value="${+r.width}"></label><label>Label <input type="text" data-s="label" value="${esc(r.label)}"></label>`}
  <div class="list"><button data-m="-1">Move up</button><button data-m="1">Move down</button><button data-copy="1">Duplicate</button>${dim===2&&!['note','folder','image'].includes(r.type)?'<button data-hear="1">Hear it</button>':''}${dim===2&&r.type===''&&A.lines[rows[2].indexOf(r)]?.kind==='point'?`<button data-trail="1" aria-pressed="${r.trail}">Leave a trail</button>`:''}${r.type===''?`<button data-study="1" aria-pressed="${r.study}">Tell me about it</button>`:''}</div>`;
function optClick(e,r){const d=e.target.dataset,l=rows[dim],i=l.indexOf(r);
  if(d.trail){r.trail=!r.trail;trails.delete(r.id);e.target.setAttribute('aria-pressed',r.trail);changed()}
  if(d.c){r.col=+d.c;r.tint='';for(const i of e.currentTarget.querySelectorAll('input[data-s=tint]'))i.value=i.type==='color'?hex(colour(r)):'';ui.get(r.id).li.style.setProperty('--c',colour(r));e.target.parentNode.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b===e.target));changed()}
  if(d.m){const j=i+ +d.m;if(l[j]){[l[i],l[j]]=[l[j],l[i]];drawRows();changed()}}
  if(d.copy){l.splice(i+1,0,mk(r.tex,{...JSON.parse(JSON.stringify(r)),col:(r.col+1)%6}));drawRows();changed()}
  if(d.hear)hear(r);if(d.study){r.study=!r.study;e.target.setAttribute('aria-pressed',r.study);extras();remember()}}
function insert(r,tex='',o={}){const l=rows[dim],n=mk(tex,{keep:r?.keep??l.at(-1)?.keep??true,col:(Math.max(-1,...l.map(q=>q.col|0))+1)%6,...o});l.splice(r?l.indexOf(r)+1:l.length,0,n);active=n.id;drawRows();changed();const u=ui.get(n.id);if(o.quiet)return n;(u.focus??(()=>u.li.querySelector('input,textarea')?.focus()))();u.li.scrollIntoView({block:'nearest'});return n}
function drop(r){const l=rows[dim];l.splice(l.indexOf(r),1);playing.delete(r.id);if(!l.length)l.push(...paint([mk()]));drawRows();changed()}
const nameOf=r=>A.lines[rows[dim].indexOf(r)]?.name,rewriteRow=(r,t)=>{r.tex=t;ui.get(r.id)?.write?.(t)};
function setNum(r,v){rewriteRow(r,`${nameOf(r)}=${+v.toFixed(3)}`);changed()}
const canRetain=o=>['eq','ineq','surf'].includes(o.kind)||['curve','point'].includes(o.kind)&&!o.noun&&!o.many;
function hold_(r,o,keep){ // switch locks without anything on screen moving. False if this grid can't be worked backwards
  const G=now(),P=place(G,A.env),s=[keep?'p':'i',slim(G)],back_=addStep(r.via,s).length<r.via.length;if(!Object.keys(s[1]).length)return true;
  if(o.kind==='point'&&o.literal){const q=o.parts[0].fn.map(f=>f()),to=keep?address(P,q,ranges(G,views[dim].w*2).slice(0,dim)):spotOn(P,r)(...q);if(!to||!to.slice(0,dim).every(isFinite))return false;r.far=dim===2&&keep&&isFar(to,q,true);rewriteRow(r,`${o.name?o.name.replace(/_(\w+)/,'_{$1}')+'=':''}\\left(${to.slice(0,dim).map(v=>+v.toFixed(4))}\\right)`);return true}
  if(!back_&&['curve','point','surf'].includes(o.kind)===keep&&!canUndo(G,A.env,dim))return false;r.via=addStep(r.via,s);return true}
function extraClick(e,r){const d=e.target.dataset;if(d.keep){const keep=d.keep==='1',o=A.lines[rows[dim].indexOf(r)];active=r.id;if(keep!==r.keep){if(anim)land();if(r.retain&&canRetain(o)&&!hold_(r,o,keep)){ui.get(r.id).why='This grid folds over itself, so I can’t hold it. Untick Retain to switch.';return later()}r.keep=keep}changed()}
  if(d.add){const l=rows[dim];d.add.split(',').forEach(n=>{l.push(mk(n+'=1',{col:l.length%6}))});drawRows();changed()}
  if(d.steps){r.steps=!r.steps;extras()}
  if(d.graph)insert(r,toTex(d.graph),{quiet:true});const line=A.lines[rows[dim].indexOf(r)];if(d.run)runSteps(line);if(d.tone)beep(line.value);
  if(d.play){playing.has(r.id)?playing.delete(r.id):playing.set(r.id,1);changed();if(!tick)tick=requestAnimationFrame(play)}}
const playing=new Map();let tick=0,last=0;
function play(t){const dt=Math.min(.1,(t-last)/1000);last=t;for(const[id,dir]of playing){const r=rows[dim].find(q=>q.id===id),o=r&&A.lines[rows[dim].indexOf(r)];if(!o||o.kind!=='const'||!o.literal){playing.delete(id);continue}
    let v=o.value+dir*dt*(r.max-r.min)/5;if(v>=r.max){v=r.max;playing.set(id,-1)}if(v<=r.min){v=r.min;playing.set(id,1)}setNum(r,v)}
  tick=playing.size?requestAnimationFrame(play):0}
