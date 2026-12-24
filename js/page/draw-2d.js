// ---------- 2D ----------
const spotOn=(P,r)=>r.far&&P.other?P.other:P,isFar=(q,real,keep)=>{const P=place(now(),A.env);if(!keep||!P.other)return false;const p=P(...q);return!(Math.hypot(p[0]-real[0],p[1]-real[1])<=1e-3*(1+Math.hypot(...real)))}; // an address can fit two mirrored spots, so a point remembers if it is the far one
const onRings=(P,p,G)=>{const key=p.key+JSON.stringify(G);return{...p,key,raw:p,F:(x,y,z)=>p.F(...P.addr(x,y,z))}}; // 3D: draw an equation by asking every real spot for its address
const onGrid=(I,p,G,many)=>{const key=p.key+JSON.stringify(G),at=I.at;return p.paint?{...p,key,paint:(x,y)=>p.paint(...at(x,y))}:{...p,key,raw:p,F:(x,y)=>{const a=at(x,y);return p.F(a[0],a[1])},alts:many?[...(I.same?[-3,-2,-1,1,2,3].map(n=>(x,y)=>{const a=I.same(x,y,n);return a?p.F(a[0],a[1]):NaN}):[]),...(p.alts||[]).map(f=>(x,y)=>f(...at(x,y)))]:null}}; // the same in 2D. alts: the other addresses each spot has, one turn on and so on
const edges=()=>{const v=views[2],h=W?W/Math.min(W,H)*v.w/2:v.w/2;return[v.x-h,v.x+h].map(k=>+k.toPrecision(3))};
let facts_=0,settled=true,dots=[],calm=0,fast=false,traced=new Map();const ink=document.createElement('canvas');
function draw2(){
  const G=now(),P=place(G,A.env),I=P.inv,view=views[2],S=Math.min(W,H)/view.w,hw=W/S/2,hh=H/S/2,px=([X,Y])=>[(X-view.x)*S+W/2,H/2-(Y-view.y)*S],flat_=plain(),view4=[view.x-hw,view.x+hw,view.y-hh,view.y+hh];
  const box=I?I.box(view4):seenBox(P,view4),far=Math.hypot(Math.abs(view.x)+hw,Math.abs(view.y)+hh),R=far*1.2/Math.max(.25,Math.abs(P.det)),step0=nice(view.w/12),step=box?step0:Math.max(step0,nice(R/150)),steps=I?gridSteps(I,box,step):[step,step],m=Math.ceil(R/step),M=m*step; // box: the addresses in view, so nothing far away is ever worked out
  const loops=[!!G.xk,!!G.yk],bends=loops[0]||loops[1],rg=box??ranges(G,M).map((r,j)=>loops[j]?ranges(G,2*M)[j]:r),lineBox=ranges(G,M*64),fold=!!(bends||G.own),s0=Math.sign(turnOf(P,0,0))||1,face=l=>l.reduce((s,p,i)=>{const q=l[(i+1)%l.length];return s+p[0]*q[1]-q[0]*p[1]},0)*-s0;
  const id=(x,y)=>[x,y,0,7,true],wide=box?box.flat():[0,1].flatMap(j=>loops[j]?[Math.min(-R,rg[j][0]),Math.max(R,rg[j][1])]:[-R,R]),once=[...rg[0],...rg[1]],all=[],marks=[],room=[W/38,H/38];traced=new Map();
  const rows_=shown().map(({r,o})=>{const on=r.keep&&!flat_,b=on?rg.slice(0,2):[view4.slice(0,2),view4.slice(2)];
    if(o.noun){const l=o.live(b),n=l.length;return{r,live:n>200?`More than 200 ${o.noun} in this view. Zoom in to see them.`:`${n} ${n===1?{crossings:'crossing',roots:'root','peaks and dips':'peak or dip','bend changes':'bend change'}[o.noun]:o.noun} in this view.`,o:{...o,parts:n>200?[]:l.map(q=>({fn:q.map(v=>()=>v),ok:()=>true}))}}}
    if(o.parts?.[0]?.live)return{r,o:{...o,parts:o.parts.map(p=>({...p,paths:memo('v'+p.key+b+room,()=>p.live(b,room))}))}};
    return I&&on&&['eq','ineq','heat'].includes(o.kind)?{r,real:true,o:{...o,parts:o.parts.map(p=>onGrid(I,p,G,o.kind==='eq'))}}:{r,o}});
  const seen=at=>!(at.every(v=>v[0]<0)||at.every(v=>v[0]>W)||at.every(v=>v[1]<0)||at.every(v=>v[1]>H)),trace=l=>{let pen=false;for(const v of l){if(!(Math.abs(v[0])+Math.abs(v[1])<1e6)){pen=false;continue}pen?ctx.lineTo(...v):ctx.moveTo(...v);pen=true}}; // huge numbers would break the whole line
  for(const r of rows[2])if(r.type==='image'&&!r.hide)drawImage_(r,r.keep&&!flat_?P:null,px);
  for(const{r,o,real}of rows_){const bent=r.keep&&!flat_&&!real,f=bent?P:id;
    if(o.kind==='heat'){const paint_=o.parts[0].paint,c=ink.getContext('2d'); // colour by value, one small block at a time
      if(!bent){const q=fast?6:3,w=Math.ceil(W/q),h=Math.ceil(H/q);ink.width=w;ink.height=h;const im=c.createImageData(w,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const v=paint_(((i+.5)*q-W/2)/S+view.x,(H/2-(j+.5)*q)/S+view.y);if(v)im.data.set([...v,205],(j*w+i)*4)}c.putImageData(im,0,0);ctx.drawImage(ink,0,0,w*q,h*q)}
      else{ink.width=cv.width;ink.height=cv.height;c.setTransform(dpr,0,0,dpr,0,0);c.lineWidth=.8;const N=fast?70:150,[a,b]=rg[0],[u,v]=rg[1],row=j=>Array.from({length:N+1},(_,i)=>{const q=P(a+(b-a)*i/N,u+(v-u)*j/N);return[...px(q),q[3],q[4]]});let last=row(0);for(let j=0;j<N;j++){const next=row(j+1);for(let i=0;i<N;i++){const q=[last[i],last[i+1],next[i+1],next[i]];if(q.some(k=>!k[3]||k[2]!==q[0][2]||!isFinite(k[0]+k[1]))||!seen(q)||fold&&face(q)<0)continue;const w=paint_(a+(b-a)*(i+.5)/N,u+(v-u)*(j+.5)/N);if(!w)continue;c.fillStyle=c.strokeStyle=`rgb(${w.map(Math.round)})`;c.beginPath();q.forEach((k,n)=>n?c.lineTo(k[0],k[1]):c.moveTo(k[0],k[1]));c.closePath();c.fill();c.stroke()}last=next}ctx.globalAlpha=.8;ctx.drawImage(ink,0,0,W,H);ctx.globalAlpha=1}
      continue}
    if(o.kind==='ineq'){ // paint solid on a spare layer, then lay it down see-through, so overlapping pieces don't show. Bent grids repeat addresses, so only each point's first address counts
      const box=bent?once:view4,N=fast?80:150,c=ink.getContext('2d'),run=G.own||G.sa&&G.sb?1:8;ink.width=cv.width;ink.height=cv.height;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle=c.strokeStyle=css(colour(r));c.lineWidth=1;
      let n=0;c.beginPath();for(const p of o.parts)for(const s of memo('a'+N+run+p.key+box,()=>area(p.F,...box,N,run))){const q=s.map(v=>f(...v));if(q.some(v=>!v[4]||v[3]!==q[0][3]||!isFinite(v[0]+v[1])))continue;const at=q.map(px);if(!seen(at)||bent&&G.own&&face(at)<0)continue;
        at.forEach((v,i)=>i?c.lineTo(...v):c.moveTo(...v));c.closePath();if(++n%25===0){c.fill();c.stroke();c.beginPath()}}
      c.fill();c.stroke();ctx.globalAlpha=.2;ctx.drawImage(ink,0,0,W,H);ctx.globalAlpha=1}
    if(o.kind==='path'&&o.parts[0].fill){ctx.fillStyle=css(colour(r));ctx.globalAlpha=.2;for(const l of flatPaths(o.parts[0].paths,f,bent?fine(o.parts[0].paths):1)){ctx.beginPath();trace(l.map(px));ctx.fill()}ctx.globalAlpha=1}}
  const line=(runs,col,w,al)=>{ctx.strokeStyle=col;ctx.lineWidth=w;ctx.globalAlpha=al;ctx.beginPath();for(const l of runs)trace(l.map(px));ctx.stroke();ctx.globalAlpha=1};
  if(opt.orig&&!flat_)for(let h=-m;h<=m;h++){const v=h*step;line([[[v,-far],[v,far]],[[-far,v],[far,v]]],css('--soft'),1,h?.18:.5)}
  const cx=css('--x'),cy=css('--y');
  const whole_=!!I||bends&&covers(P,G,rg),wide_=[G.xk,G.yk].map(k=>k?2/Math.abs(k):0),fade=Math.max(0,Math.min(1,2.4-Math.max(...wide_)/Math.min(hw,hh)/2)); // the far side of a loop fades away once the loop is much bigger than the view
  const real_=I?I.lines?ringLines(I.lines,px,S,W,H,view4,steps,{small:opt.small,deep:fast?2:4}):fieldLines(I,back,W,H,steps,{small:opt.small,fast}):gridLines(P,px,lineBox,step,M,{small:opt.small,deep:fast?2:4,view:[0,0,W,H],fold:!!G.own,own:!!G.own,loops,far_side:fade>0,extra:whole_||!fade?[0,0]:[wide_[1],wide_[0]],near:box}),glow=flat_?1:1.35;
  if(opt.grid){const real=real_;let bare=false;
    if(bends&&!G.own&&!whole_){ // no bent line gets to some places, so the plain grid shows there, rubbed out wherever the bent one reaches
      const c=ink.getContext('2d');ink.width=cv.width;ink.height=cv.height;c.setTransform(dpr,0,0,dpr,0,0);c.lineWidth=1;c.strokeStyle=css('--soft');
      for(const[s,al]of opt.small?[[step/2,.12],[step,.22]]:[[step,.3]]){c.globalAlpha=al;c.beginPath();for(let i=Math.ceil(view4[0]/s);i*s<=view4[1];i++){const x=px([i*s,0])[0];c.moveTo(x,0);c.lineTo(x,H)}for(let i=Math.ceil(view4[2]/s);i*s<=view4[3];i++){const y=px([0,i*s])[1];c.moveTo(0,y);c.lineTo(W,y)}c.stroke()}
      c.globalAlpha=1;c.globalCompositeOperation='destination-out';c.lineWidth=1.5;const B=[0,1].map(j=>loops[j]?rg[j]:[Math.max(lineBox[j][0],-3*M),Math.min(lineBox[j][1],3*M)]),K=90,f=(b,k)=>b[0]+(b[1]-b[0])*(1e-6+k/K*(1-2e-6)),row=j=>Array.from({length:K+1},(_,i)=>{const p=P(f(B[0],i),f(B[1],j));return p[4]&&isFinite(p[0]+p[1])?px(p):null});
      let last=row(0);for(let j=1;j<=K;j++){const next=row(j);for(let i=0;i<K;i++){const at=[last[i],last[i+1],next[i+1],next[i]];if(!at.every(Boolean)||!seen(at))continue;c.beginPath();at.forEach((v,n)=>n?c.lineTo(...v):c.moveTo(...v));c.closePath();c.fill();c.stroke()}last=next}
      c.globalCompositeOperation='source-over';ctx.drawImage(ink,0,0,W,H);const t=document.createElement('canvas');t.width=24;t.height=16;const q=t.getContext('2d');q.drawImage(ink,0,0,24,16);bare=q.getImageData(0,0,24,16).data.some((v,i)=>i%4===3&&v>8)}
    $('ghost').hidden=!bare;
    for(const[rank,al]of[[6,.16],[5,.18],[4,.2],[3,.2],[2,.45],[1,.65]])for(const j of[0,1]){ctx.strokeStyle=j?cx:cy;ctx.lineWidth=1;ctx.globalAlpha=Math.min(1,al*glow);ctx.beginPath();for(const l of real)if(l.rank===rank&&l.j===j&&!l.axis&&!l.back)trace(l.pts);ctx.stroke();ctx.globalAlpha=al*(I?.45:.5*fade);ctx.beginPath();for(const l of real)if(l.rank===rank&&l.j===j&&!l.axis&&l.back)trace(l.pts);ctx.stroke()}
    ctx.lineWidth=2.2;for(const j of[0,1])for(const back of[false,true]){ctx.globalAlpha=back&&I?.4:1;ctx.strokeStyle=j?cx:cy;ctx.beginPath();for(const l of real)if(l.axis&&l.j===j&&!!l.back===back)trace(l.pts);ctx.stroke()}ctx.globalAlpha=1}else $('ghost').hidden=true;
  const stroke=(L,w,al,dash=[])=>{ctx.lineWidth=w;ctx.setLineDash(dash.map(d=>d*w/3));for(const far of[false,true]){ctx.globalAlpha=al*(far?.35:1);ctx.beginPath();for(const l of L)if(!!l.far===far)trace(l);ctx.stroke()}ctx.setLineDash([]);ctx.globalAlpha=1};
  const halves=l=>{if(!P.two||!l.length)return[l];const o=[];let run=[],was;for(const p of l){const f=!P.front(...back(p));run.push(p);if(was!==undefined&&f!==was){run.far=was;o.push(run);run=[p]}was=f}run.far=was;o.push(run);return o}; // the repeated half of a shape is drawn fainter
  const chains=(p,box,n)=>memo('c'+n+p.key+box,()=>chain(contour(p.F,...box,n)));
  const lines=(r,o,p,bent)=>{const f=bent?P:id;if(p.paths)return flatPaths(p.paths,f,bent&&!o.short?fine(p.paths):1).filter(l=>!bent||p.paths.length<10||l.every(q=>q[4])).map(l=>l.map(px));if(o.f)return(bent&&P.other?[P,P.other]:[f]).flatMap((f,i)=>traces(p,span(r,o)[0],f,1500).map(l=>Object.assign(l.map(px),{far:i>0})));const one=o.kind==='ineq',box=bent?one?once:wide:view4,out=[];
    const N=p.raw?fast?110:260:bent?360:300,L=[...chains(p,box,N)];if(p.alts)for(const[n,F]of p.alts.entries())L.push(...memo('n'+n+'/'+N+p.key+box,()=>{let lo=false,hi=false,new_=false;for(let i=0;i<=36;i++)for(let j=0;j<=24;j++){const X=box[0]+(box[1]-box[0])*(i+.31)/37,Y=box[2]+(box[3]-box[2])*(j+.37)/25,v=F(X,Y),w=p.F(X,Y);if(v<0)lo=true;if(v>0)hi=true;if(!(Math.abs(v-w)<=1e-9*(1+Math.abs(v))))new_=true}return lo&&hi&&new_?chain(contour(F,...box,fast?90:200)):[]}));
    for(const l of L){let run=[],side;for(const v of l){const q=f(...v);if(run.length&&q[3]!==side){out.push(run);run=[]}side=q[3];if(one&&!q[4]||!isFinite(q[0]+q[1])){if(run.length)out.push(run);run=[];continue}run.push(px(q))}out.push(run)}return p.raw?out.flatMap(halves):out};
  for(const{r,o,real,live}of rows_){const col=css(colour(r)),bent=r.keep&&!flat_&&!real,f=bent?P:id;ctx.strokeStyle=ctx.fillStyle=col;const mine=[];if(o.kind==='heat')continue;
    if(o.at){marks.push([f(...o.at),nm(+o.value.toFixed(2))+(o.unit||''),col,true]);continue}
    if(o.kind==='table'){for(const s of o.sets){if(r.join)stroke(flatPaths([s],f,bent?16:1).map(l=>l.map(px)),2,1);for(const q of s)marks.push([f(...q),'',col,false])}if(r.label&&o.sets[0]?.[0])marks.push([f(...o.sets[0][0]),r.label,col,false]);continue}
    if(o.kind==='point'){const at_=bent?spotOn(P,r):f;for(const q of point2(o,r)){const s=at_(...q);if(r.trail&&q.length){const l=trails.get(r.id)||[],w=l.at(-1);if(!w||Math.hypot(w[0]-s[0],w[1]-s[1])>1e-9)l.push([s[0],s[1]]);if(l.length>3000)l.shift();trails.set(r.id,l);ctx.globalAlpha=.45;ctx.beginPath();for(const v of l){const p=px(v);if(isFinite(p[0]+p[1])){ctx.moveTo(p[0]+2.5,p[1]);ctx.arc(p[0],p[1],2.5,0,7)}}ctx.fill();ctx.globalAlpha=1}marks.push([s,r.label||o.name,col]);mine.push(1)}live?note(r,live):empty(r,!mine.length);continue}
    for(const p of o.parts){if((bent||real)&&r.id===active&&!o.short)stroke(lines(r,o,p.raw||p,false),1.4,.6);const L=lines(r,o,p,bent);stroke(L,o.short&&L.length>9?1.4:r.width,1,o.strict&&r.style==='solid'?DASH.dashed:DASH[r.style]);for(const l of L)mine.push(l);
      if(o.arrow&&L[0]){const l=L[0],e=l.at(-1),b=l.at(-Math.min(l.length,12)),w=Math.atan2(e[1]-b[1],e[0]-b[0]);ctx.beginPath();for(const t of[0,2.6,-2.6])ctx.lineTo(e[0]+(t?13*Math.cos(w+t):0),e[1]+(t?13*Math.sin(w+t):0));ctx.fill()}}
    empty(r,!mine.some(l=>l.some(([X,Y])=>X>=0&&Y>=0&&X<=W&&Y<=H)));traced.set(r.id,mine);if(!(o.short&&mine.length>9))all.push(mine);
    if(r.label||o.name){const l=mine.reduce((a,b)=>b.length>a.length?b:a,[]),q=l.filter(([X,Y])=>X>40&&Y>40&&X<W-40&&Y<H-40),e=q[Math.floor(q.length*.8)];if(e)marks.push([[(e[0]-W/2)/S+view.x,(H/2-e[1]+16)/S+view.y],r.label||o.name,col,true])}}
  for(const p of picks)marks.push([[p.real[0],p.real[1]],'',css('--ink')]);
  say(tool!=='move'?hint():Math.abs(P.det)<.02?'x and y point along the same line, so this grid is squashed flat.':'');
  labels(P,px,steps,rg,['x','y'],marks,I?.per);
  for(const h of grips()){const[X,Y]=px(h.p);ctx.lineWidth=2.5;ctx.strokeStyle=css(h.col);ctx.fillStyle=css('--bg');ctx.beginPath();h.round?ctx.arc(X,Y,7,0,7):ctx.rect(X-6,Y-6,12,12);ctx.fill();ctx.stroke()}
  settled=false;dots=[];if(rows[2].some(r=>r.study))clearTimeout(facts_),facts_=setTimeout(extras,300);clearTimeout(calm);calm=setTimeout(()=>{ // finer shading and marked points once things stop moving
    if(fast){fast=false;later();return}settled=true;
    ctx.lineWidth=2;const place_=(p,col)=>{if(!(p[0]>0&&p[1]>0&&p[0]<W&&p[1]<H))return false;ctx.strokeStyle=css('--bg');ctx.fillStyle=col;ctx.beginPath();ctx.arc(p[0],p[1],4.5,0,7);ctx.fill();ctx.stroke();return true};
    for(const{r,o,real}of rows_)if(o.kind==='eq'){const bent=r.keep&&!flat_&&!real,f=bent?P:id,box=bent?wide:view4;ctx.fillStyle=css(colour(r));for(const p of o.parts)for(const v of memo('t'+p.key+box,()=>touches(p.F,...box))){const q=px(f(...v)),lone=!traced.get(r.id)?.length;if(isFinite(q[0]+q[1])){if(lone)empty(r,false);ctx.beginPath();ctx.arc(q[0],q[1],lone?5:r.width/2,0,7);ctx.fill()}}}
    if(!opt.marks)return;
    const ax=I?[1,0].map(j=>real_.filter(l=>l.axis&&l.j===j).map(l=>l.pts)):[t=>P(t,0),t=>P(0,t)].map((f,j)=>trail(f,rg[j],600).map(l=>l.map(px))),near=L=>L.filter(l=>l.length>1),sets=[...all.map(near),...ax],found=[];
    for(let i=0;i<all.length;i++)for(let j=i+1;j<sets.length&&found.length<80;j++)found.push(...crossings(sets[i],sets[j]));
    if(found.length<80)for(const p of found)if(place_(p,css('--soft')))dots.push({p,real:back(p),P,rg});
    for(const{r,o}of rows_)if(o.kind==='eq'||o.kind==='curve'){const bent=r.keep&&!flat_;for(const f of bent?P.other?[P,P.other]:[P]:[id])for(const p of o.parts.map(p=>p.raw||p).slice(0,20))for(const[v,t]of few(memo('p'+p.key+(o.f?span(r,o):bent?wide:view4),()=>turns(p,o.f?span(r,o)[0]:null,o.f?null:chains(p,bent?wide:view4,bent?360:300))))){const q=px(f(...v));if(place_(q,css(colour(r))))dots.push({p:q,real:back(q),P,rg,text:`${t} (${v.map(n=>+n.toFixed(2)+0).join(', ')})`})}}
  },fast?90:160)}
