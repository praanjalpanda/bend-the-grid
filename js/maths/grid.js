// ---------- 2. The grid: address (x,y,z) -> real point (X,Y,Z) ----------
// Every axis has its own settings, first letter = axis:
//   d direction in degrees clockwise from straight up, l lift out of the flat plane, k bend (1/radius), r which way it bends,
//   s spacing, m and n = 1/(meeting point). xm: x-lines close in as you step along y, xn: as you step along z.
//   fe, fp, fb = 1/distance to the foci of ellipses, one parabola focus, and two meeting points. sa, sb: spiral growth and turn. These bend the finished grid.
//   ym: y-lines along x, yn: y-lines along z. zm: z-lines along y, zn: z-lines along x.
const PLAIN={xd:90,xk:0,xm:0,xs:0,yd:0,yk:0,ym:0,ys:0,zd:0,zk:0,zm:0,zs:0,xl:0,xr:0,xn:0,yl:0,yr:0,yn:0,zl:90,zr:90,zn:0,fe:0,fp:0,fb:0,sa:0,sb:0,ar:0,ai:0,br:0,bi:0,xc:0,yc:0,zc:0,xt:0,yt:0,zt:0,xu:0,yu:0,zu:0,xe:0,ye:0,ze:0,ku:0,tw:0,pw:0,cd:0,bo:0,ho:0,wx:0,wy:0,wl:4,ru:0,fa:0,faw:0,fad:0,co:0,cow:0,cod:0,tz:0,ta:0,xh:0,yh:0,zh:0,xa:0,ya:0,za:0,qi:0,qc:2,ix:0,iy:0,iz:0,hx:0,hz:0,ts:0,wi:0,wr:0,rv:0,rw:0,e1:0,e2:0};
const WHOLE=['fe','fp','fb','sa','sb','ar','ai','br','bi'],TWO_=['ar','ai','br','bi'],flat=g=>({...PLAIN,...Object.fromEntries(['xd','xk','xm','xs','yd','yk','ym','ys','xc','yc','xu','yu','xe','ye','ku','tw','pw','cd','bo','ho','wx','wy','wl','ru','fa','faw','fad','co','cow','cod','xh','yh','xa','ya','qi','qc','ix','iy','hx',...WHOLE].map(k=>[k,g[k]])),own:g.own});
const snap=v=>Math.abs(v)<1e-12?0:Math.abs(v-1)<1e-12?1:v,dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function frame(g){ // unit vectors along each axis (e), and sideways where it bends (n)
  const F={};for(const a of'xyz'){const[t,l,r]=[g[a+'d'],g[a+'l'],g[a+'r']].map(d=>d*Math.PI/180),{sin:S,cos:C}=Math;
    const e=[S(t)*C(l),C(t)*C(l),S(l)],p=[C(t),-S(t),0],q=[-S(t)*S(l),-C(t)*S(l),C(l)];
    F[a]={e:e.map(snap),n:p.map((v,i)=>snap(v*C(r)+q[i]*S(r)))}}
  const det=dot(F.x.e,cross(F.y.e,F.z.e)),in_=(v,c)=>Math.abs(det)<1e-9?0:snap(dot(v,c)/det);
  F.det=det;F.zy=in_(F.z.n,cross(F.z.e,F.x.e));F.yz=in_(F.y.n,cross(F.x.e,F.y.e));return F}
const space=(s,x)=>s?Math.expm1(s*x)/s:x, unspace=(s,u)=>s?(1+s*u>0?Math.log(1+s*u)/s:-Infinity*Math.sign(s)):u;
const arc=(k,p)=>k?[Math.sin(k*p)/k,(1-Math.cos(k*p))/k]:[p,0];
const same_=g=>Math.hypot(g.ar-g.br,g.ai-g.bi)<1e-7; // α and β count as equal before rounding could spoil the general formula
const warpStore=new Map();let ruleFns={},ruleKey=''; // the functions you defined, for rules that use them
function warps(g){ // whole-grid bends as formulas in x, y (and z), so numbers and written equations use the same source. ok >= 0 marks first addresses
  if(madeOf(g))return[];const key=JSON.stringify([...WHOLE.map(k=>g[k]),g.own,DEG,g.own&&ruleKey]);if(warpStore.has(key))return warpStore.get(key);const W=[],push=(X,Y,ok,meet=[])=>W.push({f:[ast(X),ast(Y),['v','z']],ok:ast(ok),meet});
  const q=n=>lit(Math.abs(n)),far=n=>1/Math.abs(n);
  if(g.fe){const k=q(g.fe),a=far(g.fe);g.fe>0?push(`sin(${k}x)cosh(${k}y)/${k}`,`cos(${k}x)sinh(${k}y)/${k}`,`pi/2-abs(${k}x)`,[[a,0,0],[-a,0,0]].map(p=>[p,'focus'])):push(`sinh(${k}x)cos(${k}y)/${k}`,`cosh(${k}x)sin(${k}y)/${k}`,`pi/2-abs(${k}y)`,[[0,a,0],[0,-a,0]].map(p=>[p,'focus']))}
  if(g.fp){const c=lit(-g.fp/2);push(`x+${c}/2*(x^2-y^2)`,`y+${c}x*y`,`1+${c}x`,[[[1/g.fp,0,0],'focus']])}
  if(g.fb){const k=q(g.fb),a=far(g.fb);g.fb>0?push(`sin(2${k}x)/(${k}(cos(2${k}x)+cosh(2${k}y)))`,`sinh(2${k}y)/(${k}(cos(2${k}x)+cosh(2${k}y)))`,`pi/2-abs(${k}x)`,[[0,a,0],[0,-a,0]].map(p=>[p,'lines meet'])):push(`sinh(2${k}x)/(${k}(cosh(2${k}x)+cos(2${k}y)))`,`sin(2${k}y)/(${k}(cosh(2${k}x)+cos(2${k}y)))`,`pi/2-abs(${k}y)`,[[a,0,0],[-a,0,0]].map(p=>[p,'lines meet']))}
  if(g.sa||g.sb){const a=lit(g.sa),b=lit(g.sb),m=g.sa**2+g.sb**2,A=lit(g.sa/m),B=lit(g.sb/m),E=`e^(${a}x-${b}y)`,t=`(${b}x+${a}y)`;push(`${A}(${E}cos${t}-1)+${B}${E}sin${t}`,`${A}${E}sin${t}-${B}(${E}cos${t}-1)`,`pi-abs${t}`,[[[-g.sa/m,g.sb/m,0],'centre']])}
  if(TWO_.some(k=>g[k])){ // w = (e^((α-β)z) - 1)/(α e^((α-β)z) - β). Lines run between 1/α and 1/β. When α = β that is 0/0, so its limit w = z/(1+cz) is written out
    const{ar,ai,br,bi}=g,p=ar-br,q_=ai-bi,L=lit,pt_=(a,b)=>a||b?[[[a/(a*a+b*b),-b/(a*a+b*b),0],'lines meet']]:[];
    if(same_(g)){const a=`(1+${L(ar)}x-${L(ai)}y)`,b=`(${L(ai)}x+${L(ar)}y)`,m=`(${a}^2+${b}^2)`;push(`(x${a}+y${b})/${m}`,`(y${a}-x${b})/${m}`,'1',pt_(ar,ai))}
    else{const E=`e^(${L(p)}x-${L(q_)}y)`,t=`(${L(q_)}x+${L(p)}y)`,u=`(${E}cos${t}-1)`,v=`${E}sin${t}`,a=`(${L(ar)}${E}cos${t}-${L(ai)}${E}sin${t}-${L(br)})`,b=`(${L(ar)}${E}sin${t}+${L(ai)}${E}cos${t}-${L(bi)})`,m=`(${a}^2+${b}^2)`;push(`(${u}${a}+${v}${b})/${m}`,`(${v}${a}-${u}${b})/${m}`,`pi-abs${t}`,[...pt_(ar,ai),...pt_(br,bi)])}}
  const sys=named(g);if(sys)W.push({f:[0,1,2].map(i=>ast(sys.to[i]||'xyz'[i])),ok:N(1),meet:(sys.focus||[]).map(p=>[p,'focus'])});
  else if(g.own&&/^w=/.test(g.own[0])){const[p,q]=complex(tree(tokens(toText(g.own[0].slice(2)||'z'))),[['v','x'],['v','y']]);W.push({f:[p,q,['v','z']],ok:N(1),meet:[]})}
  else if(g.own)W.push({f:g.own.map((t,i)=>{const a=tree(tokens(toText(t||'xyz'[i])),ruleFns);if([...letters(a)].some(v=>['t','u','v','r','θ'].includes(v)))throw Error('Use x, y and z in the grid rule.');return a}),ok:N(1),meet:[]});
  if(warpStore.size>300)warpStore.clear();warpStore.set(key,W);return W}
