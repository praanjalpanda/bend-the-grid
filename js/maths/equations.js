function oddRoot(e){ // powers like 1/3 and 2/3 have a real answer below zero. Gives its sign, or 0 where there is none
  if(Number.isInteger(e))return 0;for(let q=3;q<100;q+=2){const p=Math.round(e*q);if(Math.abs(e*q-p)<1e-12*q)return p%2?-1:1}return 0}
// ---------- a formula that is asked for often becomes real code ----------
// Walking the tree costs a call for every sign in it. After HOT calls it is written out as one function, and parts that turn up twice are worked out once.
// Only names made here (p, q, r, k0, t0 ...) go into that code, never typed text. The numbers sit outside it, so a slider that moves uses the same code again.
const HOT=400,madeCode=new Map(),rootPow=(b,e,s)=>b<0?s*(-b)**e:b**e,square_=b=>b*b;let noCode=false,seenVars=null;
function codeOf(list,env,slot,many){
  if(noCode)return null;const K=[],at=new Map(),memo=new Map(),out=[];let size=0;
  const k=v=>{let i=at.get(v);if(i===undefined){i=K.length;K.push(v);at.set(v,i)}return'k'+i},num=v=>Number.isInteger(v)&&Math.abs(v)<20&&!Object.is(v,-0)?v<0?`(${v})`:String(v):k(v),
    put=(s,inside)=>{if((size+=s.length)>60000)throw Error('too long');let m=memo.get(s);if(m)return m;if(inside)return`(${s})`;m='t'+memo.size;memo.set(s,m);out.push(`const ${m}=${s};`);return m};
  const go=(a,i)=>{const w=a[0],c=b=>go(b,i);if(w==='n')return num(a[1]);
    if(w==='v'){const s=slot[a[1]],v=env[a[1]];return s===0?'p':s===1?'q':s===2?'r':v?.cell?`${k(v)}.val`:k(v)}
    if(w==='f')return put(`${k(FN[a[1]])}(${c(a[2])})`,i);if(w==='f2')return put(`${k(FN2[a[1]])}(${c(a[2])},${c(a[3])})`,i);if(w==='fn')return put(`${k(FNN[a[1]][2])}(${a.slice(2).map(c)})`,i);
    if(w==='pw')return put(a.slice(2).map(([t,e])=>`${t[1].slice(1).map((o,n)=>`${k(TEST[o])}(${go(t[2+n],true)},${go(t[3+n],true)})`).join('&&')||'true'}?${go(e,true)}:`).join('')+go(a[1],true),i); // only the piece that is needed gets worked out
    if(w==='^'&&![...letters(a[2])].some(n=>n in slot||env[n]?.cell)){const e=slowComp(a[2],env,slot)(),s=oddRoot(e),b=c(a[1]);if(s)return put(`${k(rootPow)}(${b},${num(e)},${s})`,i);if(e===2)return put(/^\w+$/.test(b)?`${b}*${b}`:`${k(square_)}(${b})`,i);if(e===-1)return put(`1/${b}`,i)}
    if(w==='+'||w==='*'||w==='^')return put(`${c(a[1])}${w==='^'?'**':w}${c(a[2])}`,i);
    return put(`${k(slowComp(a,env,slot))}(p,q,r)`,i)};
  try{const l=list.map(a=>go(a,false)),body=`${out.join('')}return ${many?`[${l}]`:l[0]}`,key=K.length+'|'+body;let f=madeCode.get(key);if(!f){if(madeCode.size>400)madeCode.clear();f=new Function('K',`${K.map((_,i)=>`const k${i}=K[${i}];`).join('')}return(p,q,r)=>{${body}}`);madeCode.set(key,f)}return f(K)}
  catch(e){if(e instanceof EvalError)noCode=true;return null}} // a page that allows no made-up code keeps walking the tree
function soonFast(list,env,slot,many){const was=seenVars,seen=seenVars=[];let l;try{l=list.map(a=>slowComp(a,env,slot))}finally{seenVars=was;if(was)was.push(...seen)}
  if(!many&&(list[0][0]==='n'||list[0][0]==='v'))return l[0];const slow=many?(p,q,r)=>l.map(f=>f(p,q,r)):l[0];let n=0,f=slow;
  return(p,q,r)=>{if(f===slow&&++n>HOT){f=seen.every(([k,v])=>Object.is(env[k],v))&&codeOf(list,env,slot,many)||slow;if(f===slow)n=-Infinity}return f(p,q,r)}}
