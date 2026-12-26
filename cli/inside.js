// The btg command's own part. It runs in the page's scope (see page.mjs), so it uses the page's readers, presets, tools and wording instead of a second copy of them.
const bare=h=>String(h).replace(/<button[^>]*>.*?<\/button>/gs,'').replace(/<(sup|sub)>(.*?)<\/\1>/g,(_,k,t)=>{const s=t.replace(/<[^>]+>/g,'');return(k==='sup'?'^':'_')+(/^[\w.−-]+$/.test(s)?s:`(${s})`)}).replace(/<\/dt>/g,': ').replace(/<br>|<\/(p|div|li|dd|tr)>/g,'\n').replace(/<[^>]+>/g,'').replace(/&(lt|gt|amp|quot|#39|nbsp);/g,(_,k)=>({lt:'<',gt:'>',amp:'&',quot:'"','#39':"'",nbsp:' '})[k]).replace(/\n{2,}/g,'\n').trim();
const cliFind=(l,want,what,list)=>{const s=want.trim().toLowerCase(),n=l.find(([k,t])=>k.toLowerCase()===s||t.toLowerCase()===s);if(n)return n[0];const near=l.filter(([k,t])=>(k+' '+t).toLowerCase().includes(s)).slice(0,6).map(([k])=>k);throw Error(`There is no ${what} called “${want}”.${near.length?` Did you mean ${near.join(', ')}?`:''} See them all with: btg list ${list}`)};
const cliNum=(t,what)=>{const v=evalText(String(t),{});if(!Number.isFinite(v))throw Error(`${what} needs a number, not “${t}”.`);return v},cliNums=(t,what,n)=>{const l=String(t).split(',').map(s=>cliNum(s,what));if(l.length!==n)throw Error(`${what} needs ${n} numbers with commas between them.`);return l};
const cliPair=(t,what)=>{const i=String(t).indexOf('=');if(i<1)throw Error(`${what} is written like name=value, not “${t}”.`);return[t.slice(0,i).trim(),t.slice(i+1).trim()]};
const cliRead=()=>{A=readRows();ends();A=readRows()};

const typed=new Map(),cliInput=r=>typed.get(r.tex)||toText(r.tex).replace(/\s+/g,' ').replace(/\^\((\w+)\)/g,'^$1').trim();
function cliBuild(lines,o){typed.clear();for(const t of lines)typed.set(toTex(t),t); // the graph the options describe. o.file is a graph that was opened, to start from
  dim=2;rows={2:paint([mk()]),3:paint([mk()])};g={...PLAIN,own:null};views={2:{...HOME[2]},3:{...HOME[3]}};opt={...OPT};
  if(o.file){load(o.file);if(o.d3)dim=3}else if(o.d3)dim=3;
  if(o.example){dim=Object.keys(EX[2]).concat(Object.keys(EX[3])).includes(o.example)?EX[2][o.example]&&!o.d3?2:3:EX[2][cliFind([2,3].flatMap(d=>Object.keys(EX[d]).map(n=>[n,n])),o.example,'example','examples')]?2:3;
    const n=cliFind(Object.keys(EX[dim]).map(n=>[n,n]),o.example,'example','examples'),x=dim===2?EXTRA[n]||{}:{};g={...PLAIN,own:null,...PRE2[x.p],...x.g};Object.assign(views[dim],x.v);Object.assign(opt,{same:!x.v?.k,...x.o});rows[dim]=paint(EX[dim][n].map(([t,q])=>mk(t,JSON.parse(JSON.stringify(q||{})))))}
  if(o.deg)opt.deg=true;
  const drop=!o.file&&!o.example,old=[...drop?[]:rows[dim],...lines.map((t,i)=>mk(toTex(t),{keep:o.keep!=='shape',hide:i<(o.before||0)}))],sets=(o.set||[]).map(t=>{const[k,v]=cliPair(t,'--set');return[k,mk(toTex(`${k}=${v}`),{})]}),had=k=>r=>!r.type&&new RegExp(`^\\s*${k.replace(/[^\w]/g,'\\$&')}\\s*=`).test(toText(r.tex)); // --set takes the place of a letter that is already there
  for(const[k,r]of sets){const i=old.findIndex(had(k));if(i>=0)old[i].tex=r.tex}
  rows[dim]=paint([...old,...sets.filter(([k])=>!old.some(had(k))).map(([,r])=>r)].map(r=>({...r,col:undefined})));if(!rows[dim].length)rows[dim]=paint([mk()]);
  if(o.keep&&!['shape','equation'].includes(o.keep))throw Error('--keep takes shape or equation.');if(o.keep)for(const r of rows[dim])r.keep=o.keep!=='shape';
  setDegrees(opt.deg);cliRead();
  if(o.grid!==undefined){const P=dim===2?PRE2:PRE3,other=dim===2?PRE3:PRE2;let n;try{n=cliFind(Object.keys(P).map(n=>[n,n]),o.grid,'grid','grids')}catch(e){if(Object.keys(other).some(n=>n.toLowerCase()===o.grid.trim().toLowerCase()))throw Error(`${o.grid} is a ${dim===2?'3D':'2D'} grid. ${dim===2?'Add --3d.':'Leave out --3d.'}`);throw e}g={...PLAIN,own:null,...P[n]}}
  for(const t of o.bend||[]){const[k,v]=cliPair(t,'--bend');if(/^[XYZ]$/.test(k)){const i='XYZ'.indexOf(k),own=(madeOf(g)?null:g.own)||['','',''];g.own=own.map((s,j)=>j===i?toTex(v):s);const w=warps({...PLAIN,own:g.own}),miss=[...letters(['',...w[0].f])].find(q=>!'xyz'.includes(q)&&!(q in A.env));if(miss)throw Error(`Say what ${miss} is, like --set ${miss}=1.`);continue}if(!Object.hasOwn(PLAIN,k))throw Error(`There is no grid setting called “${k}”. See them all with: btg list settings`);g[k]=cliNum(v,'--bend '+k)}
  if(o.point)g.own=pointsText(cleanPoints({how:'mul',s:1,w:0,bg:0,l:o.point.map(t=>{const l=String(t).split(',').map(s=>cliNum(s,'--point'));if(l.length<2||l.length>7)throw Error('--point needs a place, and an index if you like: --point 2,0,0.5');return[...l,...PT0.slice(l.length)]})}));
  for(const{name,box}of o.tool||[]){const T=Object.entries(TOOLBOX).filter(([,T])=>dim===3?!T.flat:!T.deep),id=cliFind(T.map(([k,T])=>[k,T.n]),name,`tool in ${dim}D`,'tools'),v={};
    for(const[k,t]of box){if(k==='preset'){const S=TOOLBOX[id].sets||{},n=cliFind(Object.keys(S).map(n=>[n,n]),t,'preset for this tool',`tools ${id}`);Object.assign(v,S[n]);continue}const f=TOOLBOX[id].f.find(f=>f[0]===k||f[1].toLowerCase()===k.toLowerCase());if(!f)throw Error(`${TOOLBOX[id].n} has no box called “${k}”. It has: ${TOOLBOX[id].f.map(f=>f[0]).join(', ')}.`);
      if(f[2]==='pick'){v[f[0]]=cliFind(Object.entries(f[4]),t,`choice for ${k}`,`tools ${id}`)}else v[f[0]]=f[2]==='on'?!/^(false|off|no|0)$/i.test(t):t}
    useTool_(id,v,true)}
  for(const t of o.opt||[]){const[k,v]=cliPair(t,'--opt');if(!Object.hasOwn(OPT,k))throw Error(`There is no option called “${k}”. See them all with: btg list options`);opt[k]=typeof OPT[k]==='boolean'?!/^(false|off|no|0)$/i.test(v):v}
  for(const[k,l,d]of[['mean',MEANS,2],['hold',KEEPS,2],['see',dim===3?SEE3:SEE]])if(opt[k]&&!Object.hasOwn(l,opt[k]))throw Error(`${k} takes one of: ${Object.keys(l).filter(Boolean).join(', ')}.`);
  const[w,h]=o.size||[1200,800],m=Math.min(w,h),v=views[dim],X=o.x&&cliNums(o.x,'--x',2),Y=o.y&&cliNums(o.y,'--y',2);
  for(const[q,n]of[[X,'--x'],[Y,'--y']])if(q&&!(q[1]>q[0]))throw Error(`${n} goes from the smaller number to the bigger one, like ${n} -5,5.`);
  if(dim===3){if(Y)throw Error('--y is for flat graphs. In 3D use --x for how much to show, and --turn for the side you look from.');if(X)v.w=X[1]-X[0];if(o.turn){const[a,b]=cliNums(o.turn,'--turn',2);v.yaw=a*Math.PI/180;v.tip=b*Math.PI/180}}
  else{if(o.turn)throw Error('--turn is for 3D graphs. Add --3d.');if(X){v.w=(X[1]-X[0])*m/w;v.x=(X[0]+X[1])/2}if(Y){v.y=(Y[0]+Y[1])/2;if(X){v.k=v.w*h/m/(Y[1]-Y[0]);opt.same=Math.abs(v.k-1)<1e-9}else v.w=(Y[1]-Y[0])*m/h}}
  W=w;H=h;load(state());setDegrees(opt.deg);cliRead();return cliState()} // through the same check as a shared link, so nothing odd gets as far as the picture
const cliState=()=>JSON.parse(JSON.stringify({...state(),rows:{[dim]:rows[dim].map(({id,...r})=>r)}}));

const cliSteps=l=>l?.map(([w,t])=>t?`${w}: ${t}`:w);
function cliAnswer(facts_){ // every line as plain data
  const G=now(),bent=!plain(),wrote=bent?tryStep(()=>{const J=joinOf(G);return(J?writtenPatches(J):written()).rows}):null;
  return rows[dim].map((r,i)=>{const o=A.lines[i],out={input:r.type||cliInput(r),kind:o.kind};if(o.name)out.name=o.name;if(r.type&&r.type!=='table'||o.kind==='note')return out;
    if(o.error)return{...out,error:o.error};if(o.need?.length)return{...out,needs:o.need};if(o.kind==='empty')return out;
    if(o.kind==='cas')return{...out,cas:{key:o.key,cmd:o.cmd,args:o.args,env:Object.fromEntries(Object.entries(A.env).filter(([,v])=>typeof v==='number'))}};
    const say_=[],a=o.answer;
    if(a){say_.push(...a.said||[],...a.lines||[]);if(a.note)out.note=a.note;if(a.table)out.table=a.table;if(a.steps)out.steps=cliSteps(a.steps);if(a.graph)out.graph=a.graph}
    else if(o.kind==='const'||o.kind==='value'){if(o.value!==undefined)out.value=o.value;if(!o.fit)say_.push(o.yes||o.note||(Array.isArray(o.value)?`= [${o.value.map(nm).join(', ')}]`:o.literal?'':bare(exact(o.value,o))));if(o.how)out.steps=cliSteps(o.how)}
    if(spotText(o))say_.push(spotText(o));if(o.text)say_.push('= '+o.text);if(o.many){out.points=o.many.map(p=>p.slice(0,dim));say_.push(`(${out.points.map(p=>p.map(v=>nm(+v.toPrecision(10))).join(', ')).join('), (')})`)}
    if((o.kind==='path'||o.what)&&Number.isFinite(o.value)&&!o.at){out.value=o.value;say_.push(`${{newton:'Lands on x',volume:'Volume'}[o.what||o.cmd]||'Area'} = ${nm(o.value)}`)}if(o.said)say_.push(o.said);
    if(o.fit){out.fit=Object.fromEntries(o.fit);out.r2=o.r2;say_.push(o.fit.map(([v,p])=>`${v} = ${nm(p)}`).join(', '),`Fit quality R² = ${nm(o.r2)}`)}
    if(DRAWN.includes(o.kind)&&!(o.kind==='point'))out.drawn=true;const p=o.parts?.flatMap(p=>p.paths||[]);if(p?.length)out.paths=p.map(l=>l.map(q=>q.slice(0,dim)));
    const w=wrote?.get(r.id);if(w){out.onGrid=bare(w).split('\n');say_.push(...out.onGrid)}
    if(facts_&&!a){const f=tryStep(()=>bare(facts(o)));if(f)out.facts=f.split('\n')}
    out.text=say_.filter(Boolean);return out})}
const cliGrid=()=>{const w=plain()?null:tryStep(()=>written());return w?.grid?bare(w.grid).split('\n'):[]};

function cliList(what,word){
  const say_=(k,t)=>[k,t],P=(d)=>Object.entries(GROUPS[d]).flatMap(([t,l])=>l.map(n=>say_(n,`${t}${d===3?', in 3D':''}`))),L={
    commands:()=>Object.keys(INPUTS).map(n=>say_(n,PROP_TITLE(n)[0])),
    grids:()=>[...P(2),...P(3)],
    tools:()=>Object.entries(TOOLBOX).map(([id,T])=>say_(id,`${T.n}${T.deep?', in 3D':''}. ${T.say}`)),
    examples:()=>[2,3].flatMap(d=>Object.keys(EX[d]).map(n=>say_(n,d===3?'in 3D':'in 2D'))),
    settings:()=>{const d=dim;dim=3;const l=[...'xyz'].flatMap(a=>axisRows(a).map(([k,n])=>say_(a+k,`${a}-axis: ${n}`)));dim=d;return[...l,...WHOLE_ROWS.map(([k,n])=>say_(k,n)),...[...'XYZ'].map(k=>say_(k,`your own rule: where (x, y${k==='Z'?', z':''}) goes. For a complex rule use X with w=…`))]},
    options:()=>{const words={mean:'what an address stands for: '+Object.keys(MEANS).filter(Boolean).join(', '),see:'colour the grid by: '+Object.keys(SEE).filter(Boolean).join(', ')+'. In 3D: '+Object.keys(SEE3).filter(Boolean).join(', '),hold:'what to keep while it bends: '+Object.keys(KEEPS).filter(Boolean).join(', '),deg:'angles in degrees',grid:'grid lines',small:'half-step lines',nums:'numbers on the axes',marks:'mark crossings, peaks and dips',orig:'show the plain grid behind',right:'keep lines at 90°',big:'big lines and numbers',sharp:'strong contrast',nx:'name of the x-axis',ny:'name of the y-axis',nz:'name of the z-axis',bg:'background colour, like #101820',ax:'colour of the x-axis',ay:'colour of the y-axis',az:'colour of the z-axis',lx:'colour of the x lines',ly:'colour of the y lines',lz:'colour of the z lines',sx:'step between x lines',sy:'step between y lines'};return Object.entries(words).filter(([k])=>k in OPT).map(([k,t])=>say_(k,t))}};
  if(what==='tools'&&Object.hasOwn(TOOLBOX,word))return cliHelp(word);if(!L[what])throw Error(`btg list takes one of: ${Object.keys(L).join(', ')}.`);const w=(word||'').toLowerCase();return L[what]().filter(([k,t])=>(k+' '+t).toLowerCase().includes(w))}
function cliHelp(n){
  if(Object.hasOwn(TOOLBOX,n)){const T=TOOLBOX[n];return[[n,`${T.n}. ${T.say}`],...T.f.map(([k,t,type,d,x])=>['  '+k,`${t}${type==='pick'?`: ${Object.keys(x).map(k=>k||'(empty)').join(', ')}`:type==='on'?': on or off':''}. Usually ${d===''?'empty':d}`]),...Object.keys(T.sets||{}).length?[['  presets',Object.keys(T.sets).join(', ')]]:[]]}
  const all=[HELP,HELP3].flatMap(H=>Object.values(H).flat()),ex=all.filter(([c])=>new RegExp(`(^|[^a-z])${n.replace(/\W/g,'')}\\(`,'i').test(c)).slice(0,6);
  if(Object.hasOwn(INPUTS,n)){const[t,e]=PROP_TITLE(n);return[[n,t],...INPUTS[n].forms.flatMap((f,i)=>[...i?[['','or, another way to fill it:']]:[],...f.filter(b=>b.k).map(b=>['  '+b.k,`${b.d}${b.opt?' (may be left out)':''}${b.more?' (as many as you like)':''}`])]),...(ex.length?ex.map(([c,t])=>[c,t]):[[e,'an example']])]}
  if(ex.length)return ex;const near=cliList('commands',n).slice(0,12);if(near.length)return near;throw Error(`I know nothing called “${n}”. Look for a word with: btg list commands ${n}`)}
return{
  build:cliBuild,answer:cliAnswer,grid:cliGrid,list:cliList,help:cliHelp,CASLIB,CASSUM,quickSlope,HOME:HOMEPAGE,
  code:()=>pack(brief()),open:unpack,
  algebra:job=>{const{out}=answerFor(job);return out},
  words:t=>{try{const l=oneWord(t)||words(t);if(l?.length)return l}catch{}throw Error('I didn’t get that. Try “roots of x^2-4” or “derivative of sin x”.')},
  all:()=>({help:{2:Object.values(HELP).flat().map(l=>l[0]),3:Object.values(HELP3).flat().map(l=>l[0])},grids:{2:Object.keys(PRE2),3:Object.keys(PRE3)},examples:{2:Object.keys(EX[2]),3:Object.keys(EX[3])},tools:Object.entries(TOOLBOX).map(([id,T])=>({id,flat:!!T.flat,deep:!!T.deep,sets:Object.keys(T.sets||{})}))}), // for the tests
  names:()=>rows[dim].flatMap((r,i)=>{const o=A.lines[i],m=/^\s*([a-zA-Z]\w*)\s*(\([^=]*\))?\s*=/.exec(toText(r.tex)),k=o?.name||m?.[1];return k&&!o.error&&(m?.[2]||!DRAWN.filter(k=>k!=='point').includes(o.kind))?[[k,cliInput(r)]]:[]})};