function place(g,env={}){g=resolveGrid(g);return more(place0(withoutMore(g),env),g)}
function place0(g,env){if(joinOf(g))return patches(g,env);if(pointsOf(g))return points(g,env);if(toolOf(g))return made(g,env);const b=bare(g),B=place_(b,env),I=inverse(b,env);if(B.twins?.length===1&&I){const gap=(p,X,Y)=>Math.hypot(p[0]-X,p[1]-Y);I.front=(X,Y)=>{const a=I.at(X,Y);return!(gap(B.other(...a),X,Y)<gap(B(...a),X,Y)-1e-9)}}if(B.other&&!B.front&&I?.front){B.front=I.front;B.two=I.two}if(!g.mid){B.inv=I;B.rest=B.system?.rest||[0,0,0];return allSpots(B)}const P=slide(B,g,env);if(B.system)P.rest=B.system.rest||[0,0,0];P.inv=I&&slideBack(I,g,env,P.rest);return allSpots(P)}
function allSpots(P){ // three or more spots to an address: number them, and find which one a place is
  if(!(P.twins?.length>1&&P.inv&&P.system?.flat))return P;const l=[P,...P.twins],n=l.length,whirl=P.system.twins[0].turn;P.slots=l;P.slotAt=(X,Y)=>{const a=P.inv.at(X,Y);if(whirl){const p=P(...a),k=Math.round((Math.atan2(Y,X)-Math.atan2(p[1],p[0]))/whirl);return isFinite(k)?((k%n)+n)%n:0}let best=0,d=Infinity;l.forEach((f,i)=>{const p=f(...a),w=Math.hypot(p[0]-X,p[1]-Y);if(w<d-1e-9){d=w;best=i}});return best};P.inv.slotAt=P.slotAt;P.whole=(X,Y)=>l[P.slotAt(X,Y)];return P}
function place_(g,env){ // the axes first, then the whole-grid bends
  const W=warps(g),A=rings(g)||axes(g);A.axes=A;if(!W.length)return A;const fs=W.map(w=>({f:compAll(w.f,env),ok:comp(w.ok,env)}));
  const on=(q,from)=>{let good=true;for(let i=from;i<fs.length;i++){const w=fs[i];if(w.ok(q[0],q[1],q[2])<-1e-9)good=false;q=w.f(q[0],q[1],q[2])}return[q,good]};
  const sys=named(g),within=sys?.span&&(p=>sys.span.every(([a,b],i)=>p[i]>=a-1e-9&&p[i]<=b+1e-9)),P=(x,y,z=0)=>{const p=A(x,y,z),[q,good]=on(p,0);return[q[0],q[1],q[2],sys?.piece?100+sys.piece(p[0],p[1]):p[3],p[4]&&good&&(!within||within(p))]}; // piece: which part of a cut-up map a spot is on
  if(sys){P.system=sys;if(!sys.flat&&Object.keys(PLAIN).every(k=>g[k]===undefined||g[k]===PLAIN[k]))P.back=wayFrom(sys);if(sys.twins.length){P.twins=sys.twins.map(s=>s.turn?((c,k)=>(x,y,z=0)=>{const p=P(x,y,z);return[p[0]*c-p[1]*k,p[0]*k+p[1]*c,p[2],p[3],p[4]]})(Math.cos(s.turn),Math.sin(s.turn)):(x,y,z=0)=>{const p=P(x,y,z);return p.map((v,i)=>i<3?v*(s[i]??1):v)});P.other=P.twins[0]}}else if(A.other)P.other=(x,y,z=0)=>{const p=A.other(x,y,z),[q,good]=on(p,0);return[q[0],q[1],q[2],p[3],p[4]&&good]}; // the mirror images have the same address
  P.axes=A;P.det=A.det;P.meet=[...A.meet.map(([a,p,t])=>[a,on(p,0)[0],t]),...W.flatMap((w,i)=>w.meet.map(([p,t])=>['',on(p,i+1)[0],t]))].filter(m=>m[1].every(isFinite));return P}
function axes(g){const F=frame(g),{xk,yk,zk,xm,xn,ym,yn,zm,zn}=g,bent=(xk||yk||zk)&&!'xyz'.split('').some(a=>g[a+'c']||g[a+'t']),E=-1e-9;
  // First build the y-z sheet, then carry it along x. Returns [X,Y,Z,side,ok]: side changes where the grid passes through infinity, ok = this is the point's first address.
  const wind={};for(const a of'xyz')if(g[a+'c'])wind[a]=windTable(g[a+'k'],g[a+'c'],g[a+'a']);const arc_=(a,u)=>wind[a]?wind[a](u):g[a+'t']?windArc(g[a+'k'],g[a+'c'],g[a+'t'],u,g[a+'a']):arc(g[a+'k'],u),up={};for(const a of'xyz')if(g[a+'t'])up[a]=cross(F[a].e,F[a].n);const at=(u,v,w)=>{const a=arc_('x',u),b=arc_('y',v),c=arc_('z',w);
    const d1=1-yn*zm*v*w,hy=(1-zm*w)/d1,hz=(1-yn*v)/d1,y0=v*hy,y1=c[1]*F.zy*hz,z0=w*hz,z1=b[1]*F.yz*hy,Y=y0+y1,Z=z0+z1; // y1, z1: how far z leans into y, and y into z
    const d2=1-ym*u*(xm*y0+xn*y1),d3=1-zn*u*(xn*z0+xm*z1),A=(1-ym*Y)*(1-zn*Z)/(d2*d3),B=(1-xm*u)/d2*hy,C=(1-xn*u)/d3*hz,o=[0,0,0];
    for(let i=0;i<3;i++)o[i]=(F.x.e[i]*a[0]+F.x.n[i]*a[1])*A+(F.y.e[i]*b[0]+F.y.n[i]*b[1])*B+(F.z.e[i]*c[0]+F.z.n[i]*c[1])*C+(up.x?up.x[i]*a[2]*A:0)+(up.y?up.y[i]*b[2]*B:0)+(up.z?up.z[i]*c[2]*C:0);
    o.push((d1>0)+2*(d2>0)+4*(d3>0),!bent||d1>0&&d2>0&&d3>0&&(!xk||1-ym*Y>E&&1-zn*Z>E)&&(!yk||1-xm*u>E&&1-zm*w>E)&&(!zk||1-yn*v>E&&1-xn*u>E));return o};
  const curl='xyz'.split('').map(a=>g[a+'c']&&!g[a+'t']?[curlEnd(g[a+'k'],g[a+'c'],-1,g[a+'a']),curlEnd(g[a+'k'],g[a+'c'],1,g[a+'a'])]:null),P=(x,y,z=0)=>{const q=[space(g.xs,x),space(g.ys,y),space(g.zs,z)],p=at(...q);curl.forEach((l,i)=>{if(l&&!(q[i]>=l[0]-1e-9&&q[i]<=l[1]+1e-9))p[4]=false});return p};
  P.meet=[];for(const a of'xyz')for(const m of[g[a+'m'],g[a+'n']])if(m){const[p,q]=arc(g[a+'k'],1/m);P.meet.push([a,F[a].e.map((e,i)=>e*p+F[a].n[i]*q),'lines meet'])}
  P.det=F.det;return P}
