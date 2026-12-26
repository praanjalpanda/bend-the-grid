// ---------- 4. Find curves, areas and surfaces ----------
function root(f,a,b){ // f changes sign between 0 and 1: home in on where. Where f jumps, like 1/x at 0, there is no real crossing
  if(!isFinite(a-b))return null;const gap=Math.abs(a-b);let lo=0,hi=1,m;
  {let p=0,q=1,u=a,w=b,side=0;for(let i=0;i<6;i++){const t=q-w*(q-p)/(w-u);if(!(t>p&&t<q))break;const v=f(t);if(!isFinite(v))return null; // straight-line guesses first. They only count where f really passes through 0, so a jump goes on to the halving below
    if(Math.abs(v)<=1e-5*gap){const h=1/512,k=f(t>.5?t-h:t+h);if(isFinite(k)&&Math.abs(k-v)<=gap*.05&&(k>=0)===((t>.5?a:b)>=0))return t;break}
    if(v>=0===u>=0){p=t;u=v;if(side===1)w/=2;side=1}else{q=t;w=v;if(side===2)u/=2;side=2}}}
  for(let i=0;i<14;i++){m=(lo+hi)/2;const v=f(m);if(!isFinite(v))return null;if(v>=0===a>=0){lo=m;a=v}else{hi=m;b=v}}
  return Math.abs(a-b)<=gap*.1?lo+(hi-lo)*(a===b?.5:a/(a-b)):null}
function contour(F,x0,x1,y0,y1,N=300){
  const dx=(x1-x0)/N,dy=(y1-y0)/N,W=N+1,v=new Float64Array(W*W),out=[];
  const at_=(i,j)=>v[j*W+i]=F(x0+i*dx,y0+j*dy);
  let known=null;if(N%2||N<150)for(let j=0;j<W;j++){hurry();for(let i=0;i<W;i++)at_(i,j)}
  else{known=new Uint8Array(W*W); // every second spot first. The rest only where the value could reach 0: next to a change of sign, near a hole, or where it is small beside how fast it changes
    const M=N/2,on=new Uint8Array(M*M);for(let j=0;j<W;j+=2){hurry();for(let i=0;i<W;i+=2){at_(i,j);known[j*W+i]=1}}
    for(let j=0;j<M;j++)for(let i=0;i<M;i++){const a=v[2*j*W+2*i],b=v[2*j*W+2*i+2],c=v[(2*j+2)*W+2*i],d=v[(2*j+2)*W+2*i+2],lo=Math.min(a,b,c,d),hi=Math.max(a,b,c,d);if(!(lo>0||hi<0)||!isFinite(hi-lo)||Math.min(Math.abs(lo),Math.abs(hi))<=2*(hi-lo))for(let q=Math.max(0,j-1);q<=Math.min(M-1,j+1);q++)for(let p=Math.max(0,i-1);p<=Math.min(M-1,i+1);p++)on[q*M+p]=1}
    for(let j=0;j<=N;j++){hurry();for(let i=0;i<=N;i++){if(!(i%2||j%2))continue;const a=Math.min(M-1,i>>1),b=Math.min(M-1,j>>1),p=i%2?a:Math.max(0,(i>>1)-1),q=j%2?b:Math.max(0,(j>>1)-1);if(on[b*M+a]||on[q*M+p]||on[b*M+p]||on[q*M+a]){at_(i,j);known[j*W+i]=1}else v[j*W+i]=v[(j-j%2)*W+i-i%2]}}}
  const same=new Map(),cut=(i,j,k,l)=>{const a=v[j*W+i],b=v[l*W+k];if(!(a>=0&&b<0||a<0&&b>=0))return;
    const X=x0+i*dx,Y=y0+j*dy,p=(k-i)*dx,q=(l-j)*dy,g=.02*Math.abs(a-b),least=Math.min(Math.abs(a),Math.abs(b))/2;
    let c=0,d=1,u=a,w=b,side=0;for(let n=0;n<4;n++){const t=(c*w-d*u)/(w-u),s=F(X+p*t,Y+q*t);if(!s||!isFinite(s))break; // straight-line guesses. Next to a jump or a pole the value never gets small beside both ends, so those go on to the careful way
      const m=Math.abs(s);if(m<=g&&m<=least){const r=s>=0===a>=0?t+s/(s-w)*(d-t):c+(t-c)*u/(u-s);return[X+p*r,Y+q*r]}
      if(s>=0===a>=0){c=t;u=s;if(side===1)w/=2;side=1}else{d=t;w=s;if(side===2)u/=2;side=2}}
    const t=root(t=>F(X+p*t,Y+q*t),a,b);if(t===null)return;if(t&&t!==1)return[X+p*t,Y+q*t];const n=t?l*W+k:j*W+i;if(!same.has(n))same.set(n,[X+p*t,Y+q*t]);return same.get(n)}; // a crossing right on a corner is one spot for all four sides
  let top=[];for(let j=0;j<N;j++){hurry();const low=[];let left=cut(0,j,0,j+1);for(let i=0;i<N;i++){const up=j?top[i]:cut(i,j,i+1,j),right=cut(i+1,j,i+1,j+1),down=low[i]=cut(i,j+1,i+1,j+1),p=[up,right,down,left].filter(Boolean);left=right;
    if(p.length>=2)out.push(p[0],p[1]);if(p.length===4)out.push(p[2],p[3])}top=low}
  out.seen={v,known,N};return out}
