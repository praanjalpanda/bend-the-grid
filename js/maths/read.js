const ALIAS={arcsin:'asin',arccos:'acos',arctan:'atan',arcsinh:'asinh',arccosh:'acosh',arctanh:'atanh',arcsec:'asec',arccsc:'acsc',arccot:'acot',arcsech:'asech',arccsch:'acsch',arccoth:'acoth',floor:'floor',sgn:'sign',heaviside:'step',choose:'ncr',length:'count',average:'mean',var:'variance'},RECIP={sec:'cos',csc:'sin',cot:'tan',sech:'cosh',csch:'sinh',coth:'tanh',cosec:'sin',cotan:'tan'},BACKREC={asec:'acos',acsc:'asin',acot:'atan',asech:'acosh',acsch:'asinh',acoth:'atanh'};for(const w in BACKREC)SOFT.add(w);for(const w of['sgn','heaviside','choose','length','average','var','cosec','cotan'])SOFT.add(w);for(const w in SHAPES)SOFT.add(w);
// drawing commands: P point, n number, e formula in x and y, f function name, l list, + one or more of the last
const GEO={segment:'PP',line:'PP',ray:'PP',vector:'PP',circle:'PP|Pn|PPP|PnP',sphere:'Pn|PP',plane:'PPP',polygon:'PPP+',regular:'PPn',midpoint:'PP',centroid:'PPP+',perpendicular:'PPP',parallel:'PPP',bisector:'PP',anglebisector:'PPP',arc:'PPP',ellipse:'PPP',hyperbola:'PPP',parabola:'PPP',conic:'PPPPP',tangent:'Fn',normalline:'Fn',osculating:'Fn',intersect:'FF',roots:'F',extrema:'F',inflections:'F',riemann:'Fnnn|Fnn',trapezoids:'Fnnn|Fnn',between:'FFnn',taylor:'Fnn|Fn',newton:'Fn',revolve:'Fnn',vectorfield:'ee|eee',heat:'e',complexplot:'Z',basins:'Z',hull:'PPP+',incircle:'PPP',incenter:'PPP',circumcenter:'PPP',orthocenter:'PPP',dotplot:'l',cube:'Pn',box:'PP',cylinder:'PPn',cone:'PPn',pyramid:'PPPP+',prism:'PPP+n',tetrahedron:'Pn',octahedron:'Pn',torus:'Pnn',ellipsoid:'Pnnn',tangentplane:'eP',distance:'PP',angle:'PPP',area:'PPP+',slope:'PP',reflect:'PPP|PF|SPP|SF',dot:'PP',cross:'PP',fourier:'Fnn|Fn|F',locus:'Pn|Pnnn',rotate:'PPn|SPn',translate:'PPP|SPP',dilate:'PPn|SPn',slopefield:'e',ode:'eP',histogram:'l|ln',boxplot:'l',...SHAPES};
const WORDS=[...new Set([...Object.keys(FN),...Object.keys(FN2),...Object.keys(STAT),...Object.keys(ALIAS),...Object.keys(RECIP),...Object.keys(BACKREC),...Object.keys(GEO),...Object.keys(FNN),...Object.keys(LISTF),...Object.keys(MAT),...Object.keys(CAS),...Object.keys(ASK),'int','sum','prod','for','tone'])].sort((a,b)=>b.length-a.length);
const FRACS={'½':'1/2','¼':'1/4','¾':'3/4','⅓':'1/3','⅔':'2/3','⅛':'1/8','⅜':'3/8','⅝':'5/8','⅞':'7/8'};
const TOKEN_WORD=new Set(WORDS);const NOT_LETTERS=['x','y','z','t','u','v','θ','e','r'];let DEG=false;const setDegrees=b=>{DEG=b};
const wholeNames=s=>s.replace(/([a-z]*) *\bpi +([a-z]*)(?= *\()|([a-z]+)pi +(?=\()/g,(m,a,b='',c)=>{a??=c;for(let k=0;k<=a.length;k++)if(a.length-k+b.length&&TOKEN_WORD.has(a.slice(k)+'pi'+b))return a.slice(0,k)+(k?' ':'')+a.slice(k)+'pi'+b;return m}); // the maths box turns the pi inside piechart into π
const toText=s=>easy(wholeNames(plainText(s)));
const GREEK={alpha:'α',beta:'β',gamma:'γ',delta:'δ',epsilon:'ε',varepsilon:'ε',zeta:'ζ',eta:'η',kappa:'κ',lambda:'λ',mu:'μ',nu:'ν',xi:'ξ',rho:'ρ',sigma:'σ',tau:'τ',chi:'χ',psi:'ψ',omega:'ω'},GREEK_TEX=Object.fromEntries(Object.entries(GREEK).filter(([k])=>k!=='varepsilon').map(([k,v])=>[v,`\\${k} `]));
function plainText(s){ // LaTeX from the maths box -> plain text for tokens()
  if(!/\\|[\^_]\{/.test(s))return s;let i=0;
  const inside=u=>{const S=s,I=i;s=u;i=0;let o='';while(i<s.length)o+=one();s=S;i=I;return o};
  const group=()=>{while(s[i]===' ')i++;if(s[i]!=='{'){if(s[i]==='\\')return one();return s[i++]??''}let n=0,j=i;do{n+=s[j]==='{'&&s[j-1]!=='\\'?1:s[j]==='}'&&s[j-1]!=='\\'?-1:0;j++}while(n&&j<=s.length);const r=inside(s.slice(i+1,j-1));i=j;return r};
  const limits=()=>{let a='',b='';for(let k=0;k<2;k++){if(s[i]==='_'){i++;a=group()}else if(s[i]==='^'){i++;b=group()}}return[a,b]};
  function big(w){const[a,b]=limits();let o='',n=0;
    if(w==='int'){while(i<s.length){const run=/^[a-zA-Z]+(?=\s*(\\left)?\()/.exec(s.slice(i))?.[0]||'',near_d=(/[a-zA-Z]*$/.exec(o)[0]+run).toLowerCase(),named_=run&&[...TOKEN_WORD].some(w=>w.length>run.length&&near_d.endsWith(w)); // the d in normalpdf( is no dx
      if(n===0&&!named_&&s[i]==='d'&&/[a-zA-Z]/.test(s[i+1]||'')){const v=s[i+1];i+=2;return` int(${o},${v},${a},${b}) `}const c=one();n+=(c.match(/[([]/g)||[]).length-(c.match(/[)\]]/g)||[]).length;o+=c}return` int(${o} `}
    const[v,from]=a.split('=');while(i<s.length){if(n===0&&o.trim()&&/^(\+|-|=|<|>|,|\)|\]|\}|\\le|\\ge|\\right|\\sim)/.test(s.slice(i)))break;const c=one();n+=(c.match(/[([]/g)||[]).length-(c.match(/[)\]]/g)||[]).length;o+=c}
    return` ${w}(${o},${v},${from??''},${b}) `}
  function one(){const ch=s[i++];if(ch==='^'&&/^\s*(\\circ|\{\s*\\circ\s*\})/.test(s.slice(i))){group();return'°'}if(ch==='^')return'^('+group()+')';if(ch==='_'){const g=group().trim();return/^\w*$/.test(g)?'_'+g+' ':`_n(${g}) `}if(ch!=='\\')return ch;
    const m=/^([a-zA-Z]+|.)/.exec(s.slice(i)),w=m?m[0]:'';i+=w.length;
    if(w==='frac'){const a=group(),b=group(),d=a==='d'&&/^d([a-zA-Z])$/.exec(b);if(d)return` ∂${d[1]} `;const cut=b=>{let n=0;for(let j=0;j<b.length;j++){n+='([{'.includes(b[j])?1:')]}'.includes(b[j])?-1:0;if(b[j]===','&&!n)return j;if(n<0)break}return-1},in_=/^\s*\((.*)\)\s*$/.exec(b)?.[1],c=in_&&cut(in_)>0?in_:b,k=cut(c);return k<0?`((${a})/(${b}))`:`((${a})/(${c.slice(0,k)}))${c.slice(k)}`} // typing 1/n, n, 1, 5 leaves the rest under the fraction line
    if(w==='int'||w==='sum'||w==='prod')return big(w);
    if(w==='sqrt'){if(s[i]==='['){const j=s.indexOf(']',i),n=s.slice(i+1,j);i=j+1;return`((${group()})^(1/(${n})))`}return` sqrt(${group()})`}
    if(w==='left'||w==='right'){if(s[i]==='\\'){i+=2;return s[i-1]}const d=s[i++];return d==='|'?w==='left'?' abs(':')':d}
    if(w==='operatorname'||w==='mathrm'||w==='text')return' '+group()+' ';
    if(w==='log'&&s[i]==='_'){i++;const b=group();if(s.startsWith('\\left(',i)){let o='',n=0;do{const c=one();n+=(c.match(/[([]/g)||[]).length-(c.match(/[)\]]/g)||[]).length;o+=c}while(n>0&&i<s.length);if(!n)return` logbase(${o.trim().slice(1,-1)},${b})`;return` (1/ln(${b})) ln ${o}`}return` (1/ln(${b})) ln `}
    return{degree:'°',circ:'°',to:'->',rightarrow:'->',cdot:'*',times:'*',div:'/',le:'<=',leq:'<=',ge:'>=',geq:'>=',sim:'~',theta:'θ',phi:'φ',...(/^(gamma|beta|zeta|eta)$/.test(w)&&/^\s*(\\left)?\(/.test(s.slice(i))?{}:GREEK),infty:'∞',' ':' ','{':'{','}':'}'}[w]??` ${w} `}
  let o='';while(i<s.length)o+=one();return o}
const POWER10=/(?<![\w.)\]}])(\d+(?:\.\d+)?|\.\d+)e(-?\d+)(?![\w.(^⁰¹²³⁴⁵⁶⁷⁸⁹])/g; // 1.5e3 is 1500. With a space or a * it is the number e
const TOKEN=new RegExp(`\\s*(?:(\\.\\.\\.|<=|>=|->|[-+*/^(),=<>|{}[\\]:!~])|(\\d+(?:\\.(?!\\.)\\d*)?|\\.\\d+)|\\.([xyz])(?![a-z])|∂([a-zA-Z])|(∞|infinity|inf(?![a-zA-Z(]))|(${WORDS.map(w=>SOFT.has(w)?w+'(?=\\s*\\()':w).join('|')})|((?:pi|theta)|[a-zA-Zθφαβγδεζηκλμνξρστχψω](?:_\\w+)?'*))`,'iy');
function tokens(src){
  const two=/\d\.\d+\.\d[\d.]*/.exec(src);if(two)throw Error(`I can't read ${two[0]}. It has two decimal points.`);
  const s=src.replace(POWER10,'($1*10^($2))').replace(/(?<![\w.])\d{1,3}(?:[ \u00a0]+\d{3})+(?![\d.]|\s*\/)/g,m=>m.replace(/\s/g,'')).replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>`^(${[...m].map(c=>c==='⁻'?'-':'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')})`).replace(/(\d+)?\s*([½¼¾⅓⅔⅛⅜⅝⅞])/g,(m,n,c)=>`(${n?n+'+':''}${FRACS[c]})`).replace(/°/g,DEG?' ':'(pi/180)').replace(/÷/g,'/').replace(/[−–]/g,'-').replace(/[·×]/g,'*').replace(/√/g,'sqrt').replace(/π/g,'pi').replace(/≤/g,'<=').replace(/≥/g,'>=').replace(/…/g,'...').replace(/(\d+(?:\.\d+)?)\s*%\s*of(?![a-z])/gi,'($1/100)*').replace(/(\d+(?:\.\d+)?)\s*%/g,'($1/100)').replace(/(?<![\w.)\]}^])(\d+)(?:\s+(\d+)\/(\d+)|\s*\(\((\d+)\)\/\((\d+)\)\))(?![\w.(^])/g,(m,a,b,c,d,e)=>+(b??d)<+(c??e)?`(${a}+${b??d}/${c??e})`:m).replace(/\blog_\(?(\w+)\)?\s*\(((?:[^()]|\([^()]*\))*)\)/g,'logbase($2,$1)').replace(/\blog_\(?(\w+)\)?\s*(?=\()/g,'(1/ln($1)) ln ').replace(/((?:\d+|(?<![a-z])[a-z]|\([^(),]*\))(?:\^(?:\d+|[a-z]|\([^(),]*\)))?)\s*(choose|mod)\s*(\d+|[a-z](?![a-z])|\([^(),]*\))/g,(m,a,w,b)=>`${w==='mod'?'mod':'ncr'}(${a},${b})`).replace(/\s+$/,''),t=[];
  TOKEN.lastIndex=0;while(TOKEN.lastIndex<s.length){const at=TOKEN.lastIndex,m=TOKEN.exec(s);if(!m)throw Error(`I can't read "${s.slice(at).trim()[0]}".`);
    if(m[1])t.push([m[1]]);else if(m[2])t.push(/^\d{16,}$/.test(m[2])&&!Number.isSafeInteger(+m[2])?['n',+m[2],m[2]]:['n',+m[2]]);else if(m[3])t.push(['.',m[3].toLowerCase()]);else if(m[4])t.push(['D',m[4]]);else if(m[5])t.push(['n',Infinity]);
    else if(m[6]){const w=m[6].toLowerCase();t.push(ASK[w]?['q',w]:w==='int'||w==='sum'||w==='prod'?['i',w]:w==='for'?['for']:w==='tone'?['tone']:Object.hasOwn(GEO,w)?['g',w]:CAS[w]?['c',w]:MAT[w]?['m',w]:['f',ALIAS[w]||w])}
    else{let w=m[7];if(/^(pi|theta)$/i.test(w))w=w.toLowerCase();else if(/^[XYZ]/.test(w))w=w[0].toLowerCase()+w.slice(1);t.push(w==='pi'?['n',Math.PI]:w==='e'?['n',Math.E]:['v',w==='theta'?'θ':w,w])}}
  return logic(t)}