// ---------- bent lines are rings around one centre ----------
// Each family of lines depends only on its own settings: bent ones are full circles with a shared centre, straight ones stay parallel or meet at their point.
// So a real point's address can be read straight off: which ring it is on, and which line. An address can belong to two mirrored spots: P gives the one on the origin's side, P.other the far one.
const REST=['xc','yc','zc','xt','yt','zt','xl','xr','xn','yl','yr','yn','zd','zk','zm','zn','zl','zr'];
function rings(g,all){
  if(!(all||g.xk||g.yk)||g.xk&&g.xm||g.yk&&g.ym||REST.some(k=>g[k]!==PLAIN[k]))return null;const F=frame(g);if(Math.abs(F.det)<1e-6)return null;
  const X=(a,b)=>a[0]*b[1]-a[1]*b[0],D=(a,b)=>a[0]*b[0]+a[1]*b[1],mul=(a,k)=>[a[0]*k,a[1]*k],sum=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k],far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const ax=[['x',g.xk,g.xm,g.xs],['y',g.yk,g.ym,g.ys]].map(([a,k,m,s])=>({a,k,m,s,e:F[a].e.slice(0,2),c:k?mul(F[a].n,1/k):null,r:k?1/Math.abs(k):0})); // c, r: the centre and size of the axis's own ring
  const fam=[0,1].map(j=>{const me=ax[j],of=ax[1-j],e=me.e; // the lines that this coordinate counts, which belong to the other axis
    if(of.k){const w=Math.sign(D(e,of.c)),r=of.r;return{type:'ring',at:p=>{const x=p[0]-of.c[0],y=p[1]-of.c[1];return w*(r-Math.sqrt(x*x+y*y))},line:u=>r-w*u>=0?{c:of.c,r:r-w*u}:null,lim:w>0?[-Infinity,r]:[-r,Infinity],w,r,c:of.c}}
    if(!of.m){const n=X(e,of.e);return{type:'side',at:p=>X(p,of.e)/n,line:u=>({p:mul(e,u),d:of.e}),lim:[-Infinity,Infinity],co:[of.e[1]/n,-of.e[0]/n,0]}}
    const M=mul(of.e,1/of.m);
    if(me.k&&far(M,me.c)<me.r*(1-1e-9)){const o=mul(me.c,-1),turn=Math.sign(X(o,e)),q=sum(M,me.c,-1),spot=u=>{const t=turn*u/me.r,[C,S]=[Math.cos(t),Math.sin(t)];return sum(me.c,[o[0]*C-o[1]*S,o[0]*S+o[1]*C])};
      return{type:'ray',M,hub:far(M,me.c)<1e-9*me.r?{o,turn,r:me.r}:null,at:p=>{const d=sum(p,M,-1),A=D(d,d),B=D(d,q),t=(-B+Math.sqrt(B*B-A*(D(q,q)-me.r**2)))/A,h=sum(q,d,t);return me.r*turn*Math.atan2(X(o,h),D(o,h))},line:u=>({p:M,d:sum(spot(u),M,-1),ray:true}),lim:[-Math.PI*me.r,Math.PI*me.r]}}
    return{type:'pencil',M,at:p=>{const d=sum(p,M,-1);return X(M,d)/X(e,d)},line:u=>({p:M,d:sum(mul(e,u),M,-1)}),lim:[-Infinity,Infinity],e}});
  if(!all&&ax.some((q,j)=>fam[j].type==='ray'&&far(fam[j].M,q.c)<1e-9*q.r))return null; // the lines meet at the centre itself: that is the polar grid, which axes() writes out neatly
  const curve=(j,n)=>{const l=fam[j].line(space(ax[j].s,n));return l&&(l.c?isFinite(l.r):isFinite(l.d[0]+l.d[1])&&Math.hypot(...l.d)>1e-12)?l:null},addr=(x,y,z)=>{const p=[x,y],o=[0,1].map(j=>unspace(ax[j].s,fam[j].at(p)));if(z!==undefined)o.push(unspace(g.zs,z));return o};
  const meet_=(a,b)=>{if(a.c&&b.c){const d=far(a.c,b.c),t=(d*d+a.r**2-b.r**2)/2/d,h=a.r**2-t*t;if(!(h>=-1e-12*a.r**2))return[];const u=mul(sum(b.c,a.c,-1),1/d),m=sum(a.c,u,t),k=Math.sqrt(Math.max(0,h));return[sum(m,[-u[1],u[0]],k),sum(m,[-u[1],u[0]],-k)]}
    if(a.c)[a,b]=[b,a];const q=sum(a.p,b.c,-1),A=D(a.d,a.d),B=D(a.d,q),C=B*B-A*(D(q,q)-b.r**2);if(!(C>=-1e-12*A*b.r**2))return[];const k=Math.sqrt(Math.max(0,C));return[(-B+k)/A,(-B-k)/A].filter(t=>!a.ray||t>0).map(t=>sum(a.p,a.d,t))};
  const turn=p=>{const h=1e-6*(1+Math.hypot(...p)),d=[0,1].map(j=>[fam[j].at([p[0]+h,p[1]])-fam[j].at([p[0]-h,p[1]]),fam[j].at([p[0],p[1]+h])-fam[j].at([p[0],p[1]-h])]);return X(d[0],d[1])},s0=Math.sign(turn([0,0]));
  const find=side=>(x,y,z=0)=>{const Z=space(g.zs,z),a=curve(0,x),b=a&&curve(1,y),l=b?meet_(a,b):[],base=a&&!a.c?sum(a.p,a.d):[0,0],mine=l.filter(p=>turn(p)*s0>=0).sort((p,q)=>far(p,base)-far(q,base)),first=mine[0]||(l.length>1?l[0]:null),p=side?first:l.find(q=>q!==first);return p?[p[0],p[1],Z,7,isFinite(p[0]+p[1])]:[NaN,NaN,Z,7,false]};
  const P=find(true);P.other=find(false);P.addr=addr;P.curve=curve;P.two=fam.some((f,j)=>f.type==='ring'&&fam[1-j].type!=='ray');const fan=fam.some(f=>f.type==='pencil');P.front=(X,Y)=>{if(!fan)return turn([X,Y])*s0>=0;const a=addr(X,Y),q=P.other(...a);return!q[4]||far(P(...a),[X,Y])<=far(q,[X,Y])};P.fam=fam; // when a fan's meeting point is inside a ring, both spots turn the same way, so look which one it is
  P.det=F.det;P.lim=[0,1].map(j=>fam[j].lim.map(u=>isFinite(u)?unspace(ax[j].s,u):u));
  P.meet=[...ax.filter(q=>q.k).map(q=>['',[...q.c,0],'centre']),...[0,1].filter(j=>fam[j].M).map(j=>[ax[1-j].a,[...fam[j].M,0],'lines meet'])];
  const f=v=>String(+Math.abs(v).toPrecision(5)),off=(n,c)=>Math.abs(c)<1e-9?n:`(${n} ${c<0?'+':'-'} ${f(c)})`,lin=l=>l.map((k,i)=>[k,'XY'[i]||'']).filter(([k])=>Math.abs(k)>1e-9).map(([k,n],i)=>(i?k<0?' - ':' + ':k<0?'-':'')+(n&&Math.abs(Math.abs(k)-1)<1e-9?n:f(k)+n)).join('')||'0';
  P.text=fam.map((q,j)=>{const t=q.type==='ring'?`${q.w<0?'':f(q.r)+' - '}sqrt(${off('X',q.c[0])}^2 + ${off('Y',q.c[1])}^2)${q.w<0?' - '+f(q.r):''}`:q.type==='side'?lin(q.co):q.type==='pencil'?`(${lin([-q.M[1],q.M[0],0])})/(${lin([-q.e[1],q.e[0],q.e[1]*q.M[0]-q.e[0]*q.M[1]])})`:null,s=ax[j].s;return t&&ax[j].a+' = '+(s?`ln(1 ${s<0?'-':'+'} ${f(s)}(${t}))/${s<0?'(-'+f(s)+')':f(s)}`:t)}).filter(Boolean);
  const one=ax[0].k&&ax[1].k?-1:ax[0].k?0:1,b=ax[one],o=ax[1-one]; // written out with x and y: one ring family crossed by parallel lines
  if(b?.k&&!o.m){const c=D(o.e,b.c),w=Math.sign(c),t=q=>q.s?`((e^(${lit(q.s)}${q.a})-1)/${lit(q.s)})`:q.a,u=t(b),v=t(o),B=`(${lit(D(b.e,o.e))}${u}-${lit(c)})`,root=`sqrt(${B}^2-${u}^2+${v}^2-${lit(2*b.r*w)}${v})`;P.forward=[0,1].map(i=>`${lit(b.e[i])}${u}-${lit(o.e[i])}${B}-${lit(w*o.e[i])}${root}`)}
  return P}
