// ---------- integrals and endless sums that say when there is no answer ----------
let CAREFUL=false,TROUBLE='';
function tanhSinh(f,a,b){ // copes with ends where f shoots up. Returns the value and how far the last two tries were apart
  const c=(b-a)/2;let last=NaN,s=0,h=1;const at=t=>{const u=Math.PI/2*Math.sinh(t),q=1/(1+Math.exp(2*Math.abs(u))),d=2*q*c,w=Math.PI/2*Math.cosh(t)/Math.cosh(u)**2,x=t<0?a+d:b-d;if(!(w>0)||d===0||x===a||x===b)return 0;const v=f(x);return isFinite(v)?v*w:0};
  for(let k=0;k<8;k++){for(let i=k?1:0;;i+=k?2:1){const t=i*h;if(t>6.2)break;s+=at(t)+(i?at(-t):0)}const v=s*h*c;if(k>2&&Math.abs(v-last)<=1e-12*(1+Math.abs(v)))return[v,Math.abs(v-last)];if(k<7){last=v;h/=2}else return[v,Math.abs(v-last)]}}
function split_(f,a,b,n=0){ // halve until each piece is easy, for steps and corners
  const m=(a+b)/2,G=(p,q)=>{let s=0;const h=(q-p)/2,c=(p+q)/2;[0,.5384693101056831,.9061798459386640].forEach((x,i)=>{const w=[.5688888888888889,.4786286704993665,.2369268850561891][i];s+=x?w*(f(c+h*x)+f(c-h*x)):w*f(c)});return s*h},A=G(a,b),B=G(a,m)+G(m,b),e=Math.abs(A-B);
  if(e<1e-13*(1+Math.abs(B))||n>38||b-a<1e-13)return[B,n>38?e:e/50];const[p,q]=[split_(f,a,m,n+1),split_(f,m,b,n+1)];return[p[0]+q[0],p[1]+q[1]]}
const speedUp=l=>{let e=[...l],p=new Array(l.length+1).fill(0),best=l.at(-1),was=Infinity;for(let k=1;k<l.length;k++){const n=[];for(let i=0;i+1<e.length;i++){const d=e[i+1]-e[i];n.push(p[i+1]+(Math.abs(d)<1e-300?1e300:1/d))}p=e;e=n;if(k%2===0&&e.length>1){const d=Math.abs(e.at(-1)-e.at(-2));if(d<was){was=d;best=e.at(-1)}}}return[best,was]}; // Wynn's epsilon rule for a sum that swings in on its answer
function slowEnd(f,a){ // for tails that fade too slowly to add up in x, like 1/(x ln(x)^2): step by powers of e instead, and finish with the matching power law
  const b=Math.max(a,2),h=u=>f(Math.exp(u))*Math.exp(u),base=a<b?careful(f,a,b):0,at=U=>{const p=Math.log(Math.abs(h(U/2)/h(U)))/Math.LN2;return[split_(h,Math.log(b),U)[0]+h(U)*U/(p-1),p]},[v,p]=at(600),[w]=at(300);if(p<1.0005){TROUBLE='diverges';return NaN}return Math.abs(v-w)<1e-8*(1+Math.abs(v))?base+v:null}
