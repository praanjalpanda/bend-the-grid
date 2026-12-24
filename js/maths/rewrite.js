// ---------- 3. Rewrite the equation for the grid ----------
// A sum is a Map of terms {c: number, m: {atom: power}}. Atoms are letters or functions of other sums.
const atoms={},SIZE={terms:60,shown:16};
const key=m=>Object.keys(m).sort().map(a=>a+'^'+m[a]).join('*');
const sum=ts=>{const r=new Map();for(const t of ts){const k=key(t.m),o=r.get(k);r.set(k,{c:t.c+(o?o.c:0),m:t.m})}for(const[k,t]of r)if(Math.abs(t.c)<1e-10)r.delete(k);if(r.size>SIZE.terms)throw Error('long');return r};
const num=c=>sum([{c,m:{}}]),letter=a=>sum([{c:1,m:{[a]:1}}]);
const add=(...p)=>sum(p.flatMap(q=>[...q.values()])),scale=(p,c)=>sum([...p.values()].map(t=>({c:t.c*c,m:t.m})));
const constOf=p=>p.size===0?0:p.size===1&&p.has('')?p.get('').c:null;
function mul(p,q){const ts=[],back=[];
  for(const a of p.values())for(const b of q.values()){const m={...a.m};for(const k in b.m){m[k]=(m[k]||0)+b.m[k];if(!m[k])delete m[k]}
    const r=Object.keys(m).find(k=>atoms[k]?.fn==='sqrt'&&m[k]>=2&&Number.isInteger(m[k]));if(r){m[r]-=2;if(!m[r])delete m[r];back.push(mul(sum([{c:a.c*b.c,m}]),atoms[r].arg));continue} // sqrt(a)^2 = a
    const s=Object.keys(m).find(k=>(atoms[k]?.fn==='sin'||atoms[k]?.fn==='sinh')&&m[k]>=2&&Number.isInteger(m[k]));
    if(s){m[s]-=2;if(!m[s])delete m[s];const h=atoms[s].fn==='sinh',q=fn(h?'cosh':'cos',atoms[s].arg);back.push(mul(sum([{c:a.c*b.c,m}]),h?add(mul(q,q),num(-1)):add(num(1),scale(mul(q,q),-1))))} // sin^2 = 1 - cos^2, sinh^2 = cosh^2 - 1
    else ts.push({c:a.c*b.c,m})}
  return add(sum(ts),...back)}
function fn(f,arg,arg2){const c=constOf(arg);if(c!==null&&!arg2&&f!=='pow')return num(FN[f](c));if(FN2[f]&&c!==null&&constOf(arg2)!==null)return num(FN2[f](c,constOf(arg2)));
  if(['sin','cos','tan','abs','sinh','cosh','tanh','asin','atan'].includes(f)&&ordered(arg)[0].c<0){const r=fn(f,scale(arg,-1));return['cos','abs','cosh'].includes(f)?r:scale(r,-1)}
  const k=f+'('+show(arg,12)+(arg2?','+show(arg2,12):'')+')';atoms[k]={fn:f,arg,arg2};return letter(k)}
function shape(f,text){const k=text(12);atoms[k]={fn:f,text};return letter(k)} // integrals, sums and pieces keep their own layout
function power(p,n){const c=constOf(p);if(c!==null)return num(c**n);
  if(Number.isInteger(n)){
    if(n>=0){let r=num(1);for(let i=0;i<n;i++)r=mul(r,p);return r}
    if(p.size===1){const t=[...p.values()][0],m={};for(const k in t.m)m[k]=t.m[k]*n;return sum([{c:t.c**n,m}])}}
  const k=[...fn('pow',p).values()][0].m;return sum([{c:1,m:{[Object.keys(k)[0]]:n}}])}
