// ---------- controls: one card per axis, one for the whole grid ----------
const BIG=200,inf=v=>v?String(+(1/v).toFixed(2)):'∞';
const KIND={ // name in the box, slider limits, value -> text, text -> value
  ang:[-180,180,1,v=>String(+v.toFixed(1)),t=>+t],num:[-1,1,.01,v=>String(+v.toFixed(3)),t=>Math.max(-3,Math.min(3,+t))],
  inv:[-1,1,.01,inf,t=>{if(/^[+-]?(∞|inf.*)?$/i.test(t))return 0;const n=+t;return Math.abs(n)>BIG?0:n===0?NaN:1/(Math.sign(n)*Math.max(.1,Math.abs(n)))}],
  rad:[0,1,.01,v=>inf(Math.abs(v)),t=>Math.abs(KIND.inv[4](t))],
  mul:[-1,1,.01,v=>String(+Math.exp(v).toFixed(2)),t=>+t>0?Math.min(2,Math.max(-2,Math.log(+t))):NaN]};
const tidyInv=v=>v&&Math.abs(v)>=1/BIG?1/+(1/v).toFixed(2):0;
const axisRows=a=>{const[p,q]={x:'yz',y:'xz',z:'yx'}[a];return dim===2?[['d','Direction (°)','ang'],['k','Radius of curvature','rad'],['m','Meeting point, how far out','inv'],['s','Spacing, × each step','mul']]
  :[['d','Direction (°)','ang'],['l','Lift out of the flat plane (°)','ang'],['k','Radius of curvature','rad'],['r','Which way it bends (°)','ang'],['m',`Meeting point going along ${p}, how far out`,'inv'],['n',`Meeting point going along ${q}, how far out`,'inv'],['s','Spacing, × each step','mul']]};
const WHOLE_ROWS=[['fe','Two foci (ellipses), at ±','inv'],['fp','One focus (parabolas), how wide','rad'],['fb','Two meeting points (circles), at ±','inv'],['sa','Spiral growth','num'],['sb','Spiral turn','num'],['ar','Two points: α, real part','num'],['ai','α, imaginary part','num'],['br','β, real part','num'],['bi','β, imaginary part','num']];
let SL=[];const openAx=new Set(['x','y']);
const dial=({id,n,t},who)=>`<div class="r"><label for="${id}n">${n}</label><input type="text" id="${id}n" autocomplete="off"><input type="range" id="${id}" aria-label="${who}, ${n}" min="${KIND[t][0]}" max="${KIND[t][1]}" step="${KIND[t][2]}"></div>`;
function build(){
  const axes_=[...dim===2?'xy':'xyz'];SL=[...axes_.flatMap(a=>axisRows(a).map(([k,n,t])=>({id:a+k,a,n,t}))),...WHOLE_ROWS.map(([id,n,t])=>({id,a:'w',n,t}))];
  const group=(a,name,col,inside,reset='')=>`<details class="ax" data-ax="${a}" style="--a:var(--${col})"${openAx.has(a)?' open':''}><summary>${name}${reset}</summary>${inside}</details>`;$('sl').innerHTML=axes_.map(a=>group(a,a+'-axis',a,SL.filter(s=>s.a===a).map(s=>dial(s,a+'-axis')).join(''),`<button data-reset="${a}">Reset</button>`)).join('')
    +group('w','Whole grid','ink',`<p class="note">Works on top of the axes. A minus sign turns the pair of points upright.</p>${SL.filter(s=>s.a==='w').map(s=>dial(s,'whole grid')).join('')}`);
  $('rule').innerHTML=`<p class="note">Type where the point (${axes_.join(', ')}) should go. The grid follows.</p>${axes_.map((a,i)=>`<label class="own"><i>${a.toUpperCase()}</i> = <span id="own${i}"></span></label>`).join('')}<p id="ownerr" class="bad" role="alert"></p>`;
  ownBoxes=axes_.map((a,i)=>maths($('own'+i),g.own?.[i]??'',v=>setOwn(i,v),`Rule for ${a.toUpperCase()}`));
  const pre=Object.keys(dim===2?PRE2:PRE3),used=Object.values(GROUPS[dim]).flat();$('pre').innerHTML=Object.entries({...GROUPS[dim],'Make your own':pre.filter(n=>!used.includes(n))}).map(([t,l])=>`<h3>${t}</h3>`+l.map(n=>`<button data-p="${n}">${dim===2?'<canvas width="144" height="96" aria-hidden="true"></canvas>':''}${n}</button>`).join('')).join('');sketches();
  $('ex').innerHTML=Object.keys(EX[dim]).map(n=>`<button data-e="${n}">${n}</button>`).join('');
  $('help').textContent='Directions turn clockwise from straight up. ∞ means straight, or parallel. The centre of a grid is at (0, 0), except on named systems that count from somewhere else.'+(dim===3?' Drag the picture to turn it.':'');
  $(dim===3?'d3':'d2').checked=true;applyLook();if(dim===2&&spinning)toggleSpin();glc.hidden=dim===2;drawHelp();$('tools').hidden=$('handl').hidden=dim===3;$('win').hidden=dim===3;$('morph').value=morph*100;for(const e of document.querySelectorAll('[data-o]')){const k=e.dataset.o;e.type==='checkbox'?e.checked=opt[k]:e.value=opt[k]}
  setDegrees(opt.deg);useTool('move');drawRows();changed();drawPad()}
