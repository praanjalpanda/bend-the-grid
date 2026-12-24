// ---------- 3D ----------
let gl,geo={};
function initGL(){
  gl=glc.getContext('webgl2',{antialias:true,preserveDrawingBuffer:true});if(!gl)return;
  const cam='uniform mat3 V;uniform vec2 s;uniform float L;vec4 eye(vec3 p){vec3 v=V*p;return vec4(v.xy*s,v.z/(8.*L),1.+v.z/(4.*L));}';
  const prog=(v,f)=>{const p=gl.createProgram();for(const[t,c]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,'#version 300 es\nprecision highp float;'+c);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);return p};
  geo.sp=prog(cam+'in vec3 p,n;out vec3 N,q;void main(){gl_Position=eye(p);N=V*n;q=p;}','uniform float L;uniform vec3 col;uniform float al,high;in vec3 N,q;out vec4 o;void main(){vec3 a=abs(q);if(max(a.x,max(a.y,a.z))>1.5*L)discard;float d=abs(dot(normalize(N),normalize(vec3(-.35,.75,-.6))));float t=clamp(q.z/(2.*L)+.5,0.,1.);vec3 c=high>.5?clamp(vec3(1.5)-abs(vec3(4.*t-3.,4.*t-2.,4.*t-1.)),0.,1.):col;o=vec4(c*(.42+.62*d)*al,al);}');
  geo.lp=prog(cam+'uniform vec2 vp;in vec3 p,e;in vec2 k;in vec3 c;out vec3 q,C;void main(){vec4 A=eye(p),B=eye(e);vec2 d=(B.xy/B.w-A.xy/A.w)*vp;d/=max(length(d),1e-6);A.xy+=vec2(-d.y,d.x)*k.x*k.y/vp*A.w;A.z-=.0015*A.w;gl_Position=A;q=p;C=c;}','uniform float L,al;in vec3 q,C;out vec4 o;void main(){vec3 a=abs(q);if(max(a.x,max(a.y,a.z))>1.5*L)discard;o=vec4(C*al,al);}');
  const vao=(p,list,stride)=>{const a=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(a);gl.bindBuffer(gl.ARRAY_BUFFER,b);let o=0;for(const[n,k]of list){const l=gl.getAttribLocation(p,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,stride*4,o*4);o+=k}return{a,b}};
  geo.s=vao(geo.sp,[['p',3],['n',3]],6);geo.i=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,geo.i);geo.l=vao(geo.lp,[['p',3],['e',3],['k',2],['c',3]],11)}
