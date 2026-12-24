// ---------- drawing, shared ----------
const css=n=>{cv.style.color=n[0]==='-'?`var(${n})`:n;const c=getComputedStyle(cv).color;cv.style.color='';return c};
let W,H,dpr;
function size(c){const r=cv.getBoundingClientRect();dpr=devicePixelRatio||1;W=r.width;H=r.height;if(!W||!H)return;const a=Math.round(W*dpr),b=Math.round(H*dpr);if(c.width!==a||c.height!==b){c.width=a;c.height=b}return true}
const word=(v,turn)=>(turn?(t=>/pi|^-?\d+$/.test(t)?t.replace('pi','π'):String(+v.toPrecision(3)))(numeric(v)):Math.abs(v)>=1e7?String(+v.toPrecision(6)):String(+v.toPrecision(12))).replace(/^-/,'−').replace(/e\+/,'e');
function labels(P,px,steps,rg,axes,marks,turns_=[]){ // numbers along each axis, meeting points and foci, points and labels
  const ink=css('--ink'),used=[];ctx.font='600 13px "Hanken Grotesk",system-ui,sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.lineWidth=4;ctx.strokeStyle=css('--bg');ctx.lineJoin='round';
  const tag=(s,p,dx,dy,col,wide=13)=>{if(!p)return;const X=p[0]+dx,Y=p[1]+dy;if(!(X>8&&Y>8&&X<W-8&&Y<H-8)||used.some(u=>Math.abs(u[0]-X)<u[2]+wide&&Math.abs(u[1]-Y)<17))return;used.push([X,Y,wide]);ctx.strokeText(s,X,Y);ctx.fillStyle=col;ctx.fillText(s,X,Y)};
  for(const[p,name,col,bare]of marks){const q=px(p);if(!q)continue;if(!bare){ctx.fillStyle=col;ctx.beginPath();ctx.arc(q[0],q[1],bare===undefined?6:4.5,0,7);ctx.fill()}if(name)tag(name,q,bare?0:12,bare?0:-12,col,4+4*String(name).length)}
  for(const[a,p]of P.meet){const q=px(p);if(!q)continue;ctx.fillStyle=css(a?'--'+a:'--ink');ctx.beginPath();ctx.arc(q[0],q[1],4.5,0,7);ctx.fill()}
  const at=(j,v)=>{if(!v)return P(0,0,0);const q=[...P.rest];q[j]=v;return P(...q)},edge=dim===2&&plain(),fit=p=>p&&edge?[Math.max(20,Math.min(W-26,p[0])),Math.max(16,Math.min(H-20,p[1]))]:p; // on the plain grid the numbers stay at the edge when an axis is out of view
  if(opt.nums){const all=[];for(const j of axes.keys()){const st=steps[j],lo=Math.ceil(rg[j][0]/st-1e-9),hi=Math.floor(rg[j][1]/st+1e-9),mid=Math.max(lo,Math.min(hi,0));for(let n=Math.max(lo,mid-150);n<=Math.min(hi,mid+150);n++)if(n||!j)all.push([Math.abs(n-mid),j,n*st])}
    all.sort((a,b)=>a[0]-b[0]);for(const[,j,v]of all){const p=px(at(j,v)),t=word(v,turns_[j]);if(edge&&p&&(j?p[1]<16||p[1]>H-16:p[0]<20||p[0]>W-20))continue;tag(t,fit(p),v?(j?-8-2.6*t.length:0):-11,j?0:13,v?css('--'+axes[j]):ink,4+3.6*t.length)}}
  for(const[j,a]of axes.entries()){const n=opt['n'+a]||a;tag(n,px(at(j,Math.min(rg[j][1],steps[j]*1.45))),j?8+4*n.length:0,j?0:-13,css('--'+a),4+4*n.length)}}
const store=new Map(),memo=(k,f)=>{if(store.has(k))return store.get(k);if(store.size>120)store.clear();const v=f();store.set(k,v);return v};
const say=t=>{$('msg').textContent=t},empty=(r,on)=>{note(r,on?'Nothing to see in this view.':ui.get(r.id)?.why||'')},note=(r,t)=>{const n=ui.get(r.id)?.ex.querySelector('.none');if(n&&n.textContent!==t)n.textContent=t};
const span=(r,o)=>o.range||[[r.lo,r.hi],[r.lo2,r.hi2]].slice(0,Object.keys(o.slot).length).map(p=>p.map(s=>evalText(s,A.env)));
function traces(p,[a,b],f,n){ // a parametric curve as unbroken runs of real points
  const out=[];let run=[],side;const end=()=>{if(run.length>1)out.push(run);run=[]};
  for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,q=p.fn.map(k=>k(t));if(!p.ok(t)||!q.every(isFinite)){end();continue}const s=f(...q);if(!s.slice(0,3).every(v=>v===undefined||isFinite(v))||run.length&&s[3]!==side)end();side=s[3];run.push(s)}end();return out}