function outline(l,px,S,W,H){ // a ring or line as screen points. Very big rings are followed only where they pass the view
  if(l.c){const R=l.r*S,[x,y]=px(l.c),n=Math.round(Math.max(60,Math.min(720,R*2)));if(R<5000)return Array.from({length:n+1},(_,i)=>[x+R*Math.cos(i/n*2*Math.PI),y+R*Math.sin(i/n*2*Math.PI)]);
    const t=Math.atan2(H/2-y,W/2-x),h=2*(W+H)/R;return Array.from({length:201},(_,i)=>[x+R*Math.cos(t+h*(i/100-1)),y+R*Math.sin(t+h*(i/100-1))])}
  const a=px(l.p),b=px([l.p[0]+l.d[0],l.p[1]+l.d[1]]),L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],t=(W/2-a[0])*d[0]+(H/2-a[1])*d[1],h=W+H,from=l.ray?Math.max(l.from||0,t-h):t-h,at=t=>[a[0]+d[0]*t,a[1]+d[1]*t];if(from>=t+h)return[];
  if(l.from&&!l.ray)return[...(t-h<-l.from?[at(t-h),at(Math.min(t+h,-l.from)),[NaN,NaN]]:[]),...(t+h>l.from?[at(Math.max(t-h,l.from)),at(t+h)]:[])];return[at(from),at(t+h)]}
function ringLines(P,px,S,W,H,view,step_,{small=true,deep=3}={}){ // both families, finer where there is room, across whatever is in view
  const out=[],[x0,x1,y0,y1]=view,seen=[[],[]];for(let i=0;i<=24;i++)for(let k=0;k<=24;k++)P.addr(x0+(x1-x0)*i/24,y0+(y1-y0)*k/24).forEach((v,j)=>isFinite(v)&&seen[j].push(v));
  for(const j of[0,1]){const q=P.fam[j],on=q.c||q.M,step=Array.isArray(step_)?step_[j]:step_;if(on&&on[0]>=x0&&on[0]<=x1&&on[1]>=y0&&on[1]<=y1)seen[j].push(...P.lim[j].filter(isFinite));let lo=Infinity,hi=-Infinity;for(const v of seen[j]){lo=Math.min(lo,v);hi=Math.max(hi,v)}
    const gap=(n,s)=>{const a=P.curve(j,n),b=P.curve(j,n+s)||P.curve(j,n-s);if(!a||!b)return[null,0];if(a.c)return[a,Math.abs(a.r-b.r)*S];if(q.type==='side')return[a,Math.abs((b.p[0]-a.p[0])*a.d[1]-(b.p[1]-a.p[1])*a.d[0])*S];return[a,Math.abs(Math.atan2(a.d[0]*b.d[1]-a.d[1]*b.d[0],a.d[0]*b.d[0]+a.d[1]*b.d[1]))]};
    const home=P.rest?.[j]||0,add_=(n,s,least,rank)=>{const[l,w]=gap(n,s);if(!l||!w||l.c&&l.r*S<.5)return;if(q.M){if(least)l.from=Math.max(16,least*2)/w;if(l.from>4*(W+H)&&l.from>Math.hypot(px(q.M)[0]-W/2,px(q.M)[1]-H/2)+W+H)return}else if(w<least)return;const pts=outline(l,px,S,W,H);if(pts.length<2)return;if(!P.two)return void out.push({j,rank,axis:Math.abs(n-home)<1e-9,pts});let run=[],was; // the far half repeats addresses, so it is marked
      for(const p of pts.length===2?Array.from({length:81},(_,i)=>[0,1].map(k=>pts[0][k]+(pts[1][k]-pts[0][k])*i/80)):pts){const f=P.front((p[0]-W/2)/S+(x0+x1)/2,(H/2-p[1])/S+(y0+y1)/2);run.push(p);if(was!==undefined&&f!==was){if(run.length>1)out.push({j,rank,axis:Math.abs(n-home)<1e-9,back:!was,pts:run});run=[p]}was=f}if(run.length>1)out.push({j,rank,axis:Math.abs(n-home)<1e-9,back:!was,pts:run})};
    const near=60*step,mid=Math.round(Math.max(lo,Math.min(hi,0))/step)*step,a=Math.max(lo,mid-3*near),b=Math.min(hi,mid+3*near); // straight-line fans run off to infinity, so their far lines come in ever wider steps
    const run=(s,least,rank,odd)=>{for(let i=Math.floor(a/s);i<=Math.ceil(b/s);i++)if(!odd||i%2)add_(i*s,s,i&&Math.abs(i*s-home)>1e-9?least:0,rank)};run(step,7,1);if(home&&Math.abs(home/step-Math.round(home/step))>1e-9)add_(home,step,0,1);
    if(q.M&&q.type==='pencil')for(let e=Math.min(0,Math.floor(Math.log2((q.size||Math.hypot(...q.M))/step))-3);e<24;e++)for(const n of[1,3,5,6,7])for(const w of[-1,1])add_(w*n*2**e*step,step*2**e,9,2); // the lines crowd up towards the sideways one, so take fewer and fewer of them
    if(small)for(let l=1;l<=deep;l++)run(step/2**l,l===1?11:24,2+l,true)}
  return out}
function ranges(g,M){g=resolveGrid(g);return moreSteps(g)?moreLimits(g,ranges0(withoutMore(g),M*4)).map(([a,b])=>[Math.max(a,-M),Math.min(b,M)]):ranges0(g,M)}
function ranges0(g,M){if(madeOf(g))return[0,1,2].map(()=>[-M,M]);if(g.mid){const{A}=middle(g),m=M+Math.max(...A.map(Math.abs));return ranges0(bare(g),m).map((l,j)=>[Math.max(-M,l[0]-A[j]),Math.min(M,l[1]-A[j])])}return ranges_(g,M)}
function ranges_(g,M){ // how far each axis runs before it repeats an address
  const sys=named(g);if(sys)return(sys.span||[]).concat([WIDE,WIDE,WIDE]).slice(0,3).map(([a,b])=>[Math.max(a,Math.min(-M,b)),Math.min(b,Math.max(M,a))]);
  const Q=rings(g);if(Q)return[...Q.lim,[-Infinity,Infinity]].map(([a,b])=>[Math.max(-M,a),Math.min(M,b)]);
  const W=WHOLE.filter(k=>g[k]);if(W.length&&!g.own&&!TWO_.some(k=>g[k])&&WHOLE.slice(0,3).concat('s').filter(k=>k==='s'?g.sa||g.sb:g[k]).length===1&&Object.keys(PLAIN).every(k=>WHOLE.includes(k)||g[k]===PLAIN[k])){ // one whole-grid bend on plain axes: exact limits
    const h=v=>Math.PI/2/Math.abs(v),lo=[-M,-M,-M],hi=[M,M,M],set=(i,v)=>{lo[i]=Math.max(lo[i],-v);hi[i]=Math.min(hi[i],v)};
    if(g.fe)set(g.fe>0?0:1,h(g.fe));if(g.fb)set(g.fb>0?0:1,h(g.fb));if(g.fp)g.fp>0?hi[0]=Math.min(M,2/g.fp):lo[0]=Math.max(-M,2/g.fp);if(g.sb&&!g.sa)set(0,2*h(g.sb));if(g.sa&&!g.sb)set(1,2*h(g.sa));
    return[0,1,2].map(i=>[lo[i],hi[i]])}
  const other={x:[['y','m'],['z','n']],y:[['x','m'],['z','n']],z:[['y','m'],['x','n']]};
  return[...'xyz'].map(a=>{let lo=-1e9,hi=1e9;const k=Math.abs(g[a+'k']);if(g[a+'c']){lo=curlEnd(g[a+'k'],g[a+'c'],-1,g[a+'a']);hi=curlEnd(g[a+'k'],g[a+'c'],1,g[a+'a'])}if(k&&!g[a+'c']&&!g[a+'t']){lo=-Math.PI/k;hi=Math.PI/k}
    for(const[b,m]of other[a]){const v=g[a+m];if(v&&g[b+'k'])v>0?hi=Math.min(hi,1/v):lo=Math.max(lo,1/v)}
    return[Math.max(-M,unspace(g[a+'s'],lo)),Math.min(M,unspace(g[a+'s'],hi))]})}