const rgb=s=>{const n=s.match(/[\d.]+/g).slice(0,3).map(Number);return/^color\(/.test(s)?n:n.map(v=>v/255)};
function shape3(G,P,L,step,rg){ // surfaces and lines, rebuilt only when something other than the camera changes
  const vert=[],tri=[],ln=[],id=(x,y,z)=>[x,y,z,7,true],real=[[-L,L],[-L,L],[-L,L]].map(([a,b])=>[a,b*1.0007]);geo.runs=[];geo.marks=[]; // tiny shift so surfaces miss exact cube corners
  let al=1;const surf=(pts,t,col)=>{const o=vert.length/6,from=tri.length;for(const p of pts)vert.push(p[0],p[1],p[2],0,0,0);const good=p=>p[4]&&isFinite(p[0]+p[1]+p[2]);
    for(let i=0;i<t.length;i+=3){const[a,b,c]=[pts[t[i]],pts[t[i+1]],pts[t[i+2]]];if(!good(a)||!good(b)||!good(c)||a[3]!==b[3]||a[3]!==c[3])continue;
      const n=cross([b[0]-a[0],b[1]-a[1],b[2]-a[2]],[c[0]-a[0],c[1]-a[1],c[2]-a[2]]);for(let k=0;k<3;k++){const v=o+t[i+k];tri.push(v);for(let j=0;j<3;j++)vert[v*6+3+j]+=n[j]}}
    geo.runs.push([from,tri.length-from,col,al]);return tri.length>from};
  const ribbon=(pts,w,C)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1].slice(0,3),b=pts[i].slice(0,3),v2=[...a,...b,-1,w,...C],v3=[...b,...a,-1,w,...C];ln.push(...a,...b,1,w,...C,...v2,...v3,...v2,...b,...a,1,w,...C,...v3)}};
  const list=shown(),fields=list.filter(s=>!s.o.f&&s.o.kind!=='path').reduce((n,s)=>n+(s.o.parts?.length||0),0),N=fields<2?44:fields<4?34:26;
  const halves_=(p,both)=>p.sided&&both.length>1&&P.other?[(x,y,z,s)=>(s?P.other:P)(x,y,z)]:both; // a held shape knows which half it is on
  for(const{r,o:o_}of list){const real_=P.addr&&r.keep&&(o_.kind==='eq'||o_.kind==='ineq'),o=real_?{...o_,parts:o_.parts.map(p=>onRings(P,p,G))}:o_,name=css(colour(r)),col=rgb(name),f=r.keep&&!real_?P:id,both=f===P?[P,...P.twins||(P.other?[P.other]:[])]:[f];let any=false;al=opt.clear?Math.min(r.al,.45):r.al;
    if(o.at){geo.marks.push([f(...o.at),nm(+o.value.toFixed(2))+(o.unit||''),name,true]);continue}
    if(o.kind==='table'){for(const s of o.sets){if(r.join)ribbon(flatPaths([s],f,12)[0]||[],2.5,col);for(const q of s)geo.marks.push([f(...q),'',name,false])}continue}
    if(o.kind==='heat'){const paint_=o.parts[0].paint;if(f===P)for(const f of both)heatSheets(f,rg,L,surf,q=>paint_(...q),P.rest);else heatSheets(id,real,L,surf,q=>paint_(...q),[0,0,0]);empty(r,false);continue}
    for(const p of o.parts){
      if(o.kind==='point'){if(p.ok()){geo.marks.push([(f===P?spotOn(P,r):f)(...p.fn.map(k=>k())),labelOf(r,o.name),name,undefined,markStyle(r)]);any=true}}
      else if(o.kind==='path'){for(const l of flatPaths(p.paths,f,24)){ribbon(l,r.width+1,col);any=true}if(p.fill){const l=p.paths[0].slice(0,-1),c=l.reduce((s,q)=>vadd(s,q,1/l.length),[0,0,0]),M=10,pts=[],t=[];for(let i=0;i<l.length;i++){const a=l[i],b=l[(i+1)%l.length];for(let u=0;u<=M;u++)for(let v=0;v<=M;v++){const e=a.map((q,j)=>q+(b[j]-q)*v/M);pts.push(f(...c.map((q,j)=>q+(e[j]-q)*u/M)));if(u<M&&v<M){const k=pts.length-1;t.push(k,k+1,k+M+2,k,k+M+2,k+M+1)}}}surf(pts,t,col)}}
      else if(o.kind==='curve')for(const l of halves_(p,both).flatMap(f=>traces(p,span(r,o)[0],f,900))){ribbon(l,r.width+1,col);any=true;if(o.arrow)geo.marks.push([l.at(-1),'',name,false])}
      else if(o.kind==='surf')for(const f of halves_(p,both)){const[[a,b],[c,d]]=span(r,o),M=72,pts=[],t=[];for(let j=0;j<=M;j++)for(let i=0;i<=M;i++){const u=a+(b-a)*i/M,v=c+(d-c)*j/M,q=p.fn.map(k=>k(u,v));pts.push(p.ok(u,v)&&q.every(isFinite)?f(...q):[NaN,0,0,0,false]);if(i<M&&j<M){const k=j*(M+1)+i;t.push(k,k+1,k+M+2,k,k+M+2,k+M+1)}}any=surf(pts,t,col)||any}
      else{const box=(r.keep&&!real_?rg:real).map(([a,b])=>{const e=r.keep&&!real_?Math.max(0,b-a):0;return[a+e*.00021,Math.max(b,a+1e-6)-e*.00032]}),solid=o.kind==='ineq',room=box.map(([a,b])=>[a,b,(b-a)*.004]),F=solid?(x,y,z)=>{const w=[x,y,z].reduce((m,v,i)=>Math.min(m,v-room[i][0]-room[i][2],room[i][1]-room[i][2]-v),Infinity),v=p.F(x,y,z);return Math.min(w,Number.isNaN(v)?-1e-3:v)}:p.F; // a solid is closed off at the edge of the box
        for(const s of p.sided&&f===P&&P.other?[0,1]:[-1]){const q=memo('m'+N+s+p.key+box,()=>mesh(s===1?(x,y,z)=>{const w=F(x,y,z),v=p.F(x,y,z,true);return solid?Math.min(room.reduce((m,[a,b,c],i)=>Math.min(m,[x,y,z][i]-a-c,b-c-[x,y,z][i]),Infinity),Number.isNaN(v)?-1e-3:v):v}:F,box,N));for(const f of s===1?[P.other]:P.twins?both:[both[0]]){const pts=[];for(let i=0;i<q.v.length;i+=3)pts.push(f(q.v[i],q.v[i+1],q.v[i+2]));any=surf(pts,q.t,col)||any}}}}
    empty(r,!any)}
  const col=[rgb(css('--lx')),rgb(css('--ly')),rgb(css('--lz'))],axis_=[rgb(css('--x')),rgb(css('--y')),rgb(css('--z'))],tone=(j,w)=>(w>2?axis_:col)[j],m=Math.round(L/step),sys=P.system;
  const line=(j,at,w)=>{for(const f of[P,...P.twins||[]])for(const l of trail(t=>{const q=[...at];q[j]=t;return f(...q)},rg[j],96))ribbon(l,w,tone(j,w))};
  if(opt.orig&&!plain())for(let n=-m;n<=m;n++)for(const[j,k]of[[0,1],[1,0]]){const a=[0,0,0],b=[0,0,0];a[k]=b[k]=n*step;a[j]=-L;b[j]=L;ribbon([a,b],1,rgb(css('--line')))}
  if(opt.grid&&P.addr){ // rings and straight lines, on the same three sheets, inside the box
    const put=(l,z,w,c)=>{let run=[];const end=()=>{if(run.length>1)ribbon(run,w,c);run=[]};for(const p of outline(l,p=>[p[0],p[1]],1,3*L,3*L))Math.max(Math.abs(p[0]),Math.abs(p[1]))<=1.25*L?run.push([p[0],p[1],z]):end();end()};
    const lay=(j,n,z,w)=>{const l=P.curve(j,n);if(!l)return;if(l.c)put(l,z,w,tone(1-j,w));else{const k=Math.hypot(...l.d),d=[l.d[0]/k,l.d[1]/k],mid=l.ray?0:-(l.p[0]*d[0]+l.p[1]*d[1]),pts=Array.from({length:97},(_,i)=>{const t=mid+(l.ray?i/96*4*L:(i/48-1)*2*L);return[l.p[0]+d[0]*t,l.p[1]+d[1]*t]});let run=[];for(const p of pts)Math.max(Math.abs(p[0]),Math.abs(p[1]))<=1.02*L?run.push([p[0],p[1],z]):(run.length>1&&ribbon(run,w,tone(1-j,w)),run=[]);if(run.length>1)ribbon(run,w,tone(1-j,w))}};
    const up=space(G.zs,-L),top=space(G.zs,L),post=(p,w)=>{if(p[4]&&Math.max(Math.abs(p[0]),Math.abs(p[1]))<=1.25*L)ribbon([[p[0],p[1],up],[p[0],p[1],top]],w,tone(2,w))};
    for(let n=-3*m;n<=3*m;n++){const s=n*step,Z=space(G.zs,s),[X0,Y0]=P.rest;for(const j of[0,1])if(Math.abs(s-P.rest[j])>1e-9)lay(j,s,0,1.3);for(const f of[P,P.other]){post(f(s,Y0),1.3);if(n)post(f(X0,s),1.3)}if(n&&Math.abs(n)<=m)for(const j of[0,1])lay(j,P.rest[j],Z,1.3)}for(const j of[0,1])lay(j,P.rest[j],0,3.2);post(P(0,0),3.2)}
  else if(opt.grid&&sys){const st=steps3(sys,step);for(const[a,b]of[[0,1],[1,2],[2,0]])for(const[j,k]of[[a,b],[b,a]])for(let n=Math.ceil(rg[k][0]/st[k]-1e-9);n<=rg[k][1]/st[k]+1e-9;n++){const q=[...P.rest];q[k]=n*st[k];line(j,q,1.3)}
    for(let j=0;j<3;j++)line(j,P.rest,3.2)}
  else if(opt.grid){for(const[a,b]of[[0,1],[1,2],[2,0]])for(let n=-4*m;n<=4*m;n++){if(!n&&!P.rest.some(Boolean))continue;const s=n*step;for(const[j,k]of[[a,b],[b,a]])if(s>=rg[k][0]&&s<=rg[k][1]){const q=[...P.rest];q[k]=s;line(j,q,1.3)}}
    for(let j=0;j<3;j++)line(j,P.rest,3.2)}
  const see3=SEE3[opt.see];if(see3){al=.8;for(const f of[P,...P.twins||(P.other?[P.other]:[])])heatSheets(f,rg,L,surf,gridPaint(f,see3),P.rest);al=1}
  geo.solid={vert,tri};gl.bindVertexArray(null);gl.bindBuffer(gl.ARRAY_BUFFER,geo.s.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vert),gl.DYNAMIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,geo.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint32Array(tri),gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ARRAY_BUFFER,geo.l.b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(ln),gl.DYNAMIC_DRAW);geo.nl=ln.length/11}