function symb(a,env){
  if(a[0]==='n')return num(a[1]);if(a[0]==='v')return env[a[1]];
  if(a[0]==='f')return fn(a[1],symb(a[2],env));if(a[0]==='f2')return fn(a[1],symb(a[2],env),symb(a[3],env));
  if(a[0]==='fn'){const q=a.slice(2).map(b=>symb(b,env));if(q.every(b=>constOf(b)!==null))return num(FNN[a[1]][2](...q.map(constOf)));return shape(a[1],d=>`${a[1]}(${q.map(b=>show(b,d)).join(', ')})`)}
  if(['slope','for','lf','at','tup','cmp','list','range','stat','co'].includes(a[0]))throw Error('long');
  if(['int','sum','prod'].includes(a[0])){const body=symb(a[2],{...env,[a[1]]:letter(a[1])}),lo=symb(a[3],env),hi=symb(a[4],env);return shape(a[0],d=>`${a[0]}(${show(body,d)}, ${a[1]}, ${show(lo,d)}, ${show(hi,d)})`)}
  if(a[0]==='pw'){const ps=a.slice(2).map(([k,e])=>[k[1].slice(1),k.slice(2).map(q=>symb(q,env)),symb(e,env)]),other=Number.isNaN(a[1][1])?null:symb(a[1],env);return shape('pw',d=>`{${ps.map(([ops,s,e])=>s.map(q=>show(q,d)).reduce((o,q,i)=>o+' '+ops[i-1]+' '+q)+': '+show(e,d)).join(', ')}${other?', '+show(other,d):''}}`)}
  if(a[0]==='+')return add(symb(a[1],env),symb(a[2],env));if(a[0]==='*')return mul(symb(a[1],env),symb(a[2],env));
  const b=symb(a[2],env),n=constOf(b);if(n!==null)return power(symb(a[1],env),n);
  return a[1][0]==='n'&&a[1][1]===Math.E?fn('exp',b):fn('xpow',symb(a[1],env),b)}
const DENS=new Set();
function symGrid(g,x,y,z=num(0),vals={}){const M=moreSteps(g);if(!M)return symGrid0(g,x,y,z,vals);const on=(l,q)=>l.map(a=>symb(a,{x:q[0],y:q[1],z:q[2]}));let q=[x,y,z];if(M.early)q=on(M.early[0],q);q=symGrid0(withoutMore(g),...q,vals);for(const s of M.late)q=on(s.f,q);return q}
function symGrid0(g,x,y,z=num(0),vals={}){if(joinOf(g))throw Error('long');if(g.mid){const{C,A}=middle(g,vals);return symGrid0(bare(g),add(x,num(A[0])),add(y,num(A[1])),z&&add(z,num(A[2])),vals).map((p,i)=>add(p,num(-C[i])))}let q=symAxes(g,x,y,z);
  for(const w of warps(g)){const env={x:q[0],y:q[1],z:q[2]};for(const v of letters(['',...w.f]))env[v]??=letter(v);q=w.f.map(a=>symb(a,env))}
  for(const p of q)for(const t of p.values())for(const k in t.m)if(t.m[k]<0&&atoms[k]?.fn==='pow')DENS.add(k);
  return q}
