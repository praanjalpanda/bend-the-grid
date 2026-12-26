// ---------- more functions that give a number or a list, so they work inside any formula ----------
// SOFT names only count as names right before a bracket, so ordinary letters next to each other still multiply.
const SOFT=new Set(),also=(to,more)=>{for(const k in more){to[k]=more[k];SOFT.add(k)}};
const EULER=.5772156649015329,nat=n=>Number.isInteger(n)&&n>=0;
const adding=(f,a,b,step=2)=>{const n=Math.max(1,Math.min(4000,Math.ceil(Math.abs(b-a)/step)));let s=0;for(let i=0;i<n;i++)s+=integrate(f,a+(b-a)*i/n,a+(b-a)*(i+1)/n);return s};

// whole numbers
let SIEVE=[2,3],SIEVED=4;
function primesTo(n){if(n>SIEVED){n=Math.min(2e7,Math.max(n,SIEVED*2));const no=new Uint8Array(n+1);SIEVE=[];for(let i=2;i<=n;i++){if(no[i])continue;SIEVE.push(i);for(let j=i*i;j<=n;j+=i)no[j]=1}SIEVED=n}return SIEVE}
const belowOrAt=(l,v)=>{let a=0,b=l.length;while(a<b){const m=a+b>>1;l[m]<=v?a=m+1:b=m}return a};
const table=(f,most)=>{const m=[];return n=>{if(!nat(n)||n>most)return NaN;for(let k=m.length;k<=n;k++)m.push(f(k,m));return m[n]}};
const powMod=(a,b,m)=>{if(![a,b,m].every(Number.isInteger)||b<0||m<1)return NaN;let r=1n,x=((BigInt(a)%BigInt(m))+BigInt(m))%BigInt(m),e=BigInt(b);const M=BigInt(m);while(e){if(e&1n)r=r*x%M;x=x*x%M;e>>=1n}return Number(r%M)};
also(FN,{
  trunc:Math.trunc,
  nextprime:x=>{if(!(x<1e13))return NaN;let k=Math.max(2,Math.floor(x)+1);while(!isPrime(k))k++;return k},prevprime:x=>{if(!(x>2&&x<1e13))return NaN;let k=Math.ceil(x)-1;while(!isPrime(k))k--;return k},
  prime:n=>{if(!whole(n)||n<1||n>1e6)return NaN;let top=n<6?13:Math.ceil(n*(Math.log(n)+Math.log(Math.log(n))));return primesTo(top)[n-1]},primepi:x=>x<2?0:x>2e7?NaN:belowOrAt(primesTo(Math.floor(x)),x),
  divisorsum:n=>whole(n)&&n>0&&n<1e12?LISTF.divisors([n]).reduce((a,b)=>a+b,0):NaN,isperfect:n=>whole(n)&&n>1&&n<1e12&&FN.divisorsum(n)===2*n?1:0,
  mobius:n=>{if(!whole(n)||n<1||n>1e13)return NaN;const f=factors(n);return new Set(f).size<f.length?0:f.length%2?-1:1},
  catalan:n=>{if(!nat(n)||n>499)return NaN;let r=1;for(let i=1;i<=n;i++)r=r*(4*i-2)/(i+1);return r<2**53?Math.round(r):r},
  bell:table((n,m)=>n?Array.from({length:n},(_,k)=>FN2.ncr(n-1,k)*m[k]).reduce((a,b)=>a+b,0):1,150),
  partitions:table((n,m)=>{if(!n)return 1;let s=0;for(let k=1;k*(3*k-1)/2<=n;k++){const g=k%2?1:-1;s+=g*m[n-k*(3*k-1)/2];if(n>=k*(3*k+1)/2)s+=g*m[n-k*(3*k+1)/2]}return s},1000),
  subfactorial:table((n,m)=>n<2?1-n:(n-1)*(m[n-1]+m[n-2]),170),lucas:table((n,m)=>n<2?2-n:m[n-1]+m[n-2],1400),
  bernoulli:table((n,m)=>{if(!n)return 1;if(n>1&&n%2)return 0;if(n>14){let z=1;for(let k=2;k<9;k++)z+=k**-n;return(n%4?2:-2)*z*fact(n)/(2*Math.PI)**n}let s=0;for(let k=0;k<n;k++)s+=FN2.ncr(n+1,k)*m[k];return-s/(n+1)},170),
  harmonic:n=>nat(n)?n<1e4?Array.from({length:n},(_,k)=>1/(n-k)).reduce((a,b)=>a+b,0):Math.log(n)+EULER+1/2/n-1/12/n/n:NaN,
  digitsum:n=>Number.isSafeInteger(n)?[...String(Math.abs(n))].reduce((s,c)=>s+ +c,0):NaN,collatz:n=>{if(!whole(n)||n<1||n>1e12)return NaN;let k=0;while(n>1&&k<5000){n=n%2?3*n+1:n/2;k++}return k},
  doublefact:n=>{if(!whole(n)||n<-1)return NaN;let r=1;for(let i=n;i>1;i-=2)r*=i;return r},birthday:n=>{if(!nat(n))return NaN;let p=1;for(let i=0;i<n;i++)p*=Math.max(0,1-i/365);return 1-p}
});
also(FN2,{logbase:(x,b)=>{const v=Math.log(x)/Math.log(b),k=Math.round(v);return Math.abs(v-k)<1e-14*(1+Math.abs(v))?k:v},nroot:(x,n)=>x<0&&Math.abs(n%2)===1?-((-x)**(1/n)):x**(1/n),modinverse:(a,m)=>{if(!whole(a)||!whole(m)||m<2)return NaN;let[p,q,s,t]=[((a%m)+m)%m,m,1,0];while(q){const k=Math.floor(p/q);[p,q,s,t]=[q,p-k*q,t,s-k*t]}return p===1?((s%m)+m)%m:NaN},
  stirling:(n,k)=>{if(!nat(n)||!nat(k)||n>100)return NaN;let r=[1];for(let i=1;i<=n;i++)r=Array.from({length:i+1},(_,j)=>j*(r[j]||0)+(r[j-1]||0));return r[k]??0},polygonal:(s,n)=>((s-2)*n*n-(s-4)*n)/2,
  dicesum:(n,s)=>{if(!whole(n)||n<1||n>60||!whole(s))return NaN;let p=[1];for(let i=0;i<n;i++){const q=Array(p.length+6).fill(0);p.forEach((v,j)=>{for(let d=1;d<7;d++)q[j+d]+=v/6});p=q}return p[s]||0}});

