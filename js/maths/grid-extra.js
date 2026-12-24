// ---------- more ways to change a grid. They work on the finished, centred grid, so each has a formula both ways ----------
// ku curved space, tw twist, pw pinch, cd cone, bo squeeze, ho horizon, wx wy waves of length wl, ru roughness, fa a break, co a fold, tz ta twist and taper going up z.
// On an axis: c how fast its bend changes, t torsion (3D), u step size, e spreading out from the middle.
const LATER=['ku','tw','pw','cd','bo','ho','wx','wy','ru','fa','co','tz','ta'],EARLY=['xu','xe','yu','ye','zu','ze'],moreStore=new Map();
function moreSteps(g){ // -> { early: [there, back], late: [{ f, i, ok }] }, as formulas, or null when nothing is set
  if(![...LATER,...EARLY].some(k=>g[k]))return null;const key=JSON.stringify([...LATER,...EARLY,'wl'].map(k=>g[k]));if(moreStore.has(key))return moreStore.get(key);const L=lit,late=[],push=(f,i,ok='1',okb='1')=>late.push({f:[...f,'z'].slice(0,3).map(ast),i:[...i,'z'].slice(0,3).map(ast),ok:ast(ok),okb:ast(okb)}),r='sqrt(x^2+y^2)';
  if(g.ku){const q=L(Math.sqrt(Math.abs(g.ku))/2),[a,b]=g.ku>0?['tanc','atanc']:['tanhc','atanhc'];push([`x*${a}(${q}${r})`,`y*${a}(${q}${r})`],[`x*${b}(${q}${r})`,`y*${b}(${q}${r})`],g.ku>0?`pi/2-${q}${r}`:'1',g.ku>0?'1':`1-${q}${r}`)}
  if(g.pw){const p=g.pw,m=(e)=>`((x^2+y^2+10^(-18))/9)^(${L(e/2)})`;push([`x*${m(p)}`,`y*${m(p)}`],[`x*${m(1/(1+p)-1)}`,`y*${m(1/(1+p)-1)}`])}
  if(g.cd){const k=1-g.cd,t='atan2(y,x)';push([`${r}cos(${L(k)}${t})`,`${r}sin(${L(k)}${t})`],[`${r}cos(${t}/${L(k)})`,`${r}sin(${t}/${L(k)})`],'1',`${L(k*Math.PI+1e-9)}-abs(${t})`)}
  if(g.tw){const t=`(${L(g.tw)}${r})`;push([`x*cos${t}-y*sin${t}`,`x*sin${t}+y*cos${t}`],[`x*cos${t}+y*sin${t}`,`y*cos${t}-x*sin${t}`])}
  if(g.tz){const t=`(${L(g.tz)}z)`;push([`x*cos${t}-y*sin${t}`,`x*sin${t}+y*cos${t}`],[`x*cos${t}+y*sin${t}`,`y*cos${t}-x*sin${t}`])}
  if(g.ta){const e=`e^(${L(g.ta)}z)`,b=`e^(-${L(g.ta)}z)`;push([`x*${e}`,`y*${e}`],[`x*${b}`,`y*${b}`])}
  if(g.bo){const c=L(Math.cosh(g.bo)),s=L(Math.sinh(g.bo));push([`${c}x+${s}y`,`${s}x+${c}y`],[`${c}x-${s}y`,`${c}y-${s}x`])}
  if(g.fa)push(['x',`y+${L(g.fa)}step(x)`],['x',`y-${L(g.fa)}step(x)`]);if(g.co)push(['x',`y+${L(g.co)}abs(x)`],['x',`y-${L(g.co)}abs(x)`]);
  const w=2*Math.PI/(g.wl||4),wave=(k,v,F)=>{const h=v==='x'?u=>`${L(k)}${F(u)}`:u=>`${L(k)}${F(u)}`;v==='x'?push(['x',`y+${h('x')}`],['x',`y-${h('x')}`]):push([`x+${h('y')}`,'y'],[`x-${h('y')}`,'y'])};
  if(g.wx)wave(g.wx,'x',u=>`sin(${L(w)}${u})`);if(g.wy)wave(g.wy,'y',u=>`sin(${L(w)}${u})`);
  if(g.ru){const n=u=>`(sin(2.1${u}+0.4)+sin(3.7${u}+1.9)/1.6+sin(6.3${u}+4.1)/2.4+sin(11.9${u}+2.6)/4)`;wave(g.ru,'x',n);wave(g.ru,'y',n)}
  if(g.ho){const h=L(g.ho);push([`x/(1+${h}y)`,`y/(1+${h}y)`],[`x/(1-${h}y)`,`y/(1-${h}y)`],`1+${h}y`,`1-${h}y`)}
  const there=[],back=[];for(const a of'xyz'){const u=Math.exp(g[a+'u']),e=g[a+'e'],k=L(Math.abs(e)),s=L(u);there.push(ast(e>0?`${s}sinh(${k}${a})/${k}`:e<0?`${s}asinh(${k}${a})/${k}`:g[a+'u']?`${s}${a}`:a));back.push(ast(e>0?`asinh(${k}${a}/${s})/${k}`:e<0?`sinh(${k}${a}/${s})/${k}`:g[a+'u']?`${a}/${s}`:a))}
  const o={early:EARLY.some(k=>g[k])?[there,back]:null,late,quiet:Object.fromEntries([...LATER,...EARLY].map(k=>[k,0]))};if(moreStore.size>300)moreStore.clear();moreStore.set(key,o);return o}