const XYZ_={x:0,y:1,z:2},comp=(a,env={},slot=XYZ_)=>soonFast([a],env,slot,false),compAll=(l,env={},slot=XYZ_)=>soonFast(l,env,slot,true); // compAll: several formulas at once, as a list
function slowComp(a,env={},slot={x:0,y:1,z:2}){ // syntax tree -> function of up to 3 numbers
  const c=b=>slowComp(b,env,slot);
  if(a[0]==='n')return()=>a[1];
  if(a[0]==='v'){const s=slot[a[1]],v=env[a[1]];if(s===undefined)seenVars?.push([a[1],v]);if(s===undefined&&Array.isArray(v))throw Error('A list can only make several curves.');return s===0?p=>p:s===1?(p,q)=>q:s===2?(p,q,r)=>r:v?.cell?()=>v.val:()=>v}
  if(a[0]==='f'){const f=FN[a[1]],u=c(a[2]);return(p,q,r)=>f(u(p,q,r))}
  if(a[0]==='f2'){const f=FN2[a[1]],u=c(a[2]),v=c(a[3]);return(p,q,r)=>f(u(p,q,r),v(p,q,r))}
  if(a[0]==='int'||a[0]==='sum'||a[0]==='prod'){const cell={cell:true,val:0},s2={...slot};delete s2[a[1]];const f=comp(a[2],{...env,[a[1]]:cell},s2),lo=c(a[3]),hi=c(a[4]);
    const vary=[...letters(a)].filter(v=>v in slot||env[v]?.cell),keep_=g=>{if(vary.length>1)return g;const v=vary[0],at=!v?()=>0:v in slot?[p=>p,(p,q)=>q,(p,q,r)=>r][slot[v]]:()=>env[v].val,m=new Map();return(p,q,r)=>{if(CAREFUL)return g(p,q,r);const k=at(p,q,r);let o=m.get(k);if(o===undefined){if(m.size>5e4)m.clear();m.set(k,o=g(p,q,r))}return o}}; // a curve asks for the same x hundreds of times
    if(a[0]==='int')return keep_((p,q,r)=>{const g=v=>{cell.val=v;return f(p,q,r)},A=lo(p,q,r),B=hi(p,q,r);if(CAREFUL){if(NEST)return innerArea(g,A,B);NEST++;try{return careful(g,A,B)}finally{NEST--}}if(A===B)return 0;return isFinite(A)&&isFinite(B)&&!(isFinite(g(A))&&isFinite(g(B)))?tanhSinh(g,A,B)[0]:integrate(g,A,B)}); // an end where it shoots up needs the slower rule, also in a graph
    return keep_((p,q,r)=>{let s=a[0]==='sum'?0:1;const A=Math.round(lo(p,q,r)),B0=Math.round(hi(p,q,r)),B=Math.min(B0,B0===Infinity?A+5000:STOPAT<Infinity?B0:A+(CAREFUL?2e6:5000));if(Number.isNaN(A+B0)&&A!==-B0)return NaN;
      if(a[0]==='sum'&&(A===-Infinity||B0===Infinity)){const g=k=>{cell.val=k;return f(p,q,r)},end=(h,a)=>{if(CAREFUL)return endless(h,a);let s=0;for(let k=a;k<=a+5000;k++)s+=h(k);ticks_(5000);return s};return B0===-Infinity||A===Infinity?0:A>-Infinity?end(g,A):B0===Infinity?end(g,0)+end(k=>g(-k),1):end(k=>g(-k),-B0)}if(!isFinite(A))return NaN;if(CAREFUL&&a[0]==='sum'&&B0-A>2e6){const v=longSum(k=>{cell.val=k;return f(p,q,r)},A,B0);if(v!==null)return v}if(CAREFUL&&a[0]==='prod'&&B0===Infinity){const g=k=>{cell.val=k;return f(p,q,r)};let first=1,k0=A;for(;k0<A+60;k0++)first*=g(k0);if(!first)return 0;if([0,1,9,99,999].every(d=>g(k0+d)>0)){const was=TROUBLE;TROUBLE='';const t=endless(k=>Math.log(g(k)),k0);if(!TROUBLE&&isFinite(t)){TROUBLE=was;return first*Math.exp(t)}if(TROUBLE==='diverges'){if(g(k0+999)>1)return NaN;TROUBLE=was;return 0}TROUBLE=was}}if(CAREFUL&&B<B0)TROUBLE||='unsure';if(a[0]==='sum')for(let k=A;k<=B;k++){cell.val=k;s+=f(p,q,r);if(!(k&63))ticks_(64)}else for(let k=A;k<=B;k++){cell.val=k;s*=f(p,q,r);if(!(k&63))ticks_(64)}return s})}
  if(a[0]==='pw'){const other=c(a[1]),ps=a.slice(2).map(([k,e])=>[holds({ops:k[1].slice(1),sides:k.slice(2)},env,slot),c(e)]);return(p,q,r)=>{for(const[k,e]of ps)if(k(p,q,r))return e(p,q,r);return other(p,q,r)}}
  if(a[0]==='fn'){const f=FNN[a[1]][2],u=a.slice(2).map(c);return u.length===1?(p,q,r)=>f(u[0](p,q,r)):u.length===2?(p,q,r)=>f(u[0](p,q,r),u[1](p,q,r)):(p,q,r)=>f(...u.map(k=>k(p,q,r)))}
  if(a[0]==='rec'){const R=a[3].ready(env),u=c(a[2]);return(p,q,r)=>R.at(u(p,q,r))}
  if(a[0]==='mf')throw Error(`${a[1]} needs a matrix, like ${a[1]}([[1,2],[3,4]]).`);
  if(a[0]==='slope'){const cell={cell:true,val:0},s2={...slot};delete s2[a[3]];const f=comp(a[1],{...env,[a[3]]:cell},s2),at=c(a[2]);return(p,q,r)=>{const x=at(p,q,r),h=1e-3*Math.max(1,Math.abs(x)),g=k=>{cell.val=x+k*h;return f(p,q,r)};return(8*(g(1)-g(-1))-(g(2)-g(-2)))/12/h}}
  if(a[0]==='pick'){const l=a[1],u=c(a[2]);return(p,q,r)=>l[Math.round(u(p,q,r))]??NaN} // the 'data' label sits at 0, so item 1 is l[1]
  if(a[0]==='pick2'){const l=a[1],w=l[1],u=c(a[2]),v=c(a[3]);return(p,q,r)=>{const i=Math.round(u(p,q,r)),j=Math.round(v(p,q,r));return j>=1&&j<=w&&i>=1?l[2+(i-1)*w+j-1]??NaN:NaN}}
  if(a[0]==='tup')throw Error('Points can only be added, subtracted and scaled.');
  if(['list','range','for','lf','at','cmp'].includes(a[0]))throw Error('A list can only make several curves.');
  if(a[0]==='stat'||a[0]==='co')throw Error(`${a[1]} can't be used here.`);
  const u=c(a[1]),v=c(a[2]);
  if(a[0]==='^'&&![...letters(a[2])].some(k=>k in slot||env[k]?.cell)){const e=v(),q=oddRoot(e);if(q)return(p,s,r)=>{const b=u(p,s,r);return b<0?q*(-b)**e:b**e};if(e===2)return(p,q,r)=>{const b=u(p,q,r);return b*b};if(e===-1)return(p,q,r)=>1/u(p,q,r)} // squares and divisions turn up everywhere, so they skip the slow general power
  if(a[2][0]==='n'){const k=a[2][1];if(a[0]==='+')return(p,q,r)=>u(p,q,r)+k;if(a[0]==='*')return(p,q,r)=>u(p,q,r)*k}if(a[1][0]==='n'){const k=a[1][1];if(a[0]==='+')return(p,q,r)=>k+v(p,q,r);if(a[0]==='*')return(p,q,r)=>k*v(p,q,r)}
  return a[0]==='+'?(p,q,r)=>u(p,q,r)+v(p,q,r):a[0]==='*'?(p,q,r)=>u(p,q,r)*v(p,q,r):(p,q,r)=>u(p,q,r)**v(p,q,r)}