// special functions
const bern=[1/6,-1/30,1/42,-1/30,5/66,-691/2730,7/6];
const hurwitz=(s,x)=>{if(!(x>0))return NaN;let t=0;const M=12;for(let k=0;k<M;k++)t+=(x+k)**-s;const y=x+M;t+=y**(1-s)/(s-1)+y**-s/2;let c=s*y**(-s-1),f=2;for(let j=0;j<7;j++){t+=bern[j]/f*c;c*=(s+2*j+1)*(s+2*j+2)/y/y;f*=(2*j+3)*(2*j+4)}return t};
const E1=x=>{if(x<2){let s=-EULER-Math.log(x),t=1;for(let k=1;k<60;k++){t*=-x/k;s-=t/k}return s}let f=0;for(let k=120;k>0;k--)f=k/(1+k/(x+f));return Math.exp(-x)/(x+f)};
const airy=(x,second)=>{const a=.3550280538878172,b=.2588194037928068,z=2/3*Math.abs(x)**1.5,r3=Math.sqrt(3);
  if(x<6&&x>-8.5||second&&x<8&&x>0){let f=1,g=x,t=1,u=x;for(let k=1;k<90;k++){t*=x**3/(3*k)/(3*k-1);u*=x**3/(3*k)/(3*k+1);f+=t;g+=u}return second?r3*(a*f+b*g):a*f-b*g}
  const c=[1];for(let k=1;k<12;k++)c.push(c[k-1]*(6*k-5)*(6*k-3)*(6*k-1)/216/k/(2*k-1));const q=Math.sqrt(Math.PI)*Math.abs(x)**.25;if(x>0)return second?Math.exp(z)/q*c.reduce((s,v,k)=>s+v/z**k,0):Math.exp(-z)/2/q*c.reduce((s,v,k)=>s+v*(-1)**k/z**k,0);
  let p=0,o=0;c.forEach((v,k)=>{const w=v/z**k*(-1)**(k>>1);k%2?o+=w:p+=w});const w=z-Math.PI/4;return second?(-Math.sin(w)*p+Math.cos(w)*o)/q:(Math.cos(w)*p+Math.sin(w)*o)/q};