function logic(t){ // and, or: letters like any others, unless there is a comparison on both sides
  const has=(i,d)=>{for(let n=0;t[i];i+=d){const c=t[i][0];if('([{'.includes(c))n+=d;if(')]}'.includes(c))n-=d;if(n<0||!n&&(c===','||c===':'))return false;if(!n&&['=','<','>','<=','>='].includes(c))return true}return false};
  for(let i=1;i<t.length-1;i++)for(const w of['and','or'])if([...w].every((c,j)=>t[i+j]?.[0]==='v'&&t[i+j][1]===c)&&has(i-1,-1)&&has(i+w.length,1))t.splice(i,w.length,[w]);return t}
const N=n=>['n',n],isN=(a,n)=>a[0]==='n'&&a[1]===n;
const plus=(a,b)=>isN(a,0)?b:isN(b,0)?a:['+',a,b],times=(a,b)=>isN(a,0)||isN(b,0)?N(0):isN(a,1)?b:isN(b,1)?a:['*',a,b],over=(a,b)=>times(a,['^',b,N(-1)]),f1=(f,a)=>['f',f,a];
const walk=(a,f)=>f(a)??a.map(b=>Array.isArray(b)?walk(b,f):b);
const swap=(a,m)=>walk(a,b=>b[0]==='v'&&Object.hasOwn(m,b[1])?m[b[1]]:['int','sum','prod'].includes(b[0])&&Object.hasOwn(m,b[1])?[b[0],b[1],b[2],swap(b[3],m),swap(b[4],m)]:b[0]==='for'&&Object.hasOwn(m,b[2])?['for',b[1],b[2],swap(b[3],m)]:undefined);
function letters(a,o=new Set()){if(a[0]==='v')o.add(a[1]);else if(a[0]==='int'||a[0]==='sum'||a[0]==='prod'){const q=letters(a[2]);q.delete(a[1]);for(const v of q)o.add(v);letters(a[3],o);letters(a[4],o)}else if(a[0]==='for'||a[0]==='slope'){const q=letters(a[1]);q.delete(a[0]==='for'?a[2]:a[3]);for(const v of q)o.add(v);letters(a[0]==='for'?a[3]:a[2],o)}else for(const b of a)if(Array.isArray(b))letters(b,o);if(a[0]==='rec')for(const v of a[3].letters())o.add(v);return o}
function diff(a,v){ // slope of a formula
  if(!letters(a).has(v))return N(0);const D=b=>diff(b,v),u=a[1],w=a[2];
  if(a[0]==='v')return N(1);if(a[0]==='+')return plus(D(u),D(w));if(a[0]==='*')return plus(times(D(u),w),times(u,D(w)));
  if(a[0]==='^')return!letters(w).has(v)?times(times(w,w[0]!=='n'?['^',u,plus(w,N(-1))]:w[1]===1?N(1):w[1]===2?u:['^',u,N(w[1]-1)]),D(u)):times(a,plus(times(D(w),f1('ln',u)),over(times(w,D(u)),u)));
  if(a[0]==='int')return plus(plus(times(swap(w,{[u]:a[4]}),D(a[4])),times(N(-1),times(swap(w,{[u]:a[3]}),D(a[3])))),letters(w).has(v)&&u!==v?['int',u,D(w),a[3],a[4]]:N(0));
  if(a[0]==='sum')return['sum',u,D(w),a[3],a[4]];if(a[0]==='f2'&&u==='logbase')return D(over(f1('ln',w),f1('ln',a[3])));
  if(a[0]==='pw')return['pw',D(u),...a.slice(2).map(([c,e])=>[c,D(e)])];
  if(a[0]==='f'){const s=['^',w,N(2)],neg=b=>times(N(-1),b),R={sin:()=>f1('cos',w),cos:()=>neg(f1('sin',w)),tan:()=>['^',f1('cos',w),N(-2)],asin:()=>['^',plus(N(1),neg(s)),N(-.5)],acos:()=>neg(['^',plus(N(1),neg(s)),N(-.5)]),atan:()=>over(N(1),plus(N(1),s)),sinh:()=>f1('cosh',w),cosh:()=>f1('sinh',w),tanh:()=>['^',f1('cosh',w),N(-2)],asinh:()=>['^',plus(N(1),s),N(-.5)],acosh:()=>['^',plus(s,N(-1)),N(-.5)],atanh:()=>over(N(1),plus(N(1),neg(s))),sqrt:()=>over(N(.5),a),abs:()=>f1('sign',w),exp:()=>a,ln:()=>over(N(1),w),log:()=>over(N(1/Math.LN10),w),erf:()=>times(N(2/Math.sqrt(Math.PI)),f1('exp',neg(s))),cbrt:()=>over(N(1/3),['^',a,N(2)]),erfc:()=>times(N(-2/Math.sqrt(Math.PI)),f1('exp',neg(s))),gamma:()=>times(a,f1('digamma',w)),fact:()=>times(a,f1('digamma',plus(w,N(1)))),digamma:()=>['f2','polygamma',N(1),w],sinintegral:()=>f1('sinc',w),cosintegral:()=>over(f1('cos',w),w),expintegral:()=>over(f1('exp',w),w),fresnels:()=>f1('sin',times(N(Math.PI/2),s)),fresnelc:()=>f1('cos',times(N(Math.PI/2),s)),lambertw:()=>over(N(1),times(plus(N(1),a),f1('exp',a))),floor:()=>N(0),ceil:()=>N(0),round:()=>N(0),sign:()=>N(0)};if(R[u])return times(R[u](),D(w))}
  if((a[0]==='fn'&&u==='besselj'||a[0]==='f2'&&u==='bessely')&&!letters(w).has(v)){const J=d=>[a[0],u,plus(w,N(d)),a[3]];return times(times(N(.5),plus(J(-1),times(N(-1),J(1)))),D(a[3]))}if(a[0]==='f2'&&u==='polygamma'&&w[0]==='n')return times(['f2','polygamma',N(w[1]+1),a[3]],D(a[3]));
  const k='$'+ ++slopes;return['slope',swap(a,{[v]:['v',k]}),['v',v],k]} // no rule for it, so measure the slope with small steps