// ---------- filling the view with grid lines (2D) ----------
const turnOf=(P,x,y,h=1e-4)=>{const a=P(x-h,y),b=P(x+h,y),c=P(x,y-h),d=P(x,y+h);return(b[0]-a[0])*(d[1]-c[1])-(b[1]-a[1])*(d[0]-c[0])}; // its sign flips where the grid folds back over itself
function gridLines(P,px,box,step,M,{small=true,deep=3,view=[0,0,1,1],plain=false,fold=false,own=false,loops=[false,false],far_side=true,extra=[0,0],near=null}={}){if(near)box=near; // lines for both families. Finer ones appear only where cells are big on screen, and crowded ones are dropped
  const out=[],s0=Math.sign(turnOf(P,0,0))||1,[vx,vy,vw,vh]=view,seen=p=>p[0]>vx-40&&p[1]>vy-40&&p[0]<vx+vw+40&&p[1]<vy+vh+40,far=plain?0:own?1:6,reach_=own?6*(vw+vh):1e12,per=own?60:14;
  const along=[0,1].map(j=>{const[lo,hi]=box[j],t=[];if(near)return Array.from({length:241},(_,i)=>lo+(hi-lo)*i/240);for(let e=far;e>0;e--)for(let i=0;i<per;i++)t.push(-M*2**(e-i/per));for(let i=0;i<=120;i++)t.push(-M+2*M*i/120);for(let e=0;e<far;e++)for(let i=1;i<=per;i++)t.push(M*2**(e+i/per));
    const a=Math.max(lo,-M*64),b=Math.min(hi,M*64),mid=t.filter(v=>v>a&&v<b);if(loops[j]&&b-a<8*M)return Array.from({length:241},(_,i)=>a+(b-a)*i/240);if(b-a<2*M)return Array.from({length:121},(_,i)=>a+(b-a)*i/120);return[a,...mid,b]});
  const add_=(j,n,gap,least,rank)=>{const k=1-j,whole=loops[k];if(n<box[j][0]||n>box[j][1])return;const at=t=>j?P(t,n):P(n,t),side=(t,s)=>j?P(t,n+s):P(n+s,t),far_h=own?4096:64,h=gap/far_h;
    let tight=false;const look_=t=>{const p=at(t);if(!p[4])return null;const q=px(p);if(!(Math.abs(q[0]-vx)+Math.abs(q[1]-vy)<reach_))return null;const a=px(side(t,-h)),b=px(side(t,h)),dt=(box[k][1]-box[k][0]>1e5?M:box[k][1]-box[k][0])*(own?1e-7:1e-5),c=px(at(t+dt)),w=[(b[0]-a[0])*far_h/2,(b[1]-a[1])*far_h/2],v=[c[0]-q[0],c[1]-q[1]],L=Math.hypot(...v),flip=(w[0]*v[1]-w[1]*v[0])*(j?-1:1)*-s0,turn=fold?flip:Math.abs(flip); // px flips y, so the sign flips too
      if(!far_side&&n&&!fold&&(loops[0]||loops[1])&&flip<0)return null;if(whole)return[q,turn/L,flip<0];if(!(turn>0))return null;const o=[q,turn/L,!fold&&(loops[0]||loops[1])&&flip<0];return turn/L>=least?o:tight?{tight:o}:null},look=t=>{const r=look_(t);return r?.tight?null:r};
    let ts=along[k];let hit=false;for(let i=0;i<ts.length&&!hit;i+=6){const r=look(ts[i]);hit=!!r&&seen(r[0])}if(!hit&&rank>1)return;if(whole&&least){const w=ts.filter((_,i)=>i%8===0).map(look).filter(Boolean).map(r=>r[1]).sort((a,b)=>a-b);if(!(w[w.length>>1]>=least))return}
    let run=[],was=null;const end=()=>{if(run.length>1&&(hit||run.some(seen)))out.push({j,rank,axis:n===0,back,pts:run});run=[]};let back=false;
    const edge=(g,b)=>{let r=null;for(let i=0;i<9;i++){const m=(g+b)/2,q=look(m);q?(g=m,r=q):b=m}return r};
    if(own){ // more spots where a typed rule bends a line sharply between two of them
      const spot=t=>{const p=at(t);return p[4]?px(p):null},o=[ts[0]],in_=p=>p&&p[0]>vx-60&&p[1]>vy-60&&p[0]<vx+vw+60&&p[1]<vy+vh+60,add=(a,b,p,q,d)=>{const m=(a+b)/2,r=d&&(in_(p)||in_(q))?spot(m):null;if(r&&p&&q){const u=q[0]-p[0],v=q[1]-p[1],w=r[0]-p[0],z=r[1]-p[1],L=Math.hypot(u,v);if(Math.abs(w*v-z*u)>1.2*(L||1)||Math.abs(w*u+z*v)>L*L*.75+1){add(a,m,p,r,d-1);add(m,b,r,q,d-1);return}}o.push(b)};let p=spot(ts[0]);for(let i=1;i<ts.length;i++){const q=spot(ts[i]),L=p&&q?Math.hypot(q[0]-p[0],q[1]-p[1]):0;add(ts[i-1],ts[i],p,q,L>4&&L<400?3:0);p=q}ts=o}
    // a line that is crowded for only a short way, as on a rough line, is not cut there
    tight=own;const L_=ts.map(look_);tight=false;for(let i=0;i<L_.length;i++){if(!L_[i]?.tight)continue;let e=i,d=0;while(L_[e]?.tight){const p=L_[e].tight[0],q=L_[e-1]&&(Array.isArray(L_[e-1])?L_[e-1]:L_[e-1].tight)[0];if(q)d+=Math.hypot(p[0]-q[0],p[1]-q[1]);e++}const keep=d<(rank===1?160:60)&&Array.isArray(L_[i-1])&&Array.isArray(L_[e]);for(let k=i;k<e;k++)L_[k]=keep?L_[k].tight:null;i=e}
    for(const[i,t]of ts.entries()){const r=L_[i];if(r){if(was&&!was.r){const e=edge(t,was.t);if(e)run.push(e[0])}if(run.length&&r[2]!==back){run.push(r[0]);end()}back=r[2];run.push(r[0])}else if(was?.r){const e=edge(was.t,t);if(e)run.push(e[0]);end()}was={t,r}}end()};
  for(const j of[0,1]){const top=loops[j]?Math.max(M,Math.min(2*M,Math.max(-box[j][0],box[j][1]))):M+extra[j],m=Math.ceil(top/step-1e-9),A=near?Math.ceil(box[j][0]/step):-m,B=near?Math.floor(box[j][1]/step):m;
    for(let i=A;i<=B;i++)add_(j,i*step,step,i?7:0,1);
    for(let e=1;e<=(near||loops[0]||loops[1]?0:far);e++){const s=step*2**e;for(let n=(Math.floor(M*2**(e-1)/s)+1)*s;n<=M*2**e;n+=s){add_(j,n,s,9,2);add_(j,-n,s,9,2)}} // far-out lines, wider and wider apart
    if(small)for(let l=1;l<=deep;l++){const s=step/2**l,k=2**l;for(let i=(A-1)*k;i<=(B+1)*k;i++)if(i%2)add_(j,i*s,s,l===1?11:24,2+l)}}
  return out}