const agm=(a,b)=>{for(let i=0;i<40&&Math.abs(a-b)>1e-16*a;i++)[a,b]=[(a+b)/2,Math.sqrt(a*b)];return a};
const fresnelFar=a=>{const w=a*a%4*Math.PI/2,p=Math.PI*a*a,f=(1-3/p/p)/Math.PI/a,g=(1-15/p/p)/p/Math.PI/a;return[.5-f*Math.cos(w)-g*Math.sin(w),.5+f*Math.sin(w)-g*Math.cos(w)]};
also(FN,{
  erfc:erfc_,erfinv:p=>p>-1&&p<1?FNN.normalinv[2]((p+1)/2,0,1)/Math.SQRT2:Math.abs(p)===1?p*Infinity:NaN,
  digamma:x=>{if(x<=0)return Number.isInteger(x)?NaN:FN.digamma(1-x)-Math.PI/Math.tan(Math.PI*x);let s=0;while(x<10){s-=1/x;x++}const y=1/x/x;return s+Math.log(x)-1/2/x-y*(1/12-y*(1/120-y*(1/252-y*(1/240-y/132))))},
  zeta:s=>{if(s===1)return NaN;if(s<0)return Number.isInteger(s/2)?0:2**s*Math.PI**(s-1)*Math.sin(Math.PI*s/2)*gamma(1-s)*FN.zeta(1-s);if(s===0)return-.5;return hurwitz(s,1)},
  sinintegral:x=>{const a=Math.abs(x),v=a>400?Math.PI/2-Math.cos(a)/a*(1-2/a/a)-Math.sin(a)/a/a:adding(t=>t?Math.sin(t)/t:1,0,a);return x<0?-v:v},cosintegral:x=>x>0?x>400?Math.sin(x)/x*(1-2/x/x)-Math.cos(x)/x/x:EULER+Math.log(x)+adding(t=>t?(Math.cos(t)-1)/t:0,0,x):NaN,
  expintegral:x=>{if(!x)return-Infinity;if(x<0)return-E1(-x);if(x>40){let s=1,t=1;for(let k=1;k<x&&k<60;k++){t*=k/x;s+=t}return Math.exp(x)/x*s}let s=EULER+Math.log(x),t=1;for(let k=1;k<200;k++){t*=x/k;s+=t/k}return s},
  fresnels:x=>{const a=Math.abs(x),v=a>25?fresnelFar(a)[0]:adding(t=>Math.sin(Math.PI*t*t/2),0,a,.4/(1+a/4));return x<0?-v:v},fresnelc:x=>{const a=Math.abs(x),v=a>25?fresnelFar(a)[1]:adding(t=>Math.cos(Math.PI*t*t/2),0,a,.4/(1+a/4));return x<0?-v:v},
  airyai:x=>airy(x),airybi:x=>airy(x,true),ellipk:m=>m<1?Math.PI/2/agm(1,Math.sqrt(1-m)):m===1?Infinity:NaN,ellipe:m=>m<=1?adding(t=>Math.sqrt(Math.max(0,1-m*Math.sin(t)**2)),0,Math.PI/2,.1):NaN,
  lambertwlow:x=>{if(!(x>=-1/Math.E&&x<0))return NaN;let a=-750,b=-1;for(let i=0;i<200;i++){const m=(a+b)/2;m*Math.exp(m)<x?b=m:a=m}return(a+b)/2},hav:x=>Math.sin(x/2)**2,mollweide:v=>{let t=v;for(let i=0;i<60;i++){const d=(2*t+Math.sin(2*t)-Math.PI*Math.sin(v))/(2+2*Math.cos(2*t));if(!isFinite(d))break;t-=d;if(Math.abs(d)<1e-14)break}return Math.max(-Math.PI/2,Math.min(Math.PI/2,t))},versin:x=>1-Math.cos(x),sigmoid:x=>1/(1+Math.exp(-x))
});
const besselFar=(n,x,second)=>{const m=4*n*n,c=x-n*Math.PI/2-Math.PI/4;let t=1,p=1,q=0;for(let k=1;k<40;k++){const u=t*(m-(2*k-1)**2)/k/8/x;if(Math.abs(u)>Math.abs(t))break;t=u;if(k%2)q+=(k%4===1?1:-1)*t;else p+=(k%4===2?-1:1)*t;if(Math.abs(t)<1e-17)break}return Math.sqrt(2/Math.PI/x)*(second?Math.sin(c)*p+Math.cos(c)*q:Math.cos(c)*p-Math.sin(c)*q)},besselIsFar=(n,x)=>x>25+n*n/2; // Hankel's rule, for far out
const besselTail=(f,x)=>[0,.5,2,6,16,40,100,250,750].map(k=>Math.asinh(k/x)).reduce((s,t,i,l)=>i?s+adding(f,l[i-1],t,1):0,0); // it dies away within about 1/x
const climb=(n,x,a,b,next)=>{if(!nat(n)||n>500)return NaN;if(!n)return a;for(let k=1;k<n;k++)[a,b]=[b,next(k,a,b)];return b};
also(FN2,{
  legendre:(n,x)=>climb(n,x,1,x,(k,a,b)=>((2*k+1)*x*b-k*a)/(k+1)),hermite:(n,x)=>climb(n,x,1,2*x,(k,a,b)=>2*x*b-2*k*a),chebyshev:(n,x)=>climb(n,x,1,x,(k,a,b)=>2*x*b-a),laguerre:(n,x)=>climb(n,x,1,1-x,(k,a,b)=>((2*k+1-x)*b-k*a)/(k+1)),
  bessely:(n,x)=>{if(!(x>0))return NaN;if(besselIsFar(n,x))return besselFar(n,x,true);const g=Number.isInteger(n)?n%2?-1:1:Math.cos(n*Math.PI);return(adding(t=>Math.sin(x*Math.sin(t)-n*t),0,Math.PI,Math.min(1.6,10/(1+Math.abs(n)+x)))-besselTail(t=>(Math.exp(n*t)+g*Math.exp(-n*t))*Math.exp(-x*Math.sinh(t)),x))/Math.PI},
  polygamma:(m,x)=>m===0?FN.digamma(x):nat(m)&&m<60?(m%2?1:-1)*fact(m)*hurwitz(m+1,x):NaN,gammaregularized:(a,x)=>a>0&&x>=0?lowGamma(a,x):NaN
});
also(FNN,{betaregularized:[3,[],(a,b,x)=>!(a>0&&b>0&&x>=0&&x<=1)?NaN:x===0?0:x===1?1:lowBeta(x,a,b)],modpow:[3,[],powMod],roundto:[2,[],(x,d)=>{const k=10**Math.round(d);return Math.round(x*k*(1+1e-15))/k}]});