function toEnd(f,a){ // f from a to infinity
  const N=6000,L=240,s=Array.from({length:N+1},(_,i)=>f(a+L*i/N)),cut=[];for(let i=1;i<=N;i++)if(s[i-1]*s[i]<0){const t=root(k=>f(a+L*(i-1+k)/N),s[i-1],s[i]);if(t!==null)cut.push(a+L*(i-1+t)/N)}
  if(cut.length>9){const z=cut.slice(0,60),part=[];let sum=careful(f,a,z[0]);for(let i=1;i<z.length;i++){const v=tanhSinh(f,z[i-1],z[i])[0];part.push(Math.abs(v));sum+=v;z[i-1]=sum}const k=part.length;if(!(part[k-1]<.93*part[k>>2]))return void(TROUBLE='diverges')||NaN;const[v,e]=speedUp(z.slice(0,-1).slice(-24));if(!(e<1e-7*(1+Math.abs(v))))TROUBLE='unsure';return v}
  const at=[1e3,1e5,1e7].map(x=>f(a+x)),p=Math.log(Math.abs(at[1]/at[2]))/Math.log(100);if(at.some(v=>Number.isNaN(v))){TROUBLE='unsure';return NaN}if(at[2]!==0&&Math.abs(at[2])>1e-280&&!(p>1.0005)){TROUBLE='diverges';return at[2]>0?Infinity:-Infinity}
  const from=careful(f,a,a+1),g=u=>f(a+1/u)/u/u,[v,e]=tanhSinh(g,0,1);if(!(e<1e-8*(1+Math.abs(v)))){const w=split_(g,1e-9,1);if(!(w[1]+Math.abs(g(1e-9)*1e-9)<1e-8*(1+Math.abs(w[0])))){const q=slowEnd(f,a);if(q!==null)return q;TROUBLE||='unsure'}return from+w[0]}return from+v}
function careful(f,a,b){ // finds the spots where f runs off to infinity, and checks each one before adding anything up
  if(Number.isNaN(a)||Number.isNaN(b))return NaN;if(a===b)return 0;if(a>b)return-careful(f,b,a);if(a===-Infinity&&b===Infinity){const p=toEnd(f,0);return p+toEnd(x=>f(-x),0)}if(b===Infinity)return toEnd(f,a);if(a===-Infinity)return toEnd(x=>f(-x),-b);
  const n=2000,h=(b-a)/n,v=Array.from({length:n+1},(_,i)=>Math.abs(f(a+h*i))),mid=v.filter(isFinite).sort((x,y)=>x-y)[n>>1]||0,ends=[a],big=x=>{const q=Math.abs(f(x));return isFinite(q)?q:1e300};
  if(v.filter(q=>Number.isNaN(q)).length>3){TROUBLE='nowhere';return NaN}
  for(let i=1;i<n;i++)if(!isFinite(v[i])||v[i]>=(v[i-1]||0)&&v[i]>=(v[i+1]||0)&&v[i]>8*(mid+1e-9)){let p=a+h*(i-1),q=a+h*(i+1);if(!isFinite(v[i]))p=q=a+h*i;else for(let k=0;k<90;k++){const m=p+(q-p)*.382,w=p+(q-p)*.618;big(m)<big(w)?p=m:q=w}const x=(p+q)/2;if(!isFinite(v[i])||big(x)>1e6*(mid+1))ends.push(near_(x)===x||Math.abs(near_(x)-x)<1e-9?near_(x):x)}
  ends.push(b);let sum=0;for(let i=1;i<ends.length;i++){const[p,q]=[ends[i-1],ends[i]];if(!(q-p>1e-12))continue;
    for(const[at,s]of[[p,1],[q,-1]]){const d=[1e-5,1e-7,1e-9].map(e=>Math.abs(f(at+s*e*(q-p)))),r=Math.log(d[2]/d[1])/Math.log(100);if(d[2]>1e3*(mid+1e-9)&&d[2]>d[1]&&d[1]>d[0]&&r>.995){TROUBLE='diverges';return NaN}}
    let[t,e]=tanhSinh(f,p,q);if(!(e<1e-10*(1+Math.abs(t))))[t,e]=split_(f,p,q);if(!(e<1e-7*(1+Math.abs(t))))TROUBLE||='unsure';sum+=t}
  return sum}