const compN=(a,vs,env={})=>{if(vs.length<4)return comp(a,env,Object.fromEntries(vs.map((v,i)=>[v,i])));const cells=vs.map(()=>({cell:true,val:0})),f=comp(a,{...env,...Object.fromEntries(vs.map((v,i)=>[v,cells[i]]))},{});return(...p)=>{for(let i=0;i<cells.length;i++)cells[i].val=p[i];return f()}}; // the same, for any number of letters
const TEST={'=':(a,b)=>Math.abs(a-b)<1e-9,'<':(a,b)=>a<b,'>':(a,b)=>a>b,'<=':(a,b)=>a<=b,'>=':(a,b)=>a>=b};
const holds=(c,env,slot)=>{const s=c.sides.map(a=>comp(a,env,slot));return(p,q,r)=>c.ops.every((o,i)=>TEST[o](s[i](p,q,r),s[i+1](p,q,r)))};
const margin=(c,env,slot)=>{const s=c.sides.map(a=>comp(a,env,slot));return(p,q,r)=>{let m=Infinity;for(let i=0;i<c.ops.length;i++){const d=s[i+1](p,q,r)-s[i](p,q,r);m=Math.min(m,c.ops[i][0]==='<'?d:c.ops[i][0]==='>'?-d:-Math.abs(d))}return m}};