const trails=new Map();
const back=([X,Y])=>{const v=views[2],S=Math.min(W,H)/v.w;return[(X-W/2)/S+v.x,(H/2-Y)/S+v.y]};
const few=l=>l.length<40?l:[];
function turns(p,range,L){ // peaks and dips, sharpened from the drawn curve
  const out=[],add_=(v,t)=>{if(out.length<40&&v.every(isFinite)&&!out.some(([q])=>Math.hypot(q[0]-v[0],q[1]-v[1])<1e-3))out.push([v,t])};
  if(range){const[a,b]=range,n=800,y=t=>p.ok(t)?p.fn[1](t):NaN,h=(b-a)/n;for(let i=1;i<n;i++){const t=a+h*i,l=y(t-h),c=y(t),r=y(t+h);if(!((c>l&&c>=r)||(c<l&&c<=r)))continue;const s=c>l?-1:1;let lo=t-h,hi=t+h;for(let k=0;k<44;k++){const u=lo+(hi-lo)*.382,w=lo+(hi-lo)*.618;s*y(u)<s*y(w)?hi=w:lo=u}const m=(lo+hi)/2;add_([p.fn[0](m),y(m)],s<0?'peak':'dip')}return out}
  for(const l of L)for(let i=2;i<l.length-2;i++){const c=l[i][1],a=l[i-1][1],b=l[i+1][1],up=c>=a&&c>=b&&c>l[i-2][1]&&c>l[i+2][1],dn=c<=a&&c<=b&&c<l[i-2][1]&&c<l[i+2][1];if(!up&&!dn)continue;
    let[x,y]=l[i];const h=1e-4,F=p.F;for(let k=0;k<12;k++){const f=F(x,y),fx=(F(x+h,y)-F(x-h,y))/2/h,fy=(F(x,y+h)-F(x,y-h))/2/h,xx=(F(x+h,y)-2*f+F(x-h,y))/h/h,xy=(F(x+h,y+h)-F(x+h,y-h)-F(x-h,y+h)+F(x-h,y-h))/4/h/h,D=fx*xy-fy*xx;if(!D||!isFinite(D))break;x-=(f*xy-fy*fx)/D;y-=(fx*fx-xx*f)/D}
    if(Math.hypot(x-l[i][0],y-l[i][1])<.2&&Math.abs(F(x,y))<1e-6)add_([x,y],up?'peak':'dip')}
  return out}
function point(e){ // read out the nearest marked point, or the curve under the pointer
  const r=cv.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top,t=$('tip');if(dim===3){t.hidden=true;return}
  const near=(l,f)=>l.reduce((b,q)=>{const p=f(q),d=Math.hypot(p[0]-X,p[1]-Y);return d<b[0]?[d,q]:b},[16,null])[1],show_=(p,s)=>{t.textContent=s;t.style.left=p[0]+'px';t.style.top=p[1]+'px';t.hidden=false},where=(P,q,rg)=>{const a=address(P,q,rg.slice(0,2));return a?`(${a.map(v=>+v.toFixed(2)+0).join(', ')})`:'no address'};
  const h=grips().map(h=>({...h,p:pxOf(h.p)})).find(h=>Math.hypot(h.p[0]-X,h.p[1]-Y)<12);if(h){show_(h.p,h.name);return}
  const d=near(dots,q=>q.p);if(d){show_(d.p,d.text??=where(d.P,d.real,d.rg));return}
  const c=near([...traced.values()].flatMap(L=>L.length>60?[]:L.flat()),q=>q);if(!c){t.hidden=true;return}const G=now();show_(c,where(place(G,A.env),back(c),ranges(G,views[2].w*2)))}
