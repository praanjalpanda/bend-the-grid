// ---------- rewritten equations ----------
// text -> maths markup. Text only ever holds tokens that parse() accepted or show() made.
const NAMED=new RegExp('^('+WORDS.filter(w=>w.length>2&&w!=='tone'&&!['int','sum','prod','for','sqrt'].includes(w)).join('|')+')(?=\\()','i');
function pretty(s){let o='';for(let i=0;i<s.length;i++){const ch=s[i];
  if(ch==='^'){let t;if(s[i+1]==='('){let n=0,j=i+1;do{n+=s[j]==='('?1:s[j]===')'?-1:0;j++}while(n&&j<s.length);t=s.slice(i+2,j-1);i=j-1}else{t=/^-?([\d.]+|[a-z]*)/.exec(s.slice(i+1))[0];i+=t.length}o+=`<sup>${pretty(t)}</sup>`}
  else if(ch==='_'&&/^_(\w|\()/.test(s.slice(i))){const m=/^_(\w+|\([^()]*\))/.exec(s.slice(i));o+=m?`<sub>${esc(m[1].replace(/^\(|\)$/g,''))}</sub>`:'_';i+=m?m[0].length-1:0}
  else if(/^(int|sum|prod)\(/.test(s.slice(i))&&(i===0||!/[a-z]/i.test(s[i-1]))){let n=0,j=s.indexOf('(',i);const a=j;do{n+=s[j]==='('?1:s[j]===')'?-1:0;j++}while(n&&j<s.length);const q=topSplit(s.slice(a+1,j-1),/^,/).filter((_,k)=>k%2===0),k=s.slice(i,a);if(q.length===4){o+=k==='int'?`∫<sub>${pretty(q[2])}</sub><sup>${pretty(q[3])}</sup> ${pretty(q[0])} d${pretty(q[1])}`:`${k==='sum'?'Σ':'Π'}<sub>${pretty(q[1])}=${pretty(q[2])}</sub><sup>${pretty(q[3])}</sup> ${pretty(q[0])}`;i=j-1}else{o+={int:'∫',sum:'Σ',prod:'Π'}[k];i=a-1}}
  else if(/[a-zθφα-ω]/i.test(ch)){const w=NAMED.exec(s.slice(i))?.[0]||/^(asinh|acosh|atanh|sinh|cosh|tanh|asin|acos|atan2|atan|sqrt|sin|cos|tan|exp|abs|erf|normalpdf|normalcdf|gamma|log|ln|pi|floor|ceil|round|sign|fact|min|max|mod|ncr|npr|gcd|lcm|int|sum|prod)/i.exec(s.slice(i))?.[0];if(w){o+={pi:'π',sqrt:'√',int:'∫',sum:'Σ',prod:'Π'}[w]||w;i+=w.length-1}else o+=`<i>${ch}</i>`}
  else o+=ch==='-'?'−':ch==='*'?'·':ch==='<'?(s[i+1]==='='?(i++,'≤'):'&lt;'):ch==='>'?(s[i+1]==='='?(i++,'≥'):'&gt;'):ch==='&'?'&amp;':ch}return o}
const tryy=f=>{try{return f()}catch(e){if(e.message!=='long')throw e;return null}};
function results(){
  const flat_=plain();$('out').hidden=flat_;$('factsnone').hidden=!flat_;for(const u of ui.values())if(u.nw.innerHTML)u.nw.innerHTML='';if(flat_&&!rows[dim].some(r=>r.via.length))return;const keep_=[SIZE.terms,SIZE.shown];if(full){SIZE.terms=1500;SIZE.shown=600}
  try{const J=joinOf(now()),w=J?writtenPatches(J):written();for(const[id,h]of w.rows)if(ui.get(id))ui.get(id).nw.innerHTML=(h.startsWith('<p>There’s no')?'':`<p>${w.held.has(id)?'The equation is now':'On this grid the same shape is'}</p>`)+h;$('res').innerHTML=(pointsOf(g)&&(pointFormula(pointsOf(g))+pointWords(pointsOf(g))))||(toolOf(g)&&`<p>Made by <b>${TOOLBOX[toolOf(g).id]?.n||'a tool'}</b>. It’s worked out in numbers, not by one short formula.</p>`)||w.grid||'<p>This grid is too bent for a short formula.</p>'}finally{[SIZE.terms,SIZE.shown]=keep_}}
const P_ym=G=>{const F=frame(G);return(G.ym||0)-G.xk*dot(F.x.n,F.y.e)},go_text=G=>{const f=tryy(()=>forms(G).i);return f&&tryy(()=>f.map(a=>show(symb(a,{x:letter('X'),y:letter('Y')}),6)))};
const go_=f=>{try{return f()}catch{return null}};
function writtenPatches({l,e}){ // each patch has its own equations
  const list=[...l,['',e]].slice(0,8).map(([c,o])=>({c,w:written({...fullG(o),mid:1})})),rows=new Map(),held=new Set(),say_=c=>c?`<p class="x">Where ${pretty(c.replace(/\s+/g,''))}</p>`:'<p class="x">Everywhere else</p>';
  for(const r of A.lines.keys()){const id=rows_2(r);const h=list.map(({c,w})=>w.rows.has(id)?say_(c)+w.rows.get(id):'').join('');if(h){rows.set(id,h);if(list.some(q=>q.w.held.has(id)))held.add(id)}}
  return{rows,held,grid:list.map(({c,w})=>say_(c)+(w.grid||'<p>The plain grid, or one with no short formula.</p>')).join('')}}
const rows_2=i=>rows[dim][i]?.id;
function written(G=now()){
  const d3=dim===3,x=letter('x'),y=letter('y'),z=d3?letter('z'):undefined,cap=full?20000:400;
  const ks=Object.keys(G).filter(k=>(/[k]$/.test(k)||WHOLE.includes(k))&&G[k]).map(k=>Math.abs(G[k])),dg=Math.min(9,5+Math.max(0,Math.round(-2*Math.log10(Math.min(1,...ks))))); // gentle bends need more digits
  const S=tryy(()=>symGrid(G,x,y,z)),rule=S&&S.slice(0,dim).map((p,i)=>'XYZ'[i]+' = '+show(p,dg)),fits=rule&&rule.join('').length<(rings(G)&&!warps(G).length?1e9:cap);let h='';const Q=!warps(G).length&&rings(G),out=new Map(),held=new Set(),flat_=Object.keys(slim(G)).every(k=>k==='mid'),none=[x,y,z??num(0)];
  const own_=(r,o,p)=>{ // a held row, written out on the grid in view
    const here=['p',slim(G)],end=r.keep?r.via:addStep(r.via,here),cut=end.length<r.via.length,c=(t,s='')=>`<div class="m${s}" style="color:${colour(r)}">${pretty(t)}</div>`,go=f=>{try{return f()}catch{return null}};
    if(o.f||o.kind==='point'){const q=go(()=>spelled(p,end,dim)),e=q&&go(()=>envFor(q,none,A.env)),t=e&&go(()=>q.f.map((f,i)=>'xyz'[i]+' = '+show(symb(f,e),dg)));return t&&t.join('').length<cap+100?t.map(q=>c(q,' s')).join(''):null}
    const t=go(()=>{if(r.keep||cut||flat_){const q=spelled(p,r.keep||flat_?r.via:end,dim);return q&&rewrite(q,none,dg,A.env)}const q=spelled(p,r.via,dim);return q&&S&&rewrite(q,S,dg,A.env)});return t&&t.length<cap?c(t):null};
  for(const{r,o}of shown())if(r.via.length&&o.via&&o.parts){let h=o.parts.slice(0,3).map(p=>own_(r,o,p)||(go_(()=>spelled(p,r.via,dim))?'<p>Too long to write out, but the graph is exact.</p>':'<p>There’s no short formula for this one, but the graph is exact.</p>')).join('');if(o.parts.length>3)h+=`<p>and ${o.parts.length-3} more like it</p>`;if(/^<p>Too long/.test(h)&&!full)h+='<button data-full="1">Try to write it out</button>';out.set(r.id,h);if(r.keep)held.add(r.id)}
  if(!flat_)for(const{r,o}of shown())if(!r.keep&&!(r.via.length&&o.via)&&o.parts&&o.kind!=='path'&&!o.parts[0]?.plain){let caps=false;h='';const m=(t,s='')=>`<div class="m${s}" style="color:${colour(r)}">${pretty(t)}</div>`;
    for(const p of o.parts.slice(0,3)){
      if(o.kind==='point'){const to=p.fn.map(f=>f()).slice(0,dim),b=address(place(G,A.env),to,ranges(G,views[dim].w).slice(0,dim));h+=m((o.name?o.name+' = ':'')+(b?`(${b.map(v=>+v.toFixed(3)).join(', ')})`:'no address on this grid'));continue}
      if(o.f){const e=envFor(p,[x,y,z??num(0)],A.env),t=S&&fits&&tryy(()=>S.slice(0,dim).map((s,i)=>show(s,dg)+' = '+show(symb(p.f[i],e),dg)));if(t&&t.join('').length<cap+100)h+=t.map(q=>m(q,' s')).join('');else{caps=true;h+=tryy(()=>p.f.slice(0,dim).map((f,i)=>m('XYZ'[i]+' = '+show(symb(f,e),dg),' s')).join(''))??''}continue}
      const t=S&&tryy(()=>rewrite(p,S,dg,A.env));
      if(t&&t.length<cap)h+=m(t);else{caps=true;h+=m(tryy(()=>rewrite(p,[letter('X'),letter('Y'),letter('Z')],dg,A.env))??'too long to write out')}
}
    if(o.parts.length>3)h+=`<p>and ${o.parts.length-3} more like it</p>`;
    if(caps)h+=`<p>Written out in full this is ${fits&&!rings(G)?'very':'too'} long, so X and Y are the plain-grid coordinates.</p>`;if(caps&&!full&&!anim&&!(Q&&!Q.forward))h+='<button data-full="1">Write it out anyway</button>';out.set(r.id,h)}
  const back_=Q&&go_text(G),said=G.xk&&!G.yk&&!G.zk&&!warps(G).length&&!G.xs&&!G.ys&&Math.abs(P_ym(G))<1e-9?`<p class="x">y is the distance from the centre, and x is ${Math.abs(Math.abs(G.xk)-1)<1e-9?'the angle':'the distance round a ring of radius '+inf(Math.abs(G.xk))}.</p>`:'';
  const grid=said+(Q?back_?`<p class="x">The address of a point (X, Y)${d3?', with z as usual':''}</p><div class="m s x">${back_.map((t,i)=>pretty('xy'[i]+' = '+t)).join('<br>')}</div>`:'':fits?`<p class="x">Where the address (${d3?'x, y, z':'x, y'}) really is</p><div class="m s x">${rule.map(pretty).join('<br>')}</div>`:'');return{rows:out,grid,held}}