let ownBoxes=[];
function setOwn(i,v){const n=[0,1,2].map(j=>j===i?v:g.own?.[j]??'');const next=n.every(t=>!t.trim())?null:n;
  try{const w=warps({...PLAIN,own:next});const miss=next&&[...letters(['',...w[0].f])].find(v=>!'xyz'.includes(v)&&!(v in A.env));if(miss)throw Error(`Add ${miss} = 1 as an equation first.`);$('ownerr').textContent='';g.own=next;update()}catch(e){$('ownerr').textContent=e.message}}
const sync=()=>{const q=wholeGrid(),P_=dim===2?PRE2:PRE3,here=anim?null:JSON.stringify(slim(g));for(const b of $('pre').querySelectorAll('[data-p]'))b.setAttribute('aria-pressed',here===JSON.stringify(slim({...PLAIN,...P_[b.dataset.p]})));for(const{id,t}of SL){const v=/^[xy]m$/.test(id)?q[id]:g[id];$(id).value=t==='rad'?Math.abs(v):v;if(document.activeElement!==$(id+'n'))$(id+'n').value=KIND[t][3](v)}
  const bent=g.xk&&g.yk?2:g.xk||g.yk?1:0,held=q.xm!==g.xm||q.ym!==g.ym;$('square').textContent=bent===2?'Both axes are bent, so the lines can’t all cross at 90°, and most addresses show up twice. The far half is fainter.':held?'The straight lines now meet at the centre of the rings, so every address has one place.':bent&&!g.xm&&!g.ym?'The straight lines stay parallel, so most addresses show up twice. The far half is fainter.':'';$('square').hidden=!$('square').textContent};
function sketches(){if(dim!==2)return;for(const b of $('pre').querySelectorAll('[data-p]')){const c=b.firstElementChild,x=c.getContext('2d'),G={...outward({...PLAIN,own:null,...PRE2[b.dataset.p]}),mid:1},P=place(G),W=216,H=144,S=16,px=([X,Y])=>[X*S+W/2,H/2-Y*S],back=([X,Y])=>[(X-W/2)/S,(H/2-Y)/S],I=P.inv,view=[-W/2/S,W/2/S,-H/2/S,H/2/S];x.setTransform(2/3,0,0,2/3,0,0);x.clearRect(0,0,W,H);x.lineWidth=2.2;
    const L=I?I.lines?ringLines(I.lines,px,S,W,H,view,gridSteps(I,I.box(view),1),{small:false}):fieldLines(I,back,W,H,gridSteps(I,I.box(view),1),{small:false}):gridLines(P,px,null,1,8,{small:false,view:[0,0,W,H],own:true,near:seenBox(P,view)||[[-9,9],[-9,9]]});
    for(const j of[0,1]){x.strokeStyle=css(j?'--x':'--y');x.beginPath();for(const l of L)if(l.j===j&&!l.back)l.pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke()}}}