function covers(P,g,rg){ // do the lines reach everywhere? With one looped axis they do when the other axis's lines all start from inside the loop
  if(g.xk&&g.yk)return false;const j=g.xk?0:1,m=P.axes.meet.find(q=>q[0]===(j?'x':'y'))?.[1];if(!m)return false;const[a,b]=rg[j];let sum=0,was=null;for(let i=0;i<=240;i++){const t=a+(b-a)*i/240,p=j?P.axes(0,t):P.axes(t,0),u=[p[0]-m[0],p[1]-m[1]];if(was)sum+=Math.atan2(was[0]*u[1]-was[1]*u[0],was[0]*u[0]+was[1]*u[1]);was=u}return Math.abs(sum)>6}
function touches(F,x0,x1,y0,y1,N=300,seen=null){ if(seen)N=seen.N;const lowest=(p,q,r,s)=>{let x=p,y=q,h=r,k=s,m=Math.abs(F(x,y));for(let i=0;i<90&&m;i++){let hit=false;for(const[a,b]of[[h,0],[-h,0],[0,k],[0,-k]]){const v=Math.abs(F(x+a,y+b));if(v<m){m=v;x+=a;y+=b;hit=true}}if(!hit){h/=2;k/=2}}return[x,y,m]}; // places where F reaches zero without crossing it, like (x-y)^2 = 0
  const dx=(x1-x0)/N,dy=(y1-y0)/N,W=N+1,v=seen?.v||new Float64Array(W*W),K=seen?.known,out=[];if(!seen)for(let j=0;j<W;j++)for(let i=0;i<W;i++)v[j*W+i]=F(x0+i*dx,y0+j*dy); // the tracer has already looked at every spot that matters
  for(let j=1;j<N;j++){hurry();for(let i=1;i<N;i++)for(const[a,b]of[[1,0],[0,1]]){if(K&&!(K[j*W+i]&&K[(j-b)*W+i-a]&&K[(j+b)*W+i+a]))continue;const c=v[j*W+i],l=v[(j-b)*W+i-a],r=v[(j+b)*W+i+a],m=Math.abs(c);if(!(m<=Math.abs(l)&&m<=Math.abs(r))||c>0&&(l<0||r<0)||c<0&&(l>0||r>0))continue;
    const s=Math.abs(l)+Math.abs(r);if(!(s>0)||!isFinite(s))continue;const bend=Math.abs(l)+Math.abs(r)-2*m,low=bend>0?m-(Math.abs(r)-Math.abs(l))**2/8/bend:m;if(low>.3*s)continue;
    let p=-1,q=1;const at=t=>[x0+(i+a*t)*dx,y0+(j+b*t)*dy],f=t=>Math.abs(F(...at(t)));for(let k=0;k<44;k++){const u=p+(q-p)*.382,w=p+(q-p)*.618,g=f(u),h=f(w);if(k>5&&Math.min(g,h)>8*s*(q-p)){p=NaN;break}g<h?q=w:p=u}
    if(p===p&&f((p+q)/2)<1e-7*s)out.push(at((p+q)/2));else if(a){const up=Math.abs(v[(j-1)*W+i]),dn=Math.abs(v[(j+1)*W+i]);if(m<=up&&m<=dn){const z=lowest(...at(0),dx,dy);if(z[2]<1e-9*(s+up+dn))out.push([z[0],z[1]])}}}}
  return out}