function endless(f,a){ // f(a) + f(a+1) + ... without end
  let s=0,calm=0,k=a,swing=0;const part=[];for(;k<a+3000;k++){const v=f(k);if(!isFinite(v)){if(calm||k>a+20&&Math.abs(part.at(-1)-part.at(-9))<1e-12*(1+Math.abs(s)))return s;TROUBLE='diverges';return NaN}s+=v;part.push(s);if(!isFinite(s)){TROUBLE='diverges';return NaN}if(Math.abs(v)<=1e-17*Math.abs(s)){if(++calm>8)return s}else calm=0;if(k>a+2900&&v*f(k-1)<0)swing++}
  const big=k=>Math.abs(f(k));if(swing>80){if(!(big(a+2999)<.97*big(a+1000))){TROUBLE='diverges';return NaN}const[v,e]=speedUp(part.slice(0,30));if(!(e<1e-9*(1+Math.abs(v))))TROUBLE='unsure';return v}
  if(swing){TROUBLE='unsure';return s}const p=Math.log(big(2**14)/big(2**20))/Math.log(64);if(!(p>1.0005)){TROUBLE='diverges';return NaN} // like 1/n or bigger
  const n=k,h=1e-2*n,d1=(f(n+h)-f(n-h))/2/h;const rest=toEnd(f,n);if(!isFinite(rest)){if(TROUBLE==='diverges')return NaN;TROUBLE='unsure';return s}return s+rest+f(n)/2-d1/12} // the rest as an area, plus Euler's correction