let slopes=0;
const CMP=['=','<','>','<=','>='],marginOf=(s,ops)=>ops.map((o,i)=>{const d=(a,b)=>plus(a,times(N(-1),b));return o[0]==='<'?d(s[i+1],s[i]):o[0]==='>'?d(s[i],s[i+1]):times(N(-1),f1('abs',d(s[i],s[i+1])))}).reduce((a,b)=>['f2','min',a,b]);
function tree(t,fns={}){ // tokens -> syntax tree
  let i=0;const is=c=>t[i]?.[0]===c,neg=a=>a[0]==='n'?a[2]?['n',-a[1],a[2][0]==='-'?a[2].slice(1):'-'+a[2]]:N(-a[1]):['*',N(-1),a],start=()=>t[i]&&['n','f','v','(','[','i','D','{','m'].includes(t[i][0]);
  const need=c=>{if(!is(c))throw Error('A bracket is not closed.');i++};
  function expr(){let a=term();while(is('+')||is('-')){const m=t[i++][0]==='-',b=term();a=['+',a,m?neg(b):b]}return a}
  function term(){let a=unary();for(;;){if(is('*')){i++;a=['*',a,unary()]}else if(is('/')){i++;a=['*',a,['^',unary(),N(-1)]]}else if(start())a=['*',a,pow()];else return a}}
  function unary(){if(is('-')){i++;return neg(unary())}if(is('+')){i++;return unary()}return pow()}
  function pow(){let a=atom();while(is('!')){i++;if(is('!')){i++;a=f1('doublefact',a)}else a=f1('fact',a)}if(is('^')){i++;return['^',a,unary()]}return a}
  const picked_=a=>{if(!is('[')||a[1]?.[0]==='list')return a;const at=i,k=atom();if(k[0]==='list'&&k.length===2&&k[1][0]!=='list'||k[0]==='range'||k[0]==='cmp')return['at',a,k];i=at;return a}; // [5,6,7][2] is its second item
  const list=end=>{const r=[expr()];while(is(',')){i++;r.push(expr())}need(end);return r};
  function test(first){ // a < b, with and / or between more of them. Those become one number that is above zero when it all holds
    const chain=a=>{const s=[a??expr()],ops=[];while(t[i]&&CMP.includes(t[i][0])){ops.push(t[i++][0]);s.push(expr())}return{s,ops}},c=chain(first);if(!is('and')&&!is('or'))return c;let ors=[],now=marginOf(c.s,c.ops),soft=c.ops.some(o=>o.includes('='));while(is('and')||is('or')){const w=t[i++][0],q=chain(),m=marginOf(q.s,q.ops);if(w==='and')now=['f2','min',now,m];else{ors.push(now);now=m}}ors.push(now);return{s:[ors.reduce((a,b)=>['f2','max',a,b]),N(0)],ops:[soft?'>=':'>']}}
  function call(name){const p=name.length-name.replace(/'/g,'').length,f=fns[name.replace(/'/g,'')];if(!is('('))throw Error(`${name} needs brackets, like ${name}(x).`);i++;const args=list(')');if(f.rec){if(p)throw Error('A sequence has no slope.');if(args.length!==1)throw Error(`${name} takes 1 value.`);return['rec',name,args[0],f.rec]}
    if(args.length!==f.params.length)throw Error(`${name} takes ${f.params.length} value${f.params.length>1?'s':''}.`);
    if(f.busy)throw Error(`${name} is defined using itself.`);
    if(!f.body){f.busy=true;try{f.body=tree(f.toks,fns)}finally{f.busy=false}}
    let b=f.body;for(let k=0;k<p;k++)b=diff(b,f.params[0]);return swap(b,Object.fromEntries(f.params.map((q,j)=>[q,args[j]])))}
  function pieces(){const out=[];let other=N(NaN);for(;;){const c=test(),s=c.s,ops=['ops',...c.ops];
      if(is(':')){if(ops.length<2)throw Error('Put a condition before the colon, like {x < 0: 1, 2}.');i++;out.push([['cmp',ops,...s],expr()])}else if(ops.length<2)other=s[0];else throw Error('Add a colon and a value, like {x < 0: 1, 2}.');
      if(is(',')){i++;continue}need('}');if(!out.length)throw Error('Use { } like {x < 0: 1, 2}.');return['pw',other,...out]}}
  function atom(){const k=t[i++];if(!k)throw Error('Not finished yet.');
    if(k[0]==='n')return k;
    if(k[0]==='v'){const m=/^([a-zA-Z])_(\d+)$/.exec(k[1]);if(m&&fns[m[1]+'_n']?.rec)return['rec',m[1]+'_n',N(+m[2]),fns[m[1]+'_n'].rec];if(fns[k[1]]?.rec&&isSeq(k[1])&&!is('('))return['rec',k[1],['v','n'],fns[k[1]].rec];if(is('.')){return['co',k[1],'xyz'.indexOf(t[i++][1])]}if(Object.hasOwn(fns,k[1].replace(/'/g,'')))return call(k[1]);if(k[1].includes("'"))throw Error(`Define ${k[1].replace(/'/g,'')}(x) first.`);if(is('['))return['at',['v',k[1]],atom()];return['v',k[1]]}
    if(k[0]==='('){const a=expr();if(is(',')){const r=[a];while(is(',')){i++;r.push(expr())}need(')');if(is('.')){const q=r['xyz'.indexOf(t[i++][1])];if(!q)throw Error('That point has no such part.');return q}return['tup',...r]}need(')');return a}
    if(k[0]==='{')return pieces();
    if(k[0]==='D'){const a=term();return diff(a,k[1])}
    if(k[0]==='i'){if(!is('('))throw Error('Not finished yet.');i++;if(is(',')||is(')'))throw Error('Not finished yet.');const b=expr();if(k[1]==='sum'&&is(')')&&['list','range','for','lf','at','v'].includes(b[0])){i++;return['stat','total',b]}const ends='Give an integral its two ends, like int(x^2, x, 0, 1). For the formula, use antiderivative(x^2).';if(!is(','))throw Error(k[1]==='int'?ends:'Not finished yet.');i++;const v=t[i++];if(v?.[0]!=='v')throw Error(k[1]==='int'?ends:'Write the start like n = 1.');if(k[1]==='int'&&!is(','))throw Error(ends);need(',');const a=expr();need(',');const c=expr();need(')');return[k[1],v[1],b,a,c]}
    if(k[0]==='|'){const a=expr();need('|');return f1('abs',a)}
    if(k[0]==='['){const slot_=()=>is(',')&&t[i+1]?.[0]!=='...'||is(']')?N(NaN):expr();if(is(']'))throw Error('That list is empty.');const a=slot_();if(is('for')){i++;const v=t[i++];if(v?.[0]!=='v')throw Error('Use it like [n^2 for n = [1...5]].');need('=');const l=expr();let r=['for',a,v[1],l];while(is(',')&&t[i+1]?.[0]==='v'&&t[i+2]?.[0]==='='){i++;const w=t[i++][1];need('=');r=['for',r,w,expr()]}need(']');return r}
      if(t[i]&&CMP.includes(t[i][0])){const c=test(a);need(']');return['cmp',['ops',...c.ops],...c.s]}
      if(is('...')||is(',')&&t[i+1]?.[0]==='...'){if(is(','))i++;i++;if(is(','))i++;const b=is(']')?N(Infinity):expr();need(']');return picked_(['range',a,b])}const r=[a];while(is(',')){i++;r.push(slot_());if(is('...')||is(',')&&t[i+1]?.[0]==='...'){if(is(','))i++;i++;if(is(','))i++;if(is(']'))throw Error('Say where it ends, like [1, 3 ... 11].');const b=expr(),by=r[1][0]==='n'&&r[0][0]==='n'?r[1][1]-r[0][1]:null;need(']');if(r.length>2&&(by===null||r.some((q,k)=>q[0]!=='n'||Math.abs(q[1]-r[0][1]-k*by)>1e-9*(1+Math.abs(q[1])))))throw Error('Those don’t go up in even steps.');return picked_(['range',r[0],b,r[1]])}}need(']');return picked_(['list',...r])}
    if(k[0]==='f'){let p,a,f=k[1];if(is('^')){i++;p=is('-')?(i++,neg(atom())):atom()}
      if(is('(')){i++;const r=list(')');if(r.length===2){if(f==='round')return['fn','roundto',...r];if(f==='log')return['f2','logbase',...r];if(f==='gamma')return times(f1('gamma',r[0]),plus(N(1),times(N(-1),['f2','gammaregularized',...r])));if(f==='lambertw')return f1(isN(r[1],-1)?'lambertwlow':'lambertw',r[0])}if(LISTF[f])return['lf',f,...r];
        if(FNN[f]){const[least,rest]=FNN[f],most=least+rest.length;if(r.length<least||r.length>most)throw Error(`${f} takes ${least===most?least:least+' to '+most} values.`);return['fn',f,...r,...rest.slice(r.length-least).map(N)]}
        if(STAT[f]&&r.length===(TWO.includes(f)?2:1))return['stat',f,...r];if(STAT[f]&&!FN2[f])throw Error(f==='quantile'?'Use it like quantile([1,2,3], 0.25).':`${f} takes ${TWO.includes(f)?'two lists':'one list'}.`);
        if(FN2[f]){if(r.length<2||r.length>2&&!['min','max','gcd','lcm'].includes(f))throw Error(`${f} takes 2 values.`);return r.slice(2).reduce((o,q)=>['f2',f,o,q],['f2',f,r[0],r[1]])}if(r.length>1)throw Error(`${f} takes 1 value.`);a=r[0]}
      else{if(FN2[f]||STAT[f]||FNN[f]||LISTF[f])throw Error(`${f} needs brackets.`);a=pow();while(is('n')||is('v'))a=['*',a,pow()]}
      if(p&&isN(p,-1)&&RECIP[f]){f='a'+RECIP[f];a=['^',a,N(-1)];p=null}else if(BACKREC[f]){f=BACKREC[f];a=['^',a,N(-1)]}
      const inv=p&&isN(p,-1)&&FN['a'+f],base=RECIP[f]||f;if(DEG&&!inv&&['sin','cos','tan'].includes(base))a=times(a,N(Math.PI/180));
      const back=b=>DEG?times(b,N(180/Math.PI)):b;if(inv)return['sin','cos','tan'].includes(f)?back(f1('a'+f,a)):f1('a'+f,a);
      a=RECIP[f]?['^',f1(base,a),N(-1)]:['asin','acos','atan'].includes(f)?back(f1(f,a)):f1(f,a);return p?['^',a,p]:a}
    if(k[0]==='m'&&is('(')){i++;return['mf',k[1],...list(')')]}
    if(k[0]==='g'||k[0]==='c'||k[0]==='q'||k[0]==='m'||k[0]==='tone')throw Error(`Put ${k[1]||'tone'}(…) on its own line.`);
    throw Error(`"${k[0]}" is in the wrong place.`)}
  const a=expr();if(i<t.length)throw Error(`"${t[i][2]||t[i][1]||t[i][0]}" is in the wrong place.`);return a}
const ast=s=>{const d=DEG;DEG=false;try{return tree(tokens(s))}finally{DEG=d}},lit=n=>`(${(+n).toFixed(12)})`;
const GX=[0,.5384693101056831,.906179845938664],GW=[.5688888888888889,.47862867049936647,.23692688505618908];
function integrate(f,a,b){ // 5-point Gauss rule on many short pieces
  if(!isFinite(a)||!isFinite(b)){const g=u=>{const c=Math.cos(u),v=f(Math.tan(u))/(c*c);return isFinite(v)?v:0};return integrate(g,Math.atan(a),Math.atan(b))*1}
  let s=0;const n=16,h=(b-a)/n/2;if(h===0)return 0;ticks_(80);for(let k=0;k<n;k++){const m=a+h*(2*k+1);s+=GW[0]*f(m);for(let j=1;j<3;j++)s+=GW[j]*(f(m+h*GX[j])+f(m-h*GX[j]))}return s*h}