function chain(seg){ // loose pieces -> long lines
  const at=new Map(),used=new Uint8Array(seg.length/2),out=[],key=seg.seen?p=>p:p=>p[0]+','+p[1]; // the tracer hands the same spot to both squares, so there is no need to compare numbers
  seg.forEach((p,i)=>{const k=key(p);at.has(k)?at.get(k).push(i):at.set(k,[i])});
  const next=p=>{for(const i of at.get(key(p)))if(!used[i>>1]){used[i>>1]=1;return seg[i^1]}};
  for(let s=0;s<used.length;s++){if(used[s])continue;used[s]=1;const l=[seg[2*s],seg[2*s+1]];let p;while(p=next(l.at(-1)))l.push(p);const b=[];while(p=next(b.at(-1)||l[0]))b.push(p);out.push(b.reverse().concat(l))}
  return out}
function area(F,x0,x1,y0,y1,N=150,run=8){ // F >= 0 as small polygons; up to 8 full cells in a row are joined
  const dx=(x1-x0)/N,dy=(y1-y0)/N,W=N+1,v=new Float64Array(W*W),out=[];
  for(let j=0;j<W;j++)for(let i=0;i<W;i++){const f=F(x0+i*dx,y0+j*dy);v[j*W+i]=Number.isNaN(f)?-1e-9:f}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const c=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],f=c.map(([a,b])=>v[b*W+a]);if(f.every(q=>q<0))continue;const p=[];
    if(f.every(q=>q>=0)){let n=1;while(n<run&&i+n<N&&v[j*W+i+n+1]>=0&&v[(j+1)*W+i+n+1]>=0)n++;for(let k=0;k<=n;k++)p.push([x0+(i+k)*dx,y0+j*dy]);for(let k=n;k>=0;k--)p.push([x0+(i+k)*dx,y0+(j+1)*dy]);out.push(p);i+=n-1;continue}
    for(let k=0;k<4;k++){const a=f[k],b=f[(k+1)%4],[p0,q0]=c[k],[p1,q1]=c[(k+1)%4];if(a>=0)p.push([x0+p0*dx,y0+q0*dy]);if(a>=0!==b>=0){let t=a/(a-b);if(!isFinite(t))t=.5;p.push([x0+(p0+(p1-p0)*t)*dx,y0+(q0+(q1-q0)*t)*dy])}}
    out.push(p)}
  return out}