const withoutMore=g=>({...g,...Object.fromEntries([...LATER,...EARLY].map(k=>[k,0]))});
function more(P,g){ // the grid P with those changes on top
  const M=moreSteps(g);if(!M)return P;const n3=l=>{const f=l.map(a=>comp(a));return q=>[f[0](...q),f[1](...q),f[2](...q)]},late=M.late.map(s=>({f:n3(s.f),i:n3(s.i),ok:comp(s.ok),okb:comp(s.okb)})),pre=M.early?n3(M.early[0]):q=>q,post=M.early?n3(M.early[1]):q=>q;
  const on=q=>{let ok=true;for(const s of late){if(!(s.ok(...q)>-1e-9))ok=false;q=s.f(q)}return[q,ok]},un=(X,Y,Z=0)=>{let q=[X,Y,Z];for(let i=late.length-1;i>=0;i--){if(!(late[i].okb(...q)>0))return null;q=late[i].i(q)}return q},wrap=B=>B&&((x,y,z=0)=>{const p=B(...pre([x,y,z])),[q,ok]=on(p.slice(0,3));return[q[0],q[1],q[2],p[3],p[4]&&ok]});
  const Q=wrap(P);Q.other=wrap(P.other);if(!Q.other)delete Q.other;if(P.twins)Q.twins=P.twins.map(wrap);if(P.system&&!P.system.log)Q.system=P.system;Q.rest=post([...P.rest]);Q.det=P.det;Q.axes=P.axes;Q.two=P.two;
  Q.meet=P.meet.map(([a,p,t])=>{const[q,ok]=on([p[0],p[1],p[2]||0]);return[a,q,t,ok]}).filter(m=>m[3]&&m[1].every(isFinite));if(P.front)Q.front=(X,Y)=>{const q=un(X,Y);return!q||P.front(q[0],q[1])};
  const I=P.inv;if(!I||g.tz||g.ta){Q.inv=null;return Q}const out=a=>a&&(b=>a.length>2?[b[0],b[1],a[2]]:[b[0],b[1]])(post([a[0],a[1],0])),at=(X,Y)=>{const q=un(X,Y);return q?out(I.at(q[0],q[1])):[NaN,NaN]};
  Q.inv={at,same:I.same&&((X,Y,n)=>{const q=un(X,Y);return q?out(I.same(q[0],q[1],n)):null}),front:I.front&&Q.front,two:I.two,per:M.early?[0,0]:I.per,off:I.off,lines:null,system:I.system?.log?null:I.system,box:([x0,x1,y0,y1])=>{const o=[[Infinity,-Infinity],[Infinity,-Infinity]];for(let i=0;i<=40;i++)for(let k=0;k<=40;k++)at(x0+(x1-x0)*i/40,y0+(y1-y0)*k/40).slice(0,2).forEach((v,j)=>{if(isFinite(v)){o[j][0]=Math.min(o[j][0],v);o[j][1]=Math.max(o[j][1],v)}});if(!M.early)I.per?.forEach((T,j)=>{if(T&&o[j][1]-o[j][0]>.8*T)o[j]=[-T/2,T/2]});return o.map(([a,b])=>a<=b?[a,b]:[0,0])}};return Q}
function moreForms(g,w){ // the same, as formulas
  const M=moreSteps(g);if(!M)return w;const put=(t,q)=>t&&t.map(a=>swap(a,{x:q[0],y:q[1]})),V=[['v','x'],['v','y']];let{f,i}=w;if(f){if(M.early)f=put(f,M.early[0]);for(const s of M.late)f=put(s.f.slice(0,2),f)}
  if(i){let q=V;for(const s of[...M.late].reverse())q=put(s.i.slice(0,2),q);i=put(i,q);if(M.early)i=put(M.early[1].slice(0,2),i)}if(g.tz||g.ta)return{f:null,i:null};return{f,i}}
function moreLimits(g,l){const M=moreSteps(g);if(!M?.early)return l;const b=M.early[1].map(a=>comp(a));return l.map(([p,q],j)=>[p,q].map(v=>isFinite(v)?b[j](...[0,1,2].map(i=>i===j?v:0)):v))}
const curlEnd=(k,c,s)=>{for(let u=0;u<400;u+=.02){const v=s*u;if(Math.abs(k*v+c*v*v/2)>=1.5)return v}return s*400}; // how far a line with changing bend goes before it turns back on the grid
function windArc(k,c,t,s){ // a line with bend k + c s, and torsion t. Returns how far it goes along, sideways and up
  if(!c&&t){const w=Math.hypot(k,t);if(!w)return[s,0,0];return[(t*t*s+k*k*Math.sin(w*s)/w)/w/w,k*(1-Math.cos(w*s))/w/w,k*t*(s-Math.sin(w*s)/w)/w/w]}
  let x=0,y=0;const n=Math.max(1,Math.min(60,Math.ceil(Math.abs(k*s)+Math.abs(c*s*s))));const h=s/n/2;for(let i=0;i<n;i++)for(let j=0;j<5;j++){const u=h*(2*i+1)+h*(j?(j%2?1:-1)*GX[j+1>>1]:0),W=GW[j+1>>1]*h,a=k*u+c*u*u/2;x+=W*Math.cos(a);y+=W*Math.sin(a)}return[x,y,0]}