// ---------- worked steps ----------
function workings(cmd,args,env={}){ // plain lines that show how an answer comes about
  const num_=Object.fromEntries(Object.entries(env).filter(([k,v])=>typeof v==='number'&&!['x','y','z','t'].includes(k)).map(([k,v])=>[k,N(v)])),fold_=a=>swap(a,num_),T=a=>tidy(a)??'…',B=a=>{const s=T(a);return/ /.test(s)?`(${s})`:s},out=[],say=(why,t='')=>out.push([why,t]);
  const pick=a=>{const L=letters(a);return['x','t','y','z','θ'].find(v=>L.has(v))||[...L][0]||'x'};
  if(cmd==='derivative'){const e=fold_(args[0]),v=args[1]?.[1]||pick(e),d=(a,deep=0)=>{const r=diff(a,v);if(!letters(a).has(v)||a[0]==='v'||deep>6)return r;const S=`slope of ${T(a)}`,u=a[1],w=a[2];
      if(a[0]==='+'){const l=[],go=b=>b[0]==='+'?(go(b[1]),go(b[2])):l.push(b);go(a);if(!poly_(a,v))l.forEach(b=>d(b,deep+1));say('Add up the slopes of the parts',`${S} = ${T(r)}`);return r}
      if(a[0]==='*'){if(!letters(u).has(v)||!letters(w).has(v)){const c=letters(u).has(v)?w:u,f=c===u?w:u;d(f,deep+1);say('A number in front just stays',`${S} = ${T(r)}`);return r}
        if(w[0]==='^'&&isN(w[2],-1)){const q=w[1];d(u,deep+1);d(q,deep+1);say('Quotient rule: (bottom × slope of top − top × slope of bottom) ÷ bottom²',`${S} = (${B(q)}*${B(diff(u,v))} - ${B(u)}*${B(diff(q,v))})/${B(q)}^2`);return r}
        d(u,deep+1);d(w,deep+1);say('Product rule: slope of first × second + first × slope of second',`${S} = ${B(diff(u,v))}*${B(w)} + ${B(u)}*${B(diff(w,v))}`);return r}
      if(a[0]==='^'&&!letters(w).has(v)){if(u[0]!=='v')d(u,deep+1);say(u[0]==='v'?'Power rule: bring the power down, then lower it by 1':'Power rule, then times the slope of the inside',`${S} = ${T(r)}`);return r}
      if(a[0]==='f'){if(w[0]!=='v')d(w,deep+1);say(w[0]==='v'?`Known slope of ${a[1]}`:`Chain rule: slope of ${a[1]} at the inside, times the slope of the inside`,`${S} = ${T(r)}`);return r}
      say('Work out this part',`${S} = ${T(r)}`);return r};d(e);return out}
  if(cmd==='solve'){const eq=args.filter(a=>a.sides);if(eq.length!==1||eq[0].ops[0]!=='=')return null;const[l,r]=eq[0].sides.map(fold_),v=args.find(a=>a[0]==='v')?.[1]||pick(['',l,r]);let c=poly_(['+',l,['*',N(-1),r]],v);if(!c||c.length<2)return null;c=c.map(near_);const n=numeric,sg=k=>k<0?' - ':' + ',P=c=>polyText(c,v);
    if(!isN(r,0))say('Move everything to one side',`${P(c)} = 0`);
    while(c.length>3){let q=null;for(const x of polyRoots(c).filter(p=>!p[1]).map(p=>near_(p[0])))if(Number.isInteger(x*12)){q=x;break}if(q===null)return null;const d=[];let k=0;for(let i=c.length-1;i>0;i--){k=c[i]+k*q;d.unshift(near_(k))}say(`${v} = ${n(q)} makes it zero, so divide by that part`,`(${v}${sg(-q)}${n(Math.abs(q))})(${P(d)}) = 0`);c=d}
    if(c.length===2){say(`Take ${n(Math.abs(c[0]))} ${c[0]<0?'to the other side':'away from both sides'}`,`${P([0,c[1]])} = ${n(-c[0])}`);if(c[1]!==1)say(`Divide both sides by ${n(c[1])}`,`${v} = ${n(-c[0]/c[1])}`);return out}
    const[C,b,a]=c,D=near_(b*b-4*a*C);say('Compare with a'+v+'^2 + b'+v+' + c = 0',`a = ${n(a)}, b = ${n(b)}, c = ${n(C)}`);say('Work out b^2 - 4ac',`(${n(b)})^2 - 4*(${n(a)})*(${n(C)}) = ${n(D)}`);say(`Use ${v} = (-b ± sqrt(b^2 - 4ac))/(2a)`,`${v} = (${n(-b)} ± sqrt(${n(D)}))/${n(2*a)}`);
    if(D<0){say('A minus number under the root gives two complex answers',polyRoots(c).map(p=>`${v} = ${cshow(...p)}`).join(',  '));return out}const s=[(-b-Math.sqrt(D))/2/a,(-b+Math.sqrt(D))/2/a].sort((p,q)=>p-q);say(D?'The two answers':'Both answers are the same',[...new Set(s.map(x=>`${v} = ${n(near_(x))}`))].join(',  '));return out}
  if(cmd==='antiderivative'){const e=fold_(args[0]),v=args[1]?.[1]||pick(e),parts=[],go=b=>b[0]==='+'?(go(b[1]),go(b[2])):parts.push(b);const p=poly_(e,v);if(p)p.forEach((k,i)=>k&&parts.unshift(times(N(k),i===0?N(1):i===1?['v',v]:['^',['v',v],N(i)])));else go(e);if(parts.length>1)say('Split it into parts and do each one',parts.map(T).join(',  '));
    const known={sin:['cos',-1],cos:['sin',1],exp:['exp',1],sinh:['cosh',1],cosh:['sinh',1]};for(let b of parts){let k=1;while(b[0]==='*'&&(!letters(b[1]).size||!letters(b[2]).size)){const c=letters(b[1]).size?b[2]:b[1];k*=comp(c)();b=c===b[1]?b[2]:b[1]}if(!letters(b).size){say('A plain number gains an '+v,`${numeric(near_(k*comp(b)()))}${v}`);continue}
      const pw=b[0]==='v'?1:b[0]==='^'&&b[1][0]==='v'&&b[2][0]==='n'?b[2][1]:null;if(pw===-1){say(`1/${v} gives a logarithm`,`${k===1?'':numeric(k)}ln(abs(${v}))`);continue}if(pw!==null){say('Raise the power by 1, then divide by the new power',`${T(times(N(k),b))} becomes ${T(times(N(k/(pw+1)),['^',['v',v],N(pw+1)]))}`);continue}
      const f=b[0]==='^'&&isN(b[1],Math.E)?['f','exp',b[2]]:b,c=f[0]==='f'&&known[f[1]]&&poly_(f[2],v);if(c&&c.length===2){say(c[1]===1?`Known answer for ${f[1]}`:`Known answer for ${f[1]}, divided by the ${numeric(c[1])} inside`,`${T(times(N(k),b))} becomes ${T(times(N(k*known[f[1]][1]/c[1]),['f',known[f[1]][0],f[2]]))}`);continue}return null}
    say('Add C, because any constant has slope 0');return out}
  return null}