function crossings(A,B,cell=30){ // where two sets of lines (in pixels) cross
  const box=new Map(),out=[],each=(L,f)=>{for(const l of L)for(let i=1;i<l.length;i++){const[p,q]=[l[i-1],l[i]];const len=Math.hypot(p[0]-q[0],p[1]-q[1]);if(!(len<4000))continue;const s=new Set(),n=Math.ceil(len/cell*4)+1;for(let k=0;k<=n;k++)s.add(Math.floor((p[0]+(q[0]-p[0])*k/n)/cell)+','+Math.floor((p[1]+(q[1]-p[1])*k/n)/cell));f(p,q,s)}};
  each(A,(p,q,s)=>{for(const k of s)box.has(k)?box.get(k).push([p,q]):box.set(k,[[p,q]])});
  each(B,(p,q,s)=>{for(const k of s)for(const[a,b]of box.get(k)||[]){const ux=b[0]-a[0],uy=b[1]-a[1],vx=q[0]-p[0],vy=q[1]-p[1],d=ux*vy-uy*vx;if(Math.abs(d)<1e-9)continue;
    const t=((p[0]-a[0])*vy-(p[1]-a[1])*vx)/d,w=((p[0]-a[0])*uy-(p[1]-a[1])*ux)/d;if(t<0||t>1||w<0||w>1)continue;const r=[a[0]+ux*t,a[1]+uy*t];if(!out.some(o=>Math.hypot(o[0]-r[0],o[1]-r[1])<4))out.push(r)}});
  return out}