// ---------- the centre of every grid sits at (0, 0) ----------
// g.mid = 1 asks for it (less than 1 only while a grid is on the move). C: where the grid's own centre would be. A: the address it would have. Both are taken away, so the centre is at (0, 0) and its address starts from 0 too.
const bare=g=>{const{mid,...o}=g;return o},midStore=new Map();
function outward(g){ // once the centre is fixed, a minus radius only turns the grid over, so distances always count outwards
  if(g.own||g.zk||'xyz'.split('').some(a=>g[a+'c']||g[a+'t']))return g;const F=frame(g),o={...g};if(!g.xk!==!g.yk){const[a,b]=g.xk?['x','y']:['y','x'],s=dot(F[a].n,F[b].e);if(s*g[a+'k']>1e-9){o[a+'k']=-g[a+'k'];if(Math.abs(g[b+'m']-g[a+'k']*s)<1e-9)o[b+'m']=-g[b+'m']}}
  if(g.fp>0)o.fp=-g.fp;return o}
function middle(g,env={}){const key=JSON.stringify(bare(g))+(g.own?JSON.stringify(env):''),t=g.mid||0;let m=midStore.get(key);
  if(!m){const F=frame(g),avg=l=>l.length?l.reduce((s,p)=>s.map((v,i)=>v+p[i]/l.length),[0,0,0]):[0,0,0],P=place_(bare(g),env),W=WHOLE.some(k=>g[k]);let C=[0,0,0],A=[0,0,0],flat_=true;
    const rings_=[...'xyz'].filter(a=>g[a+'k']).map(a=>F[a].n.map(v=>v/g[a+'k'])),meets=[...'xyz'].map(a=>{const m=g[a+'m']||g[a+'n'];return m&&F[a==='x'?'x':a].e.map(v=>v/m)}).filter(Boolean);
    if(named(g)||'xyz'.split('').some(a=>g[a+'c']||g[a+'t']));else if(g.own){const far=/^w=/.test(g.own[0])&&inverse(bare(g),env)?P(1e9,0):null;C=far&&Math.hypot(far[0],far[1])<1e5?far.slice(0,3).map(near_):P(0,0,0).slice(0,3)}
    else if(TWO_.some(k=>g[k]))C=avg([['ar','ai'],['br','bi']].filter(([a,b])=>g[a]||g[b]).map(([a,b])=>{const m=g[a]**2+g[b]**2;return[g[a]/m,-g[b]/m,0]}));
    else if(g.sa||g.sb){const m=g.sa**2+g.sb**2;C=[-g.sa/m,g.sb/m,0]}else if(g.fb||g.fe);else if(g.fp)C=[1/g.fp,0,0];
    else if(rings_.length)C=g.zk?rings_.sort((p,q)=>Math.hypot(...q)-Math.hypot(...p))[0]:avg(rings_);else C=avg(meets);
    if(!C.every(isFinite))C=[0,0,0];const one=W||rings_.length+(rings_.length?0:meets.length)===1;
    if(g.fp&&!g.fe&&!g.fb&&!g.sa&&!g.sb&&!TWO_.some(k=>g[k]))A=[2/g.fp,0,0];
    else if(!g.own&&(one||g.zk)){const I=g.zk?null:inverse(bare(g),env),a=I?I.at(C[0],C[1]):null;if(a)A=[...a.map(v=>isFinite(v)&&Math.abs(v)<1e4?Math.abs(v-near_(v))<1e-9?near_(v):v:0),0];else if(!g.ys){const l=[g.ym,g.yn].filter(Boolean).map(v=>1/v).sort((p,q)=>Math.abs(p)-Math.abs(q));if(l.length&&!g.yk)A=[0,l[0],0]}}
    if(midStore.size>400)midStore.clear();midStore.set(key,m={C:C.map(v=>v+0),A:A.map(v=>v+0)})}
  return{C:m.C.map(v=>v*t),A:m.A.map(v=>v*t)}}
const slideLine=(l,C)=>l&&(l.c?{...l,c:[l.c[0]-C[0],l.c[1]-C[1]]}:{...l,p:[l.p[0]-C[0],l.p[1]-C[1]]});
function slideRings(B,{C,A},rest){const P={...B},put=p=>p&&[p[0]-C[0],p[1]-C[1]]; // rings and straight lines, moved over
  P.addr=(x,y,z)=>{const a=z===undefined?B.addr(x+C[0],y+C[1]):B.addr(x+C[0],y+C[1],z+C[2]);return a.map((v,j)=>v-A[j])};P.curve=(j,n)=>slideLine(B.curve(j,n+A[j]),C);P.front=(X,Y)=>B.front(X+C[0],Y+C[1]);P.lim=B.lim.map((l,j)=>l.map(v=>v-A[j]));P.rest=rest;P.two=B.two;P.det=B.det;
  P.fam=B.fam.map(f=>({...f,...(f.c?{c:put(f.c)}:{}),...(f.M?{M:put(f.M),size:Math.hypot(...f.M)}:{})}));return P}
function slide(B,g,env){ // a whole grid, moved so its centre is at (0, 0)
  const m=middle(g,env),{C,A}=m,P=(x,y,z=0)=>{const p=B(x+A[0],y+A[1],z+A[2]);return[p[0]-C[0],p[1]-C[1],p[2]-C[2],p[3],p[4]]};
  const same_=(p,q)=>!(Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])>1e-9),rest=[0,0,0];[[P(0,.7),P(0,1.9)],[P(.7,0),P(1.9,0)]].forEach(([p,q],j)=>{if(A[j]&&same_(p,q))rest[j]=-A[j]}); // an axis that shrinks to a point is shown where it used to be
  if(B.addr)Object.assign(P,slideRings(B,m,rest));else if(B.front){P.front=(X,Y)=>B.front(X+C[0],Y+C[1]);P.two=B.two}if(B.other)P.other=(x,y,z=0)=>{const p=B.other(x+A[0],y+A[1],z+A[2]);return[p[0]-C[0],p[1]-C[1],p[2]-C[2],p[3],p[4]]};
  P.system=B.system;P.back=B.back;P.twins=B.twins;P.rest=rest;P.det=B.det;P.axes=B.axes;P.meet=B.meet.map(([a,p,t])=>[a,p.map((v,i)=>(v??0)-C[i]),t]);return P}