// One typed line -> what it is. Kinds: eq, ineq, curve (t or θ), surf (u, v), point, geo, fit, field, const, value, empty.
const depth=(t,f)=>{let n=0;const o=[[]];for(const k of t){if('([{'.includes(k[0]))n++;if(')]}'.includes(k[0]))n--;if(n===0&&f(k[0]))o.push(k,[]);else o[o.length-1].push(k)}return o};
const parts_=(t,c)=>depth(t,k=>k===c).filter((_,i)=>i%2===0),compare=(t,fns)=>{if(depth(t,c=>c==='and'||c==='or').length>1){const ors=depth(t,c=>c==='or').filter((_,i)=>i%2===0).map(o=>depth(o,c=>c==='and').filter((_,i)=>i%2===0).map(p=>compare(p,fns))),l=ors.flat();return{sides:[ors.map(o=>o.map(c=>marginOf(c.sides,c.ops)).reduce((a,b)=>['f2','min',a,b])).reduce((a,b)=>['f2','max',a,b]),N(0)],ops:[l.some(c=>c.ops.some(o=>!o.includes('=')))?'>':'>=']}}const o=depth(t,c=>CMP.includes(c));return{sides:o.filter((_,i)=>i%2===0).map(s=>tree(s,fns)),ops:o.filter((_,i)=>i%2).map(k=>k[0])}};
const wrapped=t=>{if(t[0]?.[0]!=='('||t.at(-1)[0]!==')')return false;let n=0;for(const[i,k]of t.entries()){if(k[0]==='(')n++;if(k[0]===')'&&!--n&&i<t.length-1)return false}return true};
const tuple=t=>{if(!wrapped(t))return null;const o=parts_(t.slice(1,-1),',');return o.length>1?o:null};
function defOf(t){ // f(x) = ...
  if(t[0]?.[0]!=='v'||NOT_LETTERS.includes(t[0][1])||t[1]?.[0]!=='(')return null;const e=t.findIndex(k=>k[0]===')'),ps=t.slice(2,e);
  return e>2&&t[e+1]?.[0]==='='&&ps.every((k,i)=>k[0]===(i%2?',':'v'))?{name:t[0][1],params:ps.filter((_,i)=>i%2===0).map(k=>k[1]),toks:t.slice(e+2)}:null}
function command(t,fns){ // segment(A, (1,2)) and friends
  const cmd=t[0][1],rest=t.slice(1);if(rest.length===2&&GEO[cmd]==='')return{cmd,args:[]};if((!rest.length||!wrapped(rest))&&SHAPE_EG[cmd])throw Error(`Use it like ${SHAPE_EG[cmd]}.`);if(!rest.length||!wrapped(rest))throw Error(`Use it like ${cmd}(${GEO[cmd].split('|')[0].replace('+','').split('').map((c,i)=>c==='P'?'ABCDEFGH'[i]:c==='n'?String(i+1):c==='l'?'[1,2,2,3]':c==='F'?(i?'x+1':'x^2'):c==='Z'?'z^2-1':'x-y').join(', ')}).`);
  const args=parts_(rest.slice(1,-1),',').map(s=>{if(!s.length)throw Error('Not finished yet.');const tp=tuple(s);if(tp)return['tuple',...tp.map(q=>tree(q,fns))];if(s[0][0]==='g')return['cmd',command(s,fns)];if(s.length===1&&s[0][0]==='v')return['ref',s[0][1]];if(cmd==='meet'&&s.some(k=>k[0]==='=')){const c=compare(s,fns);return['expr',plus(c.sides[0],times(N(-1),c.sides[1]))]}return['expr',tree(s,fns)]});
  return{cmd,args}}