function address(P,to,box){ // real point -> grid address: nearest sample, then Newton steps
  if(P.addr||P.inv&&to.length===2){const q=P.addr?P.addr(...to):P.inv.at(...to);return q.every(isFinite)?q.map(v=>Math.abs(v)<1e-9?0:v):null}
  if(P.back&&to.length===3){const q=P.back(...to),p=P(...q);if(Math.hypot(...to.map((c,i)=>c-p[i]))<1e-6*(1+Math.hypot(...to)))return q}
  const n=box.length,M=n===2?60:16,gap=p=>Math.hypot(...to.map((c,i)=>c-p[i])),seeds=[];
  const scan=(q,i)=>{if(i===n){const p=P(...q);if(p[4]&&isFinite(gap(p)))seeds.push([gap(p),q]);return}for(let k=0;k<=M;k++)scan([...q,box[i][0]+(box[i][1]-box[i][0])*k/M],i+1)};scan([],0);
  seeds.sort((a,b)=>a[0]-b[0]||Math.hypot(...a[1])-Math.hypot(...b[1]));
  const size=box.map(([a,b])=>b-a),tries=[],found=[];for(const[,q]of seeds){if(tries.length>5)break;if(!tries.some(t=>t.every((v,i)=>Math.abs(v-q[i])<size[i]/M*3)))tries.push(q)} // well separated starts, because a looped grid can give one spot two addresses
  for(let q of tries){for(let it=0;it<30;it++){const p=P(...q),h=1e-6,J=q.map((_,j)=>{const r=[...q];r[j]+=h;const s=P(...r);return to.map((_,i)=>(s[i]-p[i])/h)}),A=to.map((c,i)=>[...J.map(v=>v[i]),c-p[i]]);
      for(let c=0;c<n;c++){let m=c;for(let r=c+1;r<n;r++)if(Math.abs(A[r][c])>Math.abs(A[m][c]))m=r;[A[c],A[m]]=[A[m],A[c]];if(Math.abs(A[c][c])<1e-12)break;for(let r=0;r<n;r++)if(r!==c){const f=A[r][c]/A[c][c];for(let k=c;k<=n;k++)A[r][k]-=f*A[c][k]}}
      const d=A.map((r,i)=>r[n]/r[i]);if(!d.every(isFinite))break;q=q.map((v,i)=>v+d[i])}
    if(gap(P(...q))<1e-7)found.push(q.map(v=>Math.abs(v)<1e-9?0:v))}
  const inside=found.filter(q=>q.every((v,i)=>v>=box[i][0]-1e-6*size[i]&&v<=box[i][1]+1e-6*size[i]));return inside.sort((a,b)=>Math.hypot(...a)-Math.hypot(...b))[0]??found[0]??null}
// Same idea in 3D: a surface F(x,y,z)=0 as triangles, by splitting each small cube into 6 tetrahedra.
function mesh(F,[[x0,x1],[y0,y1],[z0,z1]],N=44){
  const W=N+1,d=[(x1-x0)/N,(y1-y0)/N,(z1-z0)/N],val=new Float64Array(W**3),v=[],t=[],seen=new Map();
  const pos=n=>[x0+n%W*d[0],y0+(Math.floor(n/W)%W)*d[1],z0+Math.floor(n/W/W)*d[2]];
  for(let n=0;n<val.length;n++){if(!(n%W))hurry();val[n]=F(...pos(n))}
  const cut=(p,q)=>{if(p>q)[p,q]=[q,p];const key=p*val.length+q;if(seen.has(key))return seen.get(key);
    const A=pos(p),B=pos(q),at=s=>A.map((c,i)=>c+(B[i]-c)*s),s=root(s=>F(...at(s)),val[p],val[q]);let id=-1;
    if(s!==null){id=v.length/3;v.push(...at(s))}seen.set(key,id);return id};
  const off=[0,1,2,3,4,5,6,7].map(b=>(b&1)+(b>>1&1)*W+(b>>2)*W*W),T=[[0,1,3,7],[0,1,5,7],[0,2,3,7],[0,2,6,7],[0,4,5,7],[0,4,6,7]];
  const P3=i=>[v[3*i],v[3*i+1],v[3*i+2]],sub=(a,b)=>a.map((c,i)=>c-b[i]);
  for(let k=0;k<N;k++)for(let j=0;j<N;j++)for(let i=0;i<N;i++){if(!i)hurry();const o=i+j*W+k*W*W;let c=0;for(const q of off)if(val[o+q]>=0)c++;if(!c||c===8)continue;
    for(const tet of T){const hi=[],lo=[];for(const q of tet)(val[o+off[q]]>=0?hi:lo).push(o+off[q]);if(!hi.length||!lo.length)continue;
      const e=hi.length===2?[cut(hi[0],lo[0]),cut(hi[0],lo[1]),cut(hi[1],lo[1]),cut(hi[1],lo[0])]:hi.length===1?lo.map(q=>cut(hi[0],q)):hi.map(q=>cut(q,lo[0]));
      const up=sub(pos(hi[0]),pos(lo[0]));for(const[a,b,c]of e.length===4?[[0,1,2],[0,2,3]]:[[0,1,2]]){const f=[e[a],e[b],e[c]];if(f.includes(-1))continue;
        const n=cross(sub(P3(f[1]),P3(f[0])),sub(P3(f[2]),P3(f[0])));if(dot(n,up)<0)f.reverse();t.push(...f)}}}
  return{v,t}}