function slideBack(I,g,env,rest){const m=middle(g,env),{C,A}=m,off=a=>a&&[a[0]-A[0],a[1]-A[1]];
  return{...I,at:(X,Y)=>off(I.at(X+C[0],Y+C[1])),same:I.same&&((X,Y,n)=>{const a=I.same(X+C[0],Y+C[1],n);return a&&[...off(a),a[2]]}),front:I.front&&((X,Y)=>I.front(X+C[0],Y+C[1])),box:([a,b,c,d])=>I.box([a+C[0],b+C[0],c+C[1],d+C[1]]).map((l,j)=>l.map(v=>v-A[j])),off:A,lines:I.lines&&slideRings(I.lines,m,rest)}}

// ---------- every visible spot's address ----------
function square(g){ // "lines at 90°": when one axis bends, the other axis's lines meet at the centre of its rings, so every address has one place
  const F=frame(g);if(Math.abs(dot(F.x.e,F.y.e))>1e-9||!g.xk===!g.yk||g.xm||g.ym||g.xc||g.yc||g.xt||g.yt)return g;
  const s=g.xk?dot(F.x.n,F.y.e):dot(F.y.n,F.x.e);return Math.abs(s)<1-1e-9?g:g.xk?{...g,ym:g.xk*s}:{...g,xm:g.yk*s}}
const asin_=(X,Y)=>{const s=Math.max(1,(Math.hypot(X+1,Y)+Math.hypot(X-1,Y))/2);return[Math.asin(Math.max(-1,Math.min(1,X/s))),(Y<0?-1:1)*Math.acosh(s)]},atan_=(X,Y)=>[Math.atan2(2*X,1-X*X-Y*Y)/2,Math.log((X*X+(Y+1)**2)/(X*X+(Y-1)**2))/4];
function turnBack(f){ // w = (az+b)/(cz+d) can be undone exactly: three matching points settle it, three more check it
  const M=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],S=(a,b)=>[a[0]-b[0],a[1]-b[1]],V=(a,b)=>{const m=b[0]**2+b[1]**2;return[(a[0]*b[0]+a[1]*b[1])/m,(a[1]*b[0]-a[0]*b[1])/m]},z=[[.31,.17],[-1.13,.72],[.94,-1.37]],w=z.map(q=>f(...q)),A=S(z[1],z[2]),B=S(z[1],z[0]),C=S(w[1],w[2]),D=S(w[1],w[0]);
  const at=(X,Y)=>{const k=V(M(S([X,Y],w[0]),C),M(S([X,Y],w[2]),D));return isFinite(k[0]+k[1])?V(S(M(z[0],A),M(k,M(z[2],B))),S(A,M(k,B))):z[2]};
  return[[2.3,1.9],[-3.1,.4],[.2,-2.6]].every(q=>{const p=f(...q);if(!isFinite(p[0]+p[1]))return false;const b=at(...p);return Math.hypot(b[0]-q[0],b[1]-q[1])<1e-8})?{at,same:()=>null,per:[0,0]}:null}
function undo_(g){ // each whole-grid bend backwards, with the other addresses the same spot could have
  const W=[],pi=Math.PI;
  if(g.fe){const k=Math.abs(g.fe),T=2*pi/k;W.push(g.fe>0?{at:(X,Y)=>{const[u,v]=asin_(k*X,k*Y);return[u/k,v/k]},same:([x,y],n)=>n%2?[n*T/2-x,-y]:[x+n*T/2,y],per:[T,0]}:{at:(X,Y)=>{const[u,v]=asin_(-k*Y,k*X);return[v/k,-u/k]},same:([x,y],n)=>n%2?[-x,n*T/2-y]:[x,y+n*T/2],per:[0,T]})}
  if(g.fp){const c=-g.fp/2;W.push({at:(X,Y)=>{const a=1+2*c*X,b=2*c*Y,r=Math.hypot(a,b),p=Math.sqrt(Math.max(0,(r+a)/2)),q=(b<0?-1:1)*Math.sqrt(Math.max(0,(r-a)/2));return[(p-1)/c,q/c]},same:([x,y],n)=>n===1?[-2/c-x,-y]:null,per:[0,0]})}
  if(g.fb){const k=Math.abs(g.fb),T=pi/k;W.push(g.fb>0?{at:(X,Y)=>{const[u,v]=atan_(k*X,k*Y);return[u/k,v/k]},same:([x,y],n)=>[x+n*T,y],per:[T,0]}:{at:(X,Y)=>{const[u,v]=atan_(-k*Y,k*X);return[v/k,-u/k]},same:([x,y],n)=>[x,y+n*T],per:[0,T]})}
  if(g.sa||g.sb){const a=g.sa,b=g.sb,m=a*a+b*b;W.push({at:(X,Y)=>{const p=1+a*X-b*Y,q=a*Y+b*X,l=Math.log(Math.hypot(p,q)),t=Math.atan2(q,p);return[(a*l+b*t)/m,(a*t-b*l)/m]},same:([x,y],n)=>[x+2*pi*n*b/m,y+2*pi*n*a/m],per:[a?0:2*pi/Math.abs(b),b?0:2*pi/Math.abs(a)]})}
  if(TWO_.some(k=>g[k])){const{ar,ai,br,bi}=g,p=ar-br,q=ai-bi,m=p*p+q*q,over_=(a,b,c,d)=>{const n=c*c+d*d;return[(a*c+b*d)/n,(b*c-a*d)/n]};W.push(same_(g)?{at:(X,Y)=>over_(X,Y,1-ar*X+ai*Y,-ar*Y-ai*X),same:()=>null,per:[0,0]}:{at:(X,Y)=>{const[a,b]=over_(1-br*X+bi*Y,-br*Y-bi*X,1-ar*X+ai*Y,-ar*Y-ai*X),l=Math.log(Math.hypot(a,b)),t=Math.atan2(b,a);return[(l*p+t*q)/m,(t*p-l*q)/m]},same:([x,y],n)=>[x+2*pi*n*q/m,y+2*pi*n*p/m],per:[p?0:2*pi/Math.abs(q),q?0:2*pi/Math.abs(p)]})}
  return W}
function inverse(g,env={}){ // real point -> address, in one step. Not for typed rules, or a bent axis with a meeting point of its own
  let own=null;const sys=named(g);if(sys){const f=sys.flat&&wayFrom(sys);if(!f)return null;own={at:(x,y)=>{const a=f(x,y).slice(0,2);return sys.edge&&!sys.span.every(([p,q],i)=>a[i]>=p-sys.edge&&a[i]<=q+sys.edge)?[NaN,NaN]:a},same:sys.also||(()=>null),per:sys.turn||[0,0]}}else if(g.own){if(!/^w=/.test(g.own[0]))return null;const w=warps(g).at(-1);try{const f=w.f.slice(0,2).map(a=>comp(a,env));own=turnBack((x,y)=>f.map(k=>k(x,y,0)))}catch{}if(!own)return null}
  const B=rings(g,true);if(!B)return null;const W=undo_(g);if(own)W.push(own);const last=W.at(-1),base=(q,z)=>B.addr(q[0],q[1],z),down=(q,i)=>{for(;i>=0;i--)q=W[i].at(q[0],q[1]);return base(q)};
  const pair=rings(g)?.other,at=(X,Y)=>down([X,Y],W.length-1),ray=W.length?-1:B.fam.findIndex(f=>f.type==='ray'),s=ray<0?0:g['xy'[ray]+'s'],T=ray<0?0:B.fam[ray].lim[1]*2;
  const side=p=>pair&&!B.front(p[0],p[1]),same=last?(X,Y,n)=>{let q=last.same(last.at(X,Y),n);if(!q)return q;for(let i=W.length-2;i>=0;i--)q=W[i].at(q[0],q[1]);return[...base(q),side(q)]}:ray<0?null:(X,Y,n)=>{const q=at(X,Y);q[ray]=unspace(s,space(s,q[ray])+n*T);return q};
  const plain=!g.xk&&!g.yk&&!g.xm&&!g.ym&&!g.xs&&!g.ys&&g.xd===90&&g.yd===0,per=W.length===1&&plain?last.per:!W.length&&ray>=0&&!s?[0,1].map(j=>j===ray?T:0):[0,0];
  const box=([x0,x1,y0,y1])=>{const o=[[Infinity,-Infinity],[Infinity,-Infinity]],put=(v,j)=>{if(isFinite(v)){o[j][0]=Math.min(o[j][0],v);o[j][1]=Math.max(o[j][1],v)}};
    for(let i=0;i<=30;i++)for(let k=0;k<=30;k++)at(x0+(x1-x0)*i/30,y0+(y1-y0)*k/30).forEach(put);
    if(!W.length)B.fam.forEach((f,j)=>{const c=f.c||f.M;if(c&&c[0]>=x0&&c[0]<=x1&&c[1]>=y0&&c[1]<=y1)B.lim[j].forEach(v=>put(v,j))});per.forEach((T,j)=>{if(T&&o[j][1]-o[j][0]>.8*T)o[j]=[-T/2,T/2]});return o.map(([a,b])=>a<=b?[a,b]:[0,0])};
  const front=pair&&((X,Y)=>{let q=[X,Y];for(let i=W.length-1;i>=0;i--)q=W[i].at(q[0],q[1]);return B.front(q[0],q[1])}); // front: is this spot on the origin's side, or the mirrored one?
  return{at,same,box,per,front,two:pair&&B.two,lines:W.length?null:B,system:plain?sys:null}}
