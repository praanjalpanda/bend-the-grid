// ---------- drawings: the equation of a pen line, painted squares, the rubber, and the Game of Life ----------
const fits_=new Map();
function found(r,exactly=false){ // the equation of a drawing, worked out once
  const sig=JSON.stringify([exactly,r.pts.length,r.pts.reduce((n,l)=>n+l.length,0),r.pts.at(-1)?.at(-1)]);const was=fits_.get(r.id+'/'+exactly);if(was?.sig===sig)return was.fit;const fit=go_(()=>sketchFit(r.pts,exactly))||[];if(fits_.size>200)fits_.clear();fits_.set(r.id+'/'+exactly,{sig,fit});return fit}
const penBox=r=>{const l=found(r);if(!l.length)return'<p>Draw a longer line to get its equation.</p>';const free=l.some(q=>q.free);return`<p>${free?'No simple shape fits, so this curve traces it:':`This looks like ${l.map(q=>q.name).join(', and ')}:`}</p>${l.map(q=>`<div class="m">${pretty(q.text)}${q.lo?` <span class="note">t from ${pretty(q.lo)} to ${pretty(q.hi)}</span>`:''}</div>`).join('')}<div class="list"><button data-use="1">Use this equation</button><button data-use="2">Trace it exactly</button></div>`};
function useDrawing(r,exactly){const l=found(r,exactly),at=rows[dim].indexOf(r);if(!l.length)return;rows[dim].splice(at,1,...l.map(q=>mk(toTex(q.text),{keep:r.keep,col:r.col,tint:r.tint,width:r.width,...(q.lo?{lo:q.lo,hi:q.hi,fixed:true}:{})})));active=rows[dim][at].id;drawRows();changed()}

const sizesNow=()=>drawnSteps.map(v=>+v.toPrecision(12)),ringSize=r=>{const P=place(now(),A.env);return r.keep&&!plain()&&P.inv?.per?P.inv.per.map((p,j)=>p?Math.round(p/r.s[j]):0):[0,0]};
const squares=r=>r.at.map(c=>{const[x,y]=c.split(',').map(Number),[a,b]=r.s;return[[x*a,y*b,0],[(x+1)*a,y*b,0],[(x+1)*a,(y+1)*b,0],[x*a,(y+1)*b,0],[x*a,y*b,0]]});
const cellsBox=r=>{const t=cellsText(r.at,r.s);return`<p>${r.at.length} square${r.at.length===1?'':'s'}</p>${r.at.length&&t.boxes<=6?`<div class="m">${pretty(t.text)}</div>`:''}<div class="list">${r.at.length&&t.boxes<=40?'<button data-cellseq="1">Use as an inequality</button>':''}<button data-life="1">${lives.has(r.id)?'Stop':'Play Game of Life'}</button><button data-lifestep="1">One step</button></div>`};
const lives=new Map(),stopLife=id=>{clearInterval(lives.get(id));lives.delete(id)};
function stepLife(r){const next=lifeStep(r.at,ringSize(r)),same=next.length===r.at.length&&next.every(c=>r.at.includes(c));r.at=next;if(same||!next.length)stopLife(r.id);changed();return!same}
function toggleLife(r){if(lives.has(r.id))stopLife(r.id);else lives.set(r.id,setInterval(()=>{if(!rows[2].includes(r)||dim!==2)return stopLife(r.id);if(!document.hidden)stepLife(r)},260));extras()}
function paintAt(e,first){ // fill the squares under the pointer. Starting on a filled one empties them instead
  const h=hold.paint,q=local(back(spot(e)),h.keep);if(!q)return;const[a,b]=h.r?.s||(h.s??=sizesNow()),c=[Math.floor(q[0]/a),Math.floor(q[1]/b)];
  if(first){h.r=rows[2].findLast(r=>r.type==='cells'&&!r.hide&&r.keep===h.keep&&(r.id===active||r===rows[2].at(-1)))||null;const s=h.r?.s;if(s){c[0]=Math.floor(q[0]/s[0]);c[1]=Math.floor(q[1]/s[1])}h.rub=!!h.r?.at.includes(c.join());h.r??=insert(null,'',{type:'cells',at:[],s:h.s??sizesNow(),keep:h.keep,quiet:true})}
  const set=new Set(h.r.at),from=h.last&&Math.hypot(h.last[0]-c[0],h.last[1]-c[1])<40?h.last:c,n=Math.max(1,Math.abs(c[0]-from[0]),Math.abs(c[1]-from[1]));for(let i=0;i<=n;i++){const k=from.map((v,j)=>Math.round(v+(c[j]-v)*i/n)).join();h.rub?set.delete(k):set.size<4000&&set.add(k)}h.last=c;h.r.at=[...set];changed()}
function rubAt(e){ // take away pen lines and painted squares near the pointer
  const at=spot(e),P=place(now(),A.env),flat_=plain(),near=(q,keep)=>{const p=pxOf(keep&&!flat_?P(q[0],q[1]):q);return Math.hypot(p[0]-at[0],p[1]-at[1])<13};let hit=false;
  for(const r of[...rows[2]]){if(r.hide)continue;if(r.type==='pen'){const out=[];let cut=false;for(const l of r.pts){let run=[];for(const q of l)if(near(q,r.keep)){cut=true;if(run.length>1)out.push(run);run=[]}else run.push(q);if(run.length>1)out.push(run)}if(cut){hit=true;r.pts=out}}
    if(r.type==='cells'){const q=local(back(at),r.keep);if(q){const k=[Math.floor(q[0]/r.s[0]),Math.floor(q[1]/r.s[1])].join();if(r.at.includes(k)){r.at=r.at.filter(c=>c!==k);hit=true}}}}
  if(!hit)return;const left=rows[2].filter(r=>!(r.type==='pen'&&!r.pts.length||r.type==='cells'&&!r.at.length));if(left.length<rows[2].length){rows[2]=left.length?left:paint([mk()]);drawRows()}changed()}