// chance: more shapes, and the way back from a chance to a value
const back_to=(cdf,lo,hi)=>p=>{if(!(p>=0&&p<=1))return NaN;let a=lo,b=hi;if(a===-Infinity){a=-1;while(cdf(a)>p&&a>-1e300)a*=2}if(b===Infinity){b=1;while(cdf(b)<p&&b<1e300)b*=2}for(let i=0;i<200;i++){const m=(a+b)/2;cdf(m)<p?a=m:b=m}return near_((a+b)/2)};
const pos=(...v)=>v.every(q=>q>0);
also(FNN,{
  geompdf:[2,[],(k,p)=>whole(k)&&k>=1?p*(1-p)**(k-1):0],geomcdf:[2,[],(k,p)=>k<1?0:-Math.expm1(Math.floor(k)*Math.log1p(-p))],
  hypergeompdf:[4,[],(k,N,K,n)=>{if(!whole(k)||k>K||k>n||n-k>N-K)return 0;const l=(a,b)=>lgam(a+1)-lgam(b+1)-lgam(a-b+1),v=FN2.ncr(K,k)*FN2.ncr(N-K,n-k)/FN2.ncr(N,n);return isFinite(v)&&v?v:Math.exp(l(K,k)+l(N-K,n-k)-l(N,n))}],nbinompdf:[3,[],(k,r,p)=>{if(!nat(k))return 0;const v=FN2.ncr(k+r-1,k)*p**r*(1-p)**k;return isFinite(v)&&v||!(p>0&&p<1)?v:Math.exp(lgam(k+r)-lgam(k+1)-lgam(r)+r*Math.log(p)+k*Math.log(1-p))}],
  lognormalpdf:[1,[0,1],(x,m,s)=>x>0?Math.exp(-(((Math.log(x)-m)/s)**2)/2)/x/s/Math.sqrt(2*Math.PI):0],lognormalcdf:[1,[0,1],(x,m,s)=>x>0?ncdf(Math.log(x),m,s):0],
  gammapdf:[2,[1],(x,a,b)=>x>0?Math.exp((a-1)*Math.log(x/b)-x/b-lgam(a))/b:0],gammacdf:[2,[1],(x,a,b)=>x>0?lowGamma(a,x/b):0],
  betapdf:[3,[],(x,a,b)=>x>0&&x<1?Math.exp((a-1)*Math.log(x)+(b-1)*Math.log(1-x)+lgam(a+b)-lgam(a)-lgam(b)):0],betacdf:[3,[],(x,a,b)=>x<=0?0:x>=1?1:lowBeta(x,a,b)],
  weibullpdf:[2,[1],(x,k,l)=>x>=0?k/l*(x/l)**(k-1)*Math.exp(-((x/l)**k)):0],weibullcdf:[2,[1],(x,k,l)=>x>0?1-Math.exp(-((x/l)**k)):0],
  cauchypdf:[1,[0,1],(x,m,s)=>1/Math.PI/s/(1+((x-m)/s)**2)],cauchycdf:[1,[0,1],(x,m,s)=>.5+Math.atan((x-m)/s)/Math.PI],logisticpdf:[1,[0,1],(x,m,s)=>{const e=Math.exp(-Math.abs((x-m)/s));return e/s/(1+e)**2}],logisticcdf:[1,[0,1],(x,m,s)=>1/(1+Math.exp(-(x-m)/s))],
  trianglepdf:[4,[],(x,a,c,b)=>x<a||x>b?0:x<c?2*(x-a)/(b-a)/(c-a):x>c?2*(b-x)/(b-a)/(b-c):2/(b-a)],
  tinv:[2,[],(p,k)=>back_to(x=>FNN.tcdf[2](x,k),-Infinity,Infinity)(p)],chiinv:[2,[],(p,k)=>back_to(x=>x>0?FNN.chicdf[2](x,k):0,0,Infinity)(p)],finv:[3,[],(p,a,b)=>back_to(x=>FNN.fcdf[2](x,a,b),0,Infinity)(p)],
  expinv:[1,[1],(p,l)=>-Math.log(1-p)/l],gammainv:[2,[1],(p,a,b)=>back_to(x=>FNN.gammacdf[2](x,a,b),0,Infinity)(p)],betainv:[3,[],(p,a,b)=>back_to(x=>FNN.betacdf[2](x,a,b),0,1)(p)],lognormalinv:[1,[0,1],(p,m,s)=>Math.exp(FNN.normalinv[2](p,m,s))],
  binominv:[3,[],(p,n,q)=>{for(let k=0;k<=n&&k<1e6;k++)if(FNN.binomcdf[2](k,n,q)>=p-1e-12)return k;return NaN}],poissoninv:[2,[],(p,l)=>{for(let k=0;k<1e5;k++)if(FNN.poissoncdf[2](k,l)>=p-1e-12)return k;return NaN}],
  // money: rates are per period, so 5% a year paid monthly is 0.05/12
  futurevalue:[3,[0],(r,n,pay,now)=>now*(1+r)**n+(r?pay*((1+r)**n-1)/r:pay*n)],presentvalue:[3,[0],(r,n,pay,end)=>end/(1+r)**n+(r?pay*(1-(1+r)**-n)/r:pay*n)],payment:[3,[],(r,n,loan)=>r?loan*r/(1-(1+r)**-n):loan/n],
  periods:[3,[],(r,pay,loan)=>r?pay>loan*r?-Math.log(1-loan*r/pay)/Math.log(1+r):NaN:loan/pay],interestrate:[3,[],(n,pay,loan)=>{if(!(pay*n>=loan&&pos(n,pay,loan)))return NaN;let a=0,b=10;for(let i=0;i<200;i++){const m=(a+b)/2;FNN.payment[2](m,n,loan)<pay?a=m:b=m}return(a+b)/2}],compound:[4,[],(start,r,k,years)=>start*(1+r/k)**(k*years)]
});