function symAxes(g,x,y,z){ // same steps as axes(), but on sums
  if('xyz'.split('').some(a=>g[a+'c']||g[a+'t']))throw Error('long');const Q=rings(g);if(Q){if(!Q.forward)throw Error('long');return[...Q.forward.map(t=>symb(ast(t),{x,y})),symb(ast(g.zs?`(e^(${lit(g.zs)}z)-1)/${lit(g.zs)}`:'z'),{z})]}
  const F=frame(g),one=num(1),less=(m,p)=>add(one,scale(p,-m));
  const inv=d=>{if(constOf(d)!==null)return num(1/constOf(d));return power(d,-1)};
  const sp=(s,p)=>s?scale(add(fn('exp',scale(p,s)),num(-1)),1/s):p,ar=(k,p)=>k?[scale(fn('sin',scale(p,k)),1/k),scale(add(one,scale(fn('cos',scale(p,k)),-1)),1/k)]:[p,num(0)];
  const u=sp(g.xs,x),v=sp(g.ys,y),w=sp(g.zs,z),a=ar(g.xk,u),b=ar(g.yk,v),c=ar(g.zk,w);
  const i1=inv(add(one,scale(mul(v,w),-g.yn*g.zm))),hy=mul(less(g.zm,w),i1),hz=mul(less(g.yn,v),i1);
  const y0=mul(v,hy),y1=scale(mul(c[1],hz),F.zy),z0=mul(w,hz),z1=scale(mul(b[1],hy),F.yz),Y=add(y0,y1),Z=add(z0,z1);
  const i2=inv(add(one,scale(mul(u,add(scale(y0,g.xm),scale(y1,g.xn))),-g.ym))),i3=inv(add(one,scale(mul(u,add(scale(z0,g.xn),scale(z1,g.xm))),-g.zn)));
  const A=mul(mul(less(g.ym,Y),less(g.zn,Z)),mul(i2,i3)),B=mul(mul(less(g.xm,u),i2),hy),C=mul(mul(less(g.xn,u),i3),hz);
  return[0,1,2].map(i=>add(...[[a,F.x,A],[b,F.y,B],[c,F.z,C]].map(([p,f,s])=>mul(add(scale(p[0],f.e[i]),scale(p[1],f.n[i])),s))))}
function clear(L,R){ // multiply both sides by the grid's own denominators
  for(const k of DENS){let n=0;for(const p of[L,R])for(const t of p.values())n=Math.max(n,-(t.m[k]||0));if(!n||!Number.isInteger(n))continue;
    const f=p=>add(...[...p.values()].map(t=>{const m={...t.m},e=n+(m[k]||0);delete m[k];return mul(sum([{c:t.c,m}]),power(atoms[k].arg,e))}));L=f(L);R=f(R)}
  return[L,R]}