function trail(f,[a,b],n){ // a grid line, cut exactly where it stops having a first address
  const out=[];let run=[],was=null;const ok=p=>p[4]&&isFinite(p[0]+p[1]+p[2]),end=()=>{if(run.length>1)out.push(run);run=[]};
  const edge=(g,u)=>{let p;for(let k=0;k<14;k++){const m=(g+u)/2,q=f(m);ok(q)?(g=m,p=q):u=m}return p};
  for(let i=0;i<=n;i++){const t=a+(b-a)*i/n,p=f(t),good=ok(p);if(good){if(was&&!was.good){const e=edge(t,was.t);if(e)run.push(e)}if(run.length&&run.at(-1)[3]!==p[3])end();run.push(p)}else if(was?.good){const e=edge(was.t,t);if(e&&run.at(-1)?.[3]===e[3])run.push(e);end()}was={t,good}}end();return out}
const flatPaths=(ps,f,cut)=>ps.map(l=>{const o=[];l.forEach((p,i)=>{if(i)for(let k=1;k<cut;k++)o.push(f(...l[i-1].map((v,j)=>v+((p[j]??0)-v)*k/cut)));o.push(f(p[0],p[1],p[2]??0))});return o});
const fine=ps=>Math.max(4,Math.min(200,Math.round(6000/ps.reduce((n,l)=>n+l.length,0)))); // short steps along each edge, fewer when there are many edges
const DASH={solid:[],dashed:[9,7],dotted:[1,7]},point2=(o,r,m)=>o.parts.flatMap(p=>p.ok()?[p.fn.map(f=>f())]:[]);

// ---------- pictures on the graph ----------
const loaded=new Map(),picture=src=>{let i=loaded.get(src);if(!i){i=new Image();i.onload=later;i.src=src;if(loaded.size>30)loaded.clear();loaded.set(src,i)}return i.complete&&i.naturalWidth?i:null};
function drawImage_(r,P,px){ // straight, or bent with the grid as many small triangles
  const im=picture(r.src);if(!im)return;const w=im.naturalWidth,h=im.naturalHeight,wide=r.iw,tall=r.iw*h/w,at=(u,v)=>[r.ix+(u-.5)*wide,r.iy-(v-.5)*tall];ctx.globalAlpha=.92;
  if(!P){const a=px(at(0,0)),b=px(at(1,1));ctx.drawImage(im,a[0],a[1],b[0]-a[0],b[1]-a[1]);ctx.globalAlpha=1;return}
  const N=fast?14:30,row=j=>Array.from({length:N+1},(_,i)=>{const p=P(...at(i/N,j/N));return p[4]&&isFinite(p[0]+p[1])?[...px(p),p[3]]:null}),tri=(a,b,c,s)=>{ // s: the matching corners in the picture
    if(!a||!b||!c||a[2]!==b[2]||a[2]!==c[2]||[a,b,c].every(p=>p[0]<0)||[a,b,c].every(p=>p[0]>W)||[a,b,c].every(p=>p[1]<0)||[a,b,c].every(p=>p[1]>H))return;const[x0,y0,x1,y1,x2,y2]=s,D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0),m=(i)=>[((b[i]-a[i])*(y2-y0)-(c[i]-a[i])*(y1-y0))/D,((c[i]-a[i])*(x1-x0)-(b[i]-a[i])*(x2-x0))/D],[A1,C1]=m(0),[B1,D1]=m(1),mx=(a[0]+b[0]+c[0])/3,my=(a[1]+b[1]+c[1])/3;
    ctx.save();ctx.beginPath();for(const p of[a,b,c]){const d=Math.hypot(p[0]-mx,p[1]-my)||1;ctx.lineTo(p[0]+(p[0]-mx)/d*.7,p[1]+(p[1]-my)/d*.7)}ctx.closePath();ctx.clip();ctx.transform(A1,B1,C1,D1,a[0]-A1*x0-C1*y0,a[1]-B1*x0-D1*y0);ctx.drawImage(im,0,0);ctx.restore()};
  let last=row(0);for(let j=0;j<N;j++){const next=row(j+1);for(let i=0;i<N;i++){const X=i*w/N,Y=j*h/N,U=X+w/N,V=Y+h/N;tri(last[i],last[i+1],next[i+1],[X,Y,U,Y,U,V]);tri(last[i],next[i+1],next[i],[X,Y,U,V,X,V])}last=next}ctx.globalAlpha=1}
function imageUI(u,r){const sig=[r.ix,r.iy,r.iw,r.keep].join();if(u.sig===sig)return;u.sig=sig;const box=(k,l)=>`<label>${l} <input type="text" data-k="${k}" value="${+(+r[k]).toPrecision(5)}"></label>`;u.ex.innerHTML=`<p>${box('ix','Centre x')} ${box('iy','y')} ${box('iw','Width')}</p><div class="keep" role="group" aria-label="When the grid changes"><button data-keep="1" aria-pressed="${r.keep}">Bend with the grid</button><button data-keep="0" aria-pressed="${!r.keep}">Keep it straight</button></div>`}
function addImage(file){if(!file)return;const url=URL.createObjectURL(file),im=new Image();im.onerror=()=>{URL.revokeObjectURL(url);say('I couldn’t read that picture.')};im.onload=()=>{URL.revokeObjectURL(url);let src='';for(let most=900;most>100&&(!src||src.length>280000);most*=.75){const k=Math.min(1,most/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));c.getContext('2d').drawImage(im,0,0,c.width,c.height);src=c.toDataURL('image/webp',.85)}
  const v=views[2];insert(null,'',{type:'image',src,ix:+v.x.toPrecision(4),iy:+v.y.toPrecision(4),iw:+(v.w/2).toPrecision(3),quiet:true})};im.src=url}