function evenStep(T,step){const n=nice(step),k=T/n;if(T<100&&k>=2&&Math.abs(k-Math.round(k))<1e-9)return n;return T/(12*2**Math.max(0,Math.round(Math.log2(T/12/step))))} // lines on a closed direction meet up evenly all the way round
function gridSteps(I,box,step){const per=I.even||I.per;return box.map(([a,b],j)=>per[j]&&!(I.even&&per[j]<step)?evenStep(per[j],Math.min(step,(b-a)/6||step)):b-a>0&&((b-a)/step<3||a*b>0&&(b-a)/step>60)?nice((b-a)/10):step)}
const nice=r=>{r/=1.001;const e=10**Math.floor(Math.log10(r)+1e-9),k=r/e;return(k<=1?1:k<=2?2:k<=5?5:10)*e};
function decades(lo,hi,room){ // round numbers for a log axis: 1, 2, 3 ... 10, 20 ..., fewer when they crowd. room: screen dots for one power of ten
  const o=[],a=Math.floor(Math.log10(lo)+1e-9),b=Math.ceil(Math.log10(hi)-1e-9);if(!(b-a<600))return o;const every=Math.max(1,Math.ceil(24/room));for(let k=a;k<=b;k++)for(const d of room>150?[1,2,3,4,5,6,7,8,9]:room>70?[1,2,5]:k%every?[]:[1]){const v=+(d+'e'+k);if(v>=lo&&v<=hi)o.push([v,d])}return o}
function logLines(I,back,W,H,steps,small){ // log paper: straight lines, bunched towards each power of ten
  const p=back([0,0]),q=back([W,H]),A=I.at(p[0],q[1]),B=I.at(q[0],p[1]),out=[];
  for(const j of[0,1]){const lo=A[j],hi=B[j],size=j?H:W,f=I.system.log[j]?Math.log10:v=>v,[a,b]=[f(lo),f(hi)],at=v=>{const t=(f(v)-a)/(b-a)*size;return j?H-t:t};
    const l=I.system.log[j]&&b-a>=1?decades(lo,hi,small?1e9:size/(b-a)).map(([v,d])=>[v,d===1?1:3]):((s,s2=small?s/2:s)=>Array.from({length:Math.max(0,Math.min(2000,Math.floor(hi/s2)-Math.ceil(lo/s2)+1))},(_,i)=>{const n=Math.ceil(lo/s2)+i;return[n*s2,small&&n%2?3:1]}))(I.system.log[j]?nice((hi-lo)/10):steps[j]);
    for(const[v,rank]of l){const t=at(v);out.push({j,rank,axis:v===(I.system.log[j]?1:0),value:v,pts:j?[[0,t],[W,t]]:[[t,0],[t,H]]})}}
  return out}
function mend(l){ // short pieces of the same line, joined up. A stretch too short to read as anything but a dash takes on the look of the line around it
  const at=new Map(),key=(p,e)=>p.j+'|'+p.value+'|'+p.edge[e],far=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);l.forEach((p,i)=>{for(const e of[0,1]){const k=key(p,e),q=at.get(k);q?q.push([i,e]):at.set(k,[[i,e]])}});const used=new Uint8Array(l.length),out=[];
  for(let i=0;i<l.length;i++){if(used[i])continue;used[i]=1;const path=[[i,0]];for(const end of[1,0])for(;;){const[c,e]=end?path.at(-1):path[0],n=at.get(key(l[c],end?1-e:e)).find(([q])=>!used[q]);if(!n)break;used[n[0]]=1;end?path.push([n[0],n[1]]):path.unshift([n[0],1-n[1]])}
    const len=path.map(([q])=>far(...l[q].pts)),total=len.reduce((a,b)=>a+b,0),shut=path.length>2&&key(l[path[0][0]],path[0][1])===key(l[path.at(-1)[0]],1-path.at(-1)[1]);let runs=[];path.forEach(([q],n)=>{const r=l[q].rank,w=runs.at(-1);w&&w.rank===r?(w.len+=len[n],w.n++):runs.push({rank:r,len:len[n],n:1})});
    if(total<40&&!shut&&runs.length<2&&runs[0].rank>1)continue;while(runs.length>1){let s=0;runs.forEach((r,n)=>{if(r.len<runs[s].len)s=n});if(runs[s].len>=(runs[s].rank?55:90))break;const a=runs[s-1],b=runs[s+1],to=!a?b:!b?a:a.len>b.len?a:b;to.len+=runs[s].len;const pieces=[];for(const[n,r]of runs.entries()){const rank=n===s?to.rank:r.rank,w=pieces.at(-1);w&&w.rank===rank?(w.len+=n===s?0:r.len,w.n+=r.n):pieces.push({rank,len:n===s?0:r.len,n:r.n})}runs=pieces}
    let n=0;const v=l[i];for(const r of runs){const part=path.slice(n,n+=r.n);if(!r.rank)continue;out.push({j:v.j,rank:r.rank,axis:v.axis,value:v.value,pts:[l[part[0][0]].pts[part[0][1]],...part.map(([q,e])=>l[q].pts[1-e])]})}}
  return out}