// lists
const ranks=l=>l.map(v=>l.filter(q=>q<v).length+(l.filter(q=>q===v).length+1)/2),moment=(l,k)=>{const m=STAT.mean(l);return STAT.mean(l.map(v=>(v-m)**k))};
also(STAT,{varp:l=>moment(l,2),stdevp:l=>Math.sqrt(moment(l,2)),lowerquartile:l=>STAT.quantile(l,.25),upperquartile:l=>STAT.quantile(l,.75),iqr:l=>STAT.quantile(l,.75)-STAT.quantile(l,.25),geomean:l=>Math.exp(STAT.mean(l.map(Math.log))),harmmean:l=>1/STAT.mean(l.map(v=>1/v)),rms:l=>Math.sqrt(STAT.mean(l.map(v=>v*v))),
  skewness:l=>moment(l,3)/moment(l,2)**1.5,kurtosis:l=>moment(l,4)/moment(l,2)**2,percentile:(l,p)=>STAT.quantile(l,p/100),quartile:(l,k)=>STAT.quantile(l,k/4),spearman:(l,m)=>STAT.corr(ranks(l),ranks(m))});
TWO.push('percentile','quartile','spearman');const NUMBER_SECOND=['quantile','percentile','quartile']; // these take a list and then one number
const lineFit=(x,y)=>{const n=Math.min(x.length,y.length),a=x.slice(0,n),b=y.slice(0,n),m=pair(a,b,(c,s)=>c/s);return{m,b:STAT.mean(b)-m*STAT.mean(a),r:STAT.corr(a,b),a,y:b}};
LISTF.sort=(l,by)=>by?l.slice(0,by.length).map((v,i)=>[v,by[i]]).sort((p,q)=>p[1]-q[1]).map(p=>p[0]):[...l].sort((a,b)=>a-b);
also(LISTF,{repeat:(l,[n])=>Array.from({length:Math.max(0,Math.min(500,Math.round(n)))},()=>l).flat().slice(0,5000),union:(...l)=>[...new Set(l.flat())].sort((a,b)=>a-b),intersection:(l,m)=>[...new Set(l)].filter(v=>m.includes(v)),setdiff:(l,m)=>[...new Set(l)].filter(v=>!m.includes(v)),
  movingaverage:(l,[k])=>{k=Math.round(k);return Array.from({length:Math.max(0,l.length-k+1)},(_,i)=>STAT.mean(l.slice(i,i+k)))},zscores:l=>{const m=STAT.mean(l),s=STAT.stdev(l);return l.map(v=>(v-m)/s)},residuals:(x,y)=>{const f=lineFit(x,y);return f.a.map((v,i)=>near_(f.y[i]-f.m*v-f.b))},rank:l=>ranks(l),
  primefactors:([n])=>factors(Math.abs(Math.round(n))),digits:([n])=>[...String(Math.abs(Math.round(n)))].map(Number),pascal:([n])=>Array.from({length:Math.min(60,n)+1},(_,k)=>FN2.ncr(n,k)),collatzpath:([n])=>{const o=[n];while(n>1&&o.length<1000){n=n%2?3*n+1:n/2;o.push(n)}return o}});