const steps3=(sys,step)=>[0,1,2].map(j=>sys?.step?.[j]??((sys?.span?.[j]||[Infinity])[0]===-Math.PI?Math.PI/6:step)); // angles go in twelfths of a turn
function draw3(){
  if(!gl)initGL();if(!gl)return say('This browser has no WebGL 2, which the 3D view needs.');
  size(glc);const G=now(),P=place(G,A.env),view=views[3],L=view.w/3,step=nice(L/4.01),rg=ranges(G,L).map((r,j)=>{if(P.addr)return r;const k=Math.abs(G['xyz'[j]+'k']);return k&&2/k<=1.5*L?ranges(G,4*L)[j]:r}),key=JSON.stringify([G,shown().map(({r,o})=>[(o.parts||[]).map(p=>p.key),o.sets,o.at,r.keep,colour(r),r.al,r.dot,r.ls,r.lw,labelOf(r,''),r.lo,r.hi,r.lo2,r.hi2,r.width,r.label]),A.env,L,opt,css('--x')]);
  if(geo.key!==key){shape3(G,P,L,step,rg);geo.key=key}
  const{sin,cos}=Math,a=view.yaw,b=view.tip,V=[[cos(a),-sin(a),0],[sin(a)*sin(b),cos(a)*sin(b),cos(b)],[sin(a)*cos(b),cos(a)*cos(b),-sin(b)]],k=Math.min(W,H)/view.w*.92,s=[2*k/W,2*k/H];
  const px=p=>{if(Math.max(...p.slice(0,3).map(Math.abs))>1.5*L)return null;const v=V.map(r=>dot(r,p)),w=1+v[2]/(4*L);return[(v[0]*s[0]/w+1)*W/2,(1-v[1]*s[1]/w)*H/2]};
  gl.viewport(0,0,glc.width,glc.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.depthMask(true);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  const use=p=>{gl.useProgram(p);const u=n=>gl.getUniformLocation(p,n);gl.uniformMatrix3fv(u('V'),true,V.flat());gl.uniform2fv(u('s'),s);gl.uniform1f(u('L'),L);return u};
  let u=use(geo.sp);gl.uniform1f(u('high'),opt.high?1:0);gl.depthFunc(gl.LEQUAL);gl.bindVertexArray(geo.s.a);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,geo.i);for(const glassy of[false,true]){gl.depthMask(!glassy);for(const[from,n,col,al]of geo.runs)if(al<1===glassy){gl.uniform3fv(u('col'),col);gl.uniform1f(u('al'),al);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,from*4)}}gl.depthMask(true);
  u=use(geo.lp);gl.uniform2f(u('vp'),W,H);gl.bindVertexArray(geo.l.a);gl.uniform1f(u('al'),.95);gl.drawArrays(gl.TRIANGLES,0,geo.nl);
  gl.depthMask(false);gl.depthFunc(gl.GREATER);gl.uniform1f(u('al'),.22);gl.drawArrays(gl.TRIANGLES,0,geo.nl); // lines behind the surface show faintly
  gl.bindVertexArray(null);
  say(Math.abs(P.det)<.02?'Two axes line up, so this grid is squashed flat.':'');
  labels(P,px,steps3(P.system,step),rg.map(([a,b])=>[Math.max(a,-4*L),Math.min(b,4*L)]),['x','y','z'],geo.marks,[0,1,2].map(j=>/^0\.52/.test(steps3(P.system,step)[j])))}
function draw(){busy=0;if(!size(cv))return;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W+1,H+1);ctx.lineCap=ctx.lineJoin='round';$('tip').hidden=true;try{if(dim===3){clearTimeout(calm);dots=[];draw3()}else draw2();const v=views[2];for(const[i,s]of[['wa',-1],['wb',1]])if(document.activeElement!==$(i))$(i).value=+(v.x+s*W/Math.min(W,H)*v.w/2).toPrecision(6);for(const[i,s]of[['wc',-1],['wd',1]])if(document.activeElement!==$(i))$(i).value=+(v.y+s*H/Math.min(W,H)*v.w/2/v.k).toPrecision(6)}catch(e){say(e.message)}}
let slow=0;const later=()=>{if(busy)return;const go_=()=>{const t=performance.now();draw();slow=performance.now()-t;$('wait').hidden=true};busy=requestAnimationFrame(slow>250?()=>{$('wait').hidden=false;busy=requestAnimationFrame(()=>requestAnimationFrame(go_))}:go_)};let gridKey='';
function update(){for(const u of ui.values())u.why='';const k=JSON.stringify(now());if(k!==gridKey){gridKey=k;full=false;fast=true;extras()}sync();try{results()}catch{}later();remember()}