function fieldLines(I,back,W,H,steps,{small=true,fast=false,rough=1}={}){ // lines of a bent grid: the address of every spot, cut at round numbers. Finer lines come in wherever there is room
  if(I.system?.log)return logLines(I,back,W,H,steps,small);
  const D=Math.max(fast?11:7,Math.sqrt(W*H/(fast?5000:14000)))*rough,nx=Math.ceil(W/D),ny=Math.ceil(H/D),V=nx+1,node=[],at=(i,j)=>I.at(...back([i*D,j*D])),out=[];for(let j=0;j<=ny;j++){hurry();for(let i=0;i<=nx;i++)node.push(at(i,j))}
  const calm=(c,m)=>[0,1].every(j=>{const v=c.map(q=>q[j]),d=Math.max(...v)-Math.min(...v);return Math.abs((v[0]+v[1]+v[2]+v[3])/4-m[j])<=.16*d+1e-12}),span=[0,1].map(j=>I.per[j]||0);
  const bits=[],kept=new Map(),keep=(X,Y,n,f)=>{const k=(X*32|0)*2097152*8+(Y*32|0)*8+n+2;let v=kept.get(k);if(!v)kept.set(k,v=f()||0);return v},spot_=(X,Y)=>keep(X,Y,0,()=>I.at(...back([X,Y])));let left=16000;const finer=(x,y,s,deep)=>{ if(left--<0)return; // a square with a break, a kink or a seam in it is cut into smaller ones, so only a sliver is left out
    const m=spot_(x+s/2,y+s/2),xy=[[0,0],[1,0],[1,1],[0,1]];let c=xy.map(([a,b])=>spot_(x+a*s,y+b*s));if(!calm(c,m)&&I.same)c=xy.map(([a,b])=>{const X_=x+a*s,Y_=y+b*s;let q0=spot_(X_,Y_),d=Math.hypot(q0[0]-m[0],q0[1]-m[1]);for(const n of[-1,1,-2,2]){const q=keep(X_,Y_,n,()=>I.same(...back([X_,Y_]),n)),e=q?Math.hypot(q[0]-m[0],q[1]-m[1]):Infinity;if(e<d){d=e;q0=q}}return q0});
    if(!calm(c,m)){if(deep)for(const[a,b]of xy)finer(x+a*s/2,y+b*s/2,s/2,deep-1);return}
    for(const k of[0,1]){const v=c.map(q=>q[k]),lo=Math.min(...v),hi=Math.max(...v),g=Math.hypot(v[1]-v[0]+v[2]-v[3],v[3]-v[0]+v[2]-v[1])/2/s;if(!(g>0)||!isFinite(lo+hi))continue;const e_=Math.log2((small?12:26)*g/steps[k])-1e-9,e=Math.max(-40,Math.ceil(e_)),spare=e_-e+1<.6,t0=steps[k]*2**(e-spare);if((hi-lo)/t0>40)continue;
      for(let n=Math.ceil(lo/t0);n*t0<=hi;n++){const u=n*t0,weak=spare&&n%2!==0;if(span[k]&&Math.abs(u+(I.off?.[k]||0))>span[k]/2+1e-9)continue;let q=n,t=t0;while(q&&q%2===0&&t/g<60){q/=2;t*=2}const p=[];for(let r=0;r<4;r++){const a=v[r],b=v[(r+1)%4];if((a<u)===(b<u))continue;const A=xy[r],B=xy[(r+1)%4],w=(u-a)/(b-a);p.push([x+(A[0]+(B[0]-A[0])*w)*s,y+(A[1]+(B[1]-A[1])*w)*s])}for(let r=0;r+1<p.length;r+=2)bits.push({j:k,axis:n===0,value:u,pts:[p[r],p[r+1]]})}}},dropped=(i,j)=>{if(!fast)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])finer((i+a/2)*D,(j+b/2)*D,D/2,2)};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){if(!(i%8))hurry();let c=[node[j*V+i],node[j*V+i+1],node[(j+1)*V+i+1],node[(j+1)*V+i]];const m=at(i+.5,j+.5),xy=[[0,0],[1,0],[1,1],[0,1]];let get=null;
    if(!calm(c,m)){if(!I.same){dropped(i,j);continue} // a seam runs through here, so take the equivalent addresses that sit closest together
      get=(X,Y)=>{let b=I.at(X,Y),d=Math.hypot(b[0]-m[0],b[1]-m[1]);for(const n of[-1,1,-2,2]){const q=I.same(X,Y,n);if(!q)continue;const e=Math.hypot(q[0]-m[0],q[1]-m[1]);if(e<d){d=e;b=q}}return b};c=xy.map(([a,b])=>get(...back([(i+a)*D,(j+b)*D])));if(!calm(c,m)){dropped(i,j);continue}}
    for(const k of[0,1]){const v=c.map(q=>q[k]),lo=Math.min(...v),hi=Math.max(...v),g=Math.hypot(v[1]-v[0]+v[2]-v[3],v[3]-v[0]+v[2]-v[1])/2/D;if(!(g>0)||!isFinite(lo+hi))continue;
      const e_=Math.log2((small?12:26)*g/steps[k])-1e-9,e=Math.max(-40,Math.ceil(e_)),spare=!fast&&e_-e+1<.6,s=steps[k]*2**(e-spare);for(let n=Math.ceil(lo/s);n*s<=hi;n++){const u=n*s,weak=spare&&n%2!==0;if(span[k]&&Math.abs(u+(I.off?.[k]||0))>span[k]/2+1e-9)continue;let q=n,t=s;while(q&&q%2===0&&t/g<60){q/=2;t*=2}
        const p=[],id=[];for(let r=0;r<4;r++){const a=v[r],b=v[(r+1)%4];if((a<u)===(b<u))continue;const A=xy[r],B=xy[(r+1)%4];let w=(u-a)/(b-a);if(!fast)for(let z=0;z<5;z++){const f=(get||I.at)(...back([(i+A[0]+(B[0]-A[0])*w)*D,(j+A[1]+(B[1]-A[1])*w)*D]))[k];let h=(u-f)/(b-a);if(!isFinite(h)||get&&Math.abs(h)>.3)break;h=Math.max(-.3,Math.min(.3,h));w=Math.max(0,Math.min(1,w+h));if(Math.abs(h)<.02)break}p.push([(i+A[0]+(B[0]-A[0])*w)*D,(j+A[1]+(B[1]-A[1])*w)*D]);id.push(r===0?2*(j*V+i):r===2?2*((j+1)*V+i):2*(j*V+i+(r===1))+1)}
        for(let r=0;r+1<p.length;r+=2)out.push({j:k,rank:weak?0:t/g>=38?1:t/g>=20?2:3,axis:n===0,value:u,pts:[p[r],p[r+1]],edge:[id[r],id[r+1]]})}}}
  if(fast)return out;const L=mend(out),ends=new Map();if(!bits.length)return L;for(const l of L){const k=l.j+'|'+l.value;let e=ends.get(k);if(!e)ends.set(k,e=[]);e.push([l.pts[0],l.rank],[l.pts.at(-1),l.rank])} // the small pieces go on only where they carry a line further
  for(const b of bits){let r=null,d=1.7*D;for(const[p,rank]of ends.get(b.j+'|'+b.value)||[]){const e=Math.hypot(p[0]-b.pts[0][0],p[1]-b.pts[0][1]);if(e<d){d=e;r=rank}}if(r!==null)L.push({...b,rank:r})}return L}
function seenBox(P,[x0,x1,y0,y1]){ // the addresses in view when there is no formula for going backwards: walk there from the origin in small steps
  const walk_=(q,from,to,n)=>{for(let i=1;i<=n;i++){const T=[from[0]+(to[0]-from[0])*i/n,from[1]+(to[1]-from[1])*i/n];for(let k=0;k<12;k++){const h=1e-6,p=P(...q),a=P(q[0]+h,q[1]),b=P(q[0],q[1]+h),A=(a[0]-p[0])/h,B=(b[0]-p[0])/h,C=(a[1]-p[1])/h,D=(b[1]-p[1])/h,d=A*D-B*C,u=T[0]-p[0],v=T[1]-p[1];if(Math.hypot(u,v)<1e-9)break;if(!(Math.abs(d)>1e-9))return null;q=[q[0]+(D*u-B*v)/d,q[1]+(A*v-C*u)/d]}const e=P(...q);if(!(Math.hypot(e[0]-T[0],e[1]-T[1])<1e-4*(1+Math.hypot(...T))))return null}return q};
  const mid=[(x0+x1)/2,(y0+y1)/2],size=Math.hypot(x1-x0,y1-y0),o=P(0,0),c=walk_([0,0],[o[0],o[1]],mid,Math.min(400,8+Math.ceil(Math.hypot(...mid)/size*24)));if(!c)return null;const box=[[c[0],c[0]],[c[1],c[1]]];let miss=0;
  for(let i=0;i<24;i++){const t=i/24*4,s=Math.floor(t),f=t-s,to=[[x0+(x1-x0)*f,y0],[x1,y0+(y1-y0)*f],[x1-(x1-x0)*f,y1],[x0,y1-(y1-y0)*f]][s],q=walk_(c,mid,to,14);if(!q){miss++;continue}q.forEach((v,j)=>{box[j][0]=Math.min(box[j][0],v);box[j][1]=Math.max(box[j][1],v)})}
  return miss>5||box.some(([a,b])=>b-a>40*size)?null:box.map(([a,b])=>[a-(b-a)*.06,b+(b-a)*.06])}