delete LISTF.rank;SOFT.delete('rank'); // rank already means the rank of a matrix
const pickFrom=(l,n=1,seed=1)=>LISTF.random([n],[seed]).map(v=>l[Math.floor(v*l.length)]);
// a planet's clock (E - e sin(E) = M), how sounds and chances are spaced, and distances along a chromosome
also(FNN,{kepler:[2,[],(M,e)=>{if(!(Math.abs(e)<1))return NaN;const k=(2*Math.PI)*Math.round(M/(2*Math.PI)),m=M-k;let E=m+e*Math.sin(m);for(let i=0;i<60;i++){const d=(E-e*Math.sin(E)-m)/(1-e*Math.cos(E));E-=Math.max(-1,Math.min(1,d));if(Math.abs(d)<1e-15)break}return E+k}]});
also(FN,{mel:f=>f>=0?2595*Math.log10(1+f/700):NaN,frommel:m=>m>=0?700*(10**(m/2595)-1):NaN,bark:f=>f>=0?26.81*f/(1960+f)-.53:NaN,frombark:z=>z>-.53&&z<26.28?1960*(z+.53)/(26.28-z):NaN,erbrate:f=>f>=0?21.4*Math.log10(1+.00437*f):NaN,fromerb:e=>e>=0?(10**(e/21.4)-1)/.00437:NaN,logit:p=>p>0&&p<1?Math.log(p/(1-p)):NaN,expit:x=>1/(1+Math.exp(-x)),probit:p=>p>0&&p<1?Math.SQRT2*FN.erfinv(2*p-1):NaN,haldane:r=>r>=0&&r<.5?-50*Math.log(1-2*r):NaN,kosambi:r=>r>=0&&r<.5?25*Math.log((1+2*r)/(1-2*r)):NaN});
// the slow ones remember their last answers: a surface asks for the same few numbers tens of thousands of times
const besselSum=(n,x)=>{let t=(x/2)**n/gamma(n+1),s=t;for(let k=1;k<60;k++){t*=-x*x/4/k/(n+k);s+=t;if(Math.abs(t)<1e-17*Math.abs(s))break}return s};
FNN.besselj[2]=(n,x)=>{if(!x)return n?n>0||Number.isInteger(n)?0:NaN:1;if(Math.abs(x)<6&&n>=0&&n<100&&(x>0||Number.isInteger(n)))return besselSum(n,x);if(besselIsFar(n,Math.abs(x))&&(x>0||Number.isInteger(n)))return(x<0&&n%2?-1:1)*besselFar(n,Math.abs(x));if(Number.isInteger(n)){const N=Math.ceil(Math.abs(n)+Math.abs(x)*1.3+40);if(N<3000){let s=0;for(let k=0;k<N;k++){const t=2*Math.PI*k/N;s+=Math.cos(n*t-x*Math.sin(t))}return s/N}}if(!Number.isInteger(n))return x<0?NaN:(adding(t=>Math.cos(n*t-x*Math.sin(t)),0,Math.PI,Math.min(.5,6/(1+Math.abs(n)+x)))-Math.sin(n*Math.PI)*besselTail(t=>Math.exp(-x*Math.sinh(t)-n*t),x))/Math.PI;return adding(t=>Math.cos(n*t-x*Math.sin(t)),0,Math.PI,Math.min(.5,6/(1+Math.abs(n)+Math.abs(x))))/Math.PI};
{const f=FNN.besselj[2],was=new Map();FNN.besselj[2]=(n,x)=>{const k=n+','+x;let v=was.get(k);if(v===undefined){if(was.size>9000)was.clear();was.set(k,v=f(n,x))}return v}}
for(const[S,n]of[[FN,'fresnels'],[FN,'fresnelc'],[FN2,'bessely']]){const f=S[n],was=new Map();S[n]=(a,b)=>{const k=b===undefined?a:a+','+b;let v=was.get(k);if(v===undefined){if(was.size>9000)was.clear();was.set(k,v=f(a,b))}return v}}