const isFn=t=>Object.keys(t.m).filter(k=>atoms[k]).length,deg=t=>Object.values(t.m).reduce((a,b)=>a+b,0);
const ordered=p=>[...p.values()].sort((a,b)=>!Object.keys(a.m).length-!Object.keys(b.m).length||isFn(a)-isFn(b)||deg(b)-deg(a)||(b.m.x||0)-(a.m.x||0)||(key(a.m)<key(b.m)?-1:1));
function show(p,d=4){ // sum -> text that tree() can read back
  let ts=ordered(p);const top=Math.max(...ts.map(t=>Math.abs(t.c)));ts=ts.filter(t=>Math.abs(t.c)>top*1e-12);if(!ts.length)return'0';
  const one=(k,n)=>{const a=atoms[k],q=[2,3,4,5,6,7,8,9].find(q=>Math.abs(n*q-Math.round(n*q))<1e-12*q),w=n===1?'':'^'+(Number.isInteger(n)?n<0?`(${n})`:n:q?`(${Math.round(n*q)}/${q})`:n<0?`(${n})`:+n.toPrecision(d));if(!a)return k+w; // 2/3 stays 2/3, as a rounded power is a different curve
    if(a.text)return` ${n===1?a.text(d):`(${a.text(d)})${w}`} `;if(a.fn==='exp')return` e^(${show(scale(a.arg,n),d)}) `;
    if(a.fn==='xpow')return` ((${show(a.arg,d)})^(${show(a.arg2,d)}))${w} `;
    if(a.fn==='pow')return n===.5?` sqrt(${show(a.arg,d)}) `:` (${show(a.arg,d)})${w} `;
    return` ${a.fn}(${show(a.arg,d)}${a.arg2?', '+show(a.arg2,d):''})${w} `};
  return ts.map((t,i)=>{let c=+Math.abs(t.c).toPrecision(d);if(c<1e-6)c=c.toFixed(16).replace(/0+$/,'');const ks=Object.keys(t.m).sort((a,b)=>!!atoms[a]-!!atoms[b]||(a<b?-1:1));
    const up=ks.filter(k=>t.m[k]>0||atoms[k]?.fn==='exp').map(k=>one(k,t.m[k])).join('').trim(),dn=ks.filter(k=>t.m[k]<0&&atoms[k]?.fn!=='exp').map(k=>one(k,-t.m[k])).join('').trim();
    const n=(c===1&&up?'':c+(/^\(/.test(up)?' ':''))+up,s=t.c<0;
    return(i?(s?' - ':' + '):(s?'-':''))+n+(dn?(ks.filter(k=>t.m[k]<0).length>1?`/(${dn})`:'/'+dn):'')}).join('').replace(/ +/g,' ')}
const plainTerm=t=>Object.keys(t.m).every(k=>!atoms[k]&&!'xyzXYZθφ'.includes(k));
function envFor(part,S,vals,extra={}){ // letters stay letters, except inside powers, where the number is clearer
  const all=['',...part.sides,...part.f,...part.conds.flatMap(c=>c.sides)],env={},up=new Set();walk(all,a=>{if(a[0]==='^')letters(a[2],up)});
  for(const v of letters(all))env[v]=up.has(v)&&vals[v]!==undefined?num(vals[v]):letter(v);
  return{...env,x:S[0],y:S[1],z:S[2],...extra}}
function rewrite(part,S,d=4,vals={},extra){ // put the grid into an equation, constants to the right
  const env=envFor(part,S,vals,extra),each=c=>c.sides.map(s=>show(symb(s,env),d)).reduce((o,s,i)=>o+` ${c.ops[i-1]} `+s);
  const tail=part.conds.map(c=>` {${each(c)}}`).join('');
  if(part.ops[0]!=='=')return each(part)+tail;
  let[L,R]=clear(...part.sides.map(s=>symb(s,env)));const k=L.get('')?.c,free=[...R.values()].every(plainTerm);
  if(!free&&L.size&&R.size){const all=add(L,scale(R,-1)),c=all.get('')?.c||0;if(all.size<L.size+R.size-1&&all.size>(c?1:0)){L=add(all,num(-c));R=num(-c);if(ordered(L)[0].c<0){L=scale(L,-1);R=scale(R,-1)}if(L.size+R.size>SIZE.shown)throw Error('long');return show(L,d)+' = '+show(R,d)+tail}} // both sides share terms, so bring them together
  if(free&&k&&L.size>1){L=add(L,num(-k));R=add(R,num(-k))}
  if(free&&L.size&&ordered(L)[0].c<0){L=scale(L,-1);R=scale(R,-1)}
  const one=L.size===1&&[...L.values()][0],root_=one&&Object.keys(one.m),k_=R.size?constOf(R):0;if(root_?.length===1&&one.m[root_[0]]===1&&atoms[root_[0]]?.fn==='sqrt'&&k_!==null&&k_/one.c>=0){L=atoms[root_[0]].arg;const c=L.get('')?.c||0;L=add(L,num(-c));R=num((k_/one.c)**2-c)} // sqrt(...) = 2 reads better squared
  if(L.size+R.size>SIZE.shown)throw Error('long');return show(L,d)+' = '+show(R,d)+tail}
const near0=(a,b)=>Math.abs(a-b)<1e-9;
const same=(g,skip)=>!g.own&&Object.keys(PLAIN).every(k=>skip.includes(k)||near0(g[k],PLAIN[k]));
const isBall=g=>g.xk>0&&near0(g.ym,-g.xk)&&near0(g.zk,g.xk)&&near0(g.yn,-g.xk)&&same(g,['xk','ym','zk','yn']);
const isPolar=g=>isBall(g)||g.xk>0&&near0(g.ym,-g.xk)&&same(g,['xk','ym']);
const polar=(part,g,d3,d,vals)=>rewrite(part,symGrid(g,scale(letter('θ'),1/g.xk),add(letter('r'),num(-1/g.xk)),d3?isBall(g)?scale(letter('φ'),1/g.xk):letter('z'):num(0)),d,vals);