function line(t,fns,d3){
  if(!t.length)return{kind:'empty'};const conds=[];
  while(t.at(-1)?.[0]==='}'){let n=0,i=t.length;do{i--;if(t[i][0]==='}')n++;if(t[i][0]==='{')n--}while(n&&i>0);if(n)throw Error('A bracket is not closed.');const body=t.slice(i+1,-1);if(depth(body,k=>k===':').length>1)break;const c=compare(body,fns);if(!c.ops.length)throw Error('Put a condition in { }, like {x > 0}.');conds.push(c);t=t.slice(0,i)}
  if(!t.length)throw Error('Put the condition after an equation, like y = x {x > 0}.');
  const axis=d3?'z':'y',space=d3?['x','y','z']:['x','y'],def=defOf(t);
  const fit=depth(t,k=>k==='~');if(fit.length>1){if(fit.length>3)throw Error('Use only one ~ sign.');return{kind:'fit',sides:[tree(fit[0],fns),tree(fit[2],fns)],conds}}
  if(def){const p=def.params;if(!def.toks.length)throw Error('Not finished yet.');if(tuple(def.toks))throw Error('Type the brackets without a name, like (cos(t), sin(t)).');
    const call=[['v',def.name],['(']];p.forEach((q,i)=>{if(i)call.push([',']);call.push(['v',space[i]||'z'])});call.push([')']);const b=tree(call,fns);
    if(p.length>(d3?2:1))return{kind:'value',sides:[],conds,note:'Ready to use in other lines.'};return{kind:'eq',sides:[['v',axis],b],ops:['='],conds}}
  let name='';if(t[0][0]==='v'&&t[1]?.[0]==='='&&t.length>2&&(tuple(t.slice(2))||t[2][0]==='g')&&t[1][0]==='='&&!space.includes(t[0][1])){name=t[0][1];t=t.slice(2)}
  if(t[0][0]==='q'){const n=t[0][1],rest=t.slice(1);if(rest.length<3||!wrapped(rest))throw Error(`Use it like ${ASK[n][0]}.`);if(n==='truthtable')return{kind:'ask',cmd:n,args:[],toks:rest.slice(1,-1),conds};return{kind:'ask',cmd:n,conds,args:parts_(rest.slice(1,-1),',').map(s=>{if(!s.length)throw Error('Not finished yet.');const tp=tuple(s);if(tp)return['tup',...tp.map(q=>tree(q,fns))];if(s.length===1&&s[0][0]==='v'&&fns[s[0][1]]&&!fns[s[0][1]].rec)return tree([s[0],['('],['v','x'],[')']],fns);if(s.some(k=>CMP.includes(k[0]))){const c=compare(s,fns);return c.ops.length?c:c.sides[0]}return tree(s,fns)})}}
  if(t[0][0]==='c'||t[0][0]==='m'&&(t.length<2||wrapped(t.slice(1)))||t[0][0]==='tone'){const n=t[0][1]||'tone',rest=t.slice(1),eg=CAS[n]||(n==='tone'?'tone(440)':n==='matmul'?'matmul([[1,2],[3,4]], [[0,1],[1,0]])':`${n}([[1,2],[3,4]])`);if(!rest.length||!wrapped(rest)||rest.length<3)throw Error(`Use it like ${eg}.`);
    const args=parts_(rest.slice(1,-1),',').map(s=>{if(!s.length)throw Error('Not finished yet.');if(n==='dsolve'){const at=s[0][0]==='v'&&/^y'{0,5}$/.test(s[0][1])&&s[1]?.[0]==='('&&s.findIndex(k=>k[0]===')');if(at>0&&s[at+1]?.[0]==='='&&!s.slice(2,at).some(k=>k[1]==='x'))return{init:s[0][1].length,ops:['='],sides:[tree(s.slice(2,at),fns),tree(s.slice(at+2),fns)]};s=s.map(k=>k[0]==='v'&&/^y'{1,6}$/.test(k[1])?['v','$'+(k[1].length-1)]:k);if(s.some(k=>k[0]==='v'&&/^y'/.test(k[1])))throw Error("I can go up to 6 slopes.")}if(!s.some(k=>CMP.includes(k[0]))||t[0][0]!=='c')return tree(s,fns);const c=compare(s,fns);return c.ops.length?c:c.sides[0]});return t[0][0]==='tone'?{kind:'tone',sides:args.slice(0,1),conds}:{kind:t[0][0]==='c'?'cas':'mat',cmd:n,args,conds}}
  if(depth(t,k=>k==='->').length>1)return{kind:'action',conds,steps:parts_(t,',').map(s=>{const o=depth(s,k=>k==='->');if(o.length!==3||o[0].length!==1||o[0][0][0]!=='v')throw Error('Use it like a -> a + 1.');return{name:o[0][0][1],to:tree(o[2],fns)}})};
  if(t[0][0]==='g')return{kind:'geo',...command(t,fns),conds,name};
  const tp=tuple(t);
  if(tp){if(tp.length>(d3?3:2))throw Error(d3?'Use at most 3 parts.':'3 parts only work in 3D. Switch to 3D above.');const f=tp.map(s=>tree(s,fns));if(d3&&f.length<3)f.push(N(0));const L=letters(['',...f]);
    if(space.some(s=>L.has(s)))throw Error(`Use t inside the brackets, like (cos(t), sin(t))${d3?', or u and v for a surface':''}.`);
    if(L.has('u')||L.has('v')){if(!d3)throw Error('Use t for a curve. u and v make surfaces in 3D.');return{kind:'surf',f,conds,name,slot:{u:0,v:1}}}
    return L.has('t')?{kind:'curve',f,conds,name,slot:{t:0}}:{kind:'point',f,conds,name,slot:{},literal:f.every(a=>a[0]==='n')}}
  if(!fns.y&&t.some(k=>k[0]==='v'&&/^y''+$/.test(k[1]))&&t.some(k=>k[0]==='='))return line([['c','dsolve'],['('],...t,[')']],fns,d3); // an equation about slopes is solved as one
  if(t[0][1]==="y'"&&t[1]?.[0]==='='&&!d3&&!fns.y)return{kind:'geo',cmd:'slopefield',args:[['expr',tree(t.slice(2),fns)]],conds,name};
  if(t[0][0]==='n'&&(t[0][1]===Math.E||t[0][1]===Math.PI)&&t[1]?.[0]==='='&&t.length>2&&!letters(['',...compare(t,fns).sides]).size)throw Error(`${t[0][1]===Math.E?'e is already a number, 2.71828…':'π is already a number, 3.14159…'} Use another letter.`);
  const c=compare(t,fns);let L=letters(['',...c.sides]);
  if(!d3&&L.has('z'))throw Error('z only works in 3D. Switch to 3D above.');
  const lone=c.sides[0][0]==='v'?c.sides[0][1]:'',plainR=!space.some(s=>L.has(s));
  if(c.ops.length===1&&c.ops[0]==='='&&lone&&plainR){const R=c.sides[1];
    if(lone==='r'&&!d3&&!letters(R).has('r')){const turn=DEG?times(['v','θ'],N(Math.PI/180)):['v','θ'];return{kind:'curve',f:[times(R,f1('cos',turn)),times(R,f1('sin',turn))],conds,name,slot:{θ:0}}}
    if(!NOT_LETTERS.includes(lone)&&!L.has('θ')){if(letters(R).has(lone))throw Error(`${lone} is defined using itself.`);return{kind:'const',name:lone,sides:[R],conds,literal:R[0]==='n'}}}
  if(!d3&&c.ops.length&&(L.has('θ')||lone==='r')){const at=f1('sqrt',['+',['^',['v','x'],N(2)],['^',['v','y'],N(2)]]),an=['f2','atan2',['v','y'],['v','x']];c.sides=c.sides.map(s=>swap(s,{r:at,θ:DEG?times(an,N(180/Math.PI)):an}));L=letters(['',...c.sides])}
  const has=space.some(s=>L.has(s));
  if(!c.ops.length){if(!has&&!L.has('θ'))return{kind:'value',sides:c.sides,conds};if(L.has(axis))throw Error(`Add an = sign, like ${d3?'x^2+y^2+z^2=4':'x^2+y^2=4'}.`);return{kind:'eq',sides:[['v',axis],c.sides[0]],ops:['='],conds}}
  if(!has)throw Error(L.has('θ')?d3&&lone==='r'?'r = … draws a flat curve. Switch to 2D to see it, or type a path like ((3cos(4t))cos(t), (3cos(4t))sin(t), 0).':'Use θ like r = cos(3θ).':`Use ${d3?'x, y or z':'x or y'} in the equation.`);
  if(c.ops.length>1&&c.ops.includes('='))throw Error('Use only one = sign.');
  if(c.ops[0]==='='&&isN(c.sides[1],0)){const s=c.sides[0];if(s[0]==='^'&&s[2][0]==='n'&&s[2][1]>0&&s[2][1]%2===0)c.sides[0]=s[1];else if(s[0]==='f'&&s[1]==='abs')c.sides[0]=s[2]} // (…)^2 = 0 only touches zero, … = 0 crosses it
  return{kind:c.ops[0]==='='?'eq':'ineq',...c,conds,strict:c.ops.some(o=>o==='<'||o==='>')}}
