// ---------- named coordinate systems, both ways ----------
// to: where the address (x, y, z) goes. from: the address of the spot (x, y, z). Written the way the books write them, with one size picked so they fit the view.
// turn: how far each address goes before it repeats. also: other addresses of the same spot. twins: other spots with the same address (the mirror images).
// span: the addresses that cover everything once. rest: the lines that carry the numbers. step: how far apart the 3D lines are.
// Sources: Maple's coords page, Wolfram's CoordinateChartData, MathWorld, Wikipedia, and Moon and Spencer's Field Theory Handbook.
const PI2=2*Math.PI,WIDE=[-Infinity,Infinity],AWAY=[0,Infinity],FULLTURN=[-Math.PI,Math.PI],HALFTURN=[0,Math.PI];
const acosh_=(p,q)=>{const s=`((sqrt((${p}+1)^2+(${q})^2)+sqrt((${p}-1)^2+(${q})^2))/2)`;return[`acosh(${s})`,`(2step(${q})-1)*acos(${p}/${s})`]}; // the complex cosh, backwards
const cosh2=([x,y],n)=>n%2?[-x,-y+(n-1)*Math.PI]:[x,y+n*Math.PI],round_=([x,y],n)=>[x,y+n*PI2],turned=[[-1,-1]],R2='(x^2+y^2)',ANG='atan2(y,x)';
const oval=`(1+e^x cos(y))`,oval_=`(e^x sin(y))`,OV=`sqrt(${oval}^2+${oval_}^2)`,OA=`(atan2(${oval_},${oval})/2)`;
function maxwell(X,Y){ // z + 1 + e^z = w has no short way back, so it takes Newton steps from a good first guess
  const q=[X-1,Y];let[a,b]=Math.abs(Y)<=Math.PI&&q[0]<1?q:[Math.log(Math.hypot(...q)),Math.atan2(q[1],q[0])];
  for(let i=0;i<60;i++){const E=Math.exp(a),c=E*Math.cos(b),s=E*Math.sin(b),f=a+c-q[0],g=b+s-q[1],p=1+c,m=p*p+s*s;if(!(m>1e-24))break;const da=(f*p+g*s)/m,db=(g*p-f*s)/m,k=Math.min(1,1/Math.hypot(da,db));a-=k*da;b-=k*db;if(Math.hypot(da,db)<1e-14)break}return[a,b]}
const SYSTEMS={
  'Log x':{to:['3log(x)','y'],from:['10^(x/3)','y'],log:[true,false],span:[AWAY,WIDE],rest:[1,0,0]},
  'Log y':{to:['x','3log(y)'],from:['x','10^(y/3)'],log:[false,true],span:[WIDE,AWAY],rest:[0,1,0]},
  'Log both':{to:['3log(x)','3log(y)'],from:['10^(x/3)','10^(y/3)'],log:[true,true],span:[AWAY,AWAY],rest:[1,1,0]},
  'Smith chart':{to:['5(x^2+y^2-1)/((x+1)^2+y^2)','10y/((x+1)^2+y^2)'],from:['(25-x^2-y^2)/((5-x)^2+y^2)','10y/((5-x)^2+y^2)']},
  'Tangent circles':{to:[`4x/${R2}`,`4y/${R2}`],from:[`4x/${R2}`,`4y/${R2}`],rest:[1,1,0]},
  'Two distances':{to:['(x^2-y^2)/8','sqrt(x^2-((x^2-y^2)/8+2)^2)'],from:['sqrt((x+2)^2+y^2)','sqrt((x-2)^2+y^2)'],twins:[[1,-1]],span:[AWAY,AWAY],rest:[4,4,0],focus:[[-2,0,0],[2,0,0]]},
  'Two angles':{to:['4cos(x)sin(y)/sin(x+y)-2','4sin(x)sin(y)/sin(x+y)'],from:['atan2(y,x+2)','atan2(y,2-x)'],span:[FULLTURN,FULLTURN],turns:true,rest:[Math.PI/3,Math.PI/3,0],focus:[[-2,0,0],[2,0,0]]},
  Hyperbolic:{part:true,to:['y e^x','y e^(-x)'],from:['ln(x/y)/2','sign(x)sqrt(x y)'],rest:[0,1,0]},
  Hyperbolas:{to:[`sqrt(2sqrt${R2})cos(${ANG}/2)`,`sqrt(2sqrt${R2})sin(${ANG}/2)`],from:['(x^2-y^2)/2','x y'],twins:turned},
  'Cassini ovals':{to:[`2sqrt(${OV})cos${OA}`,`2sqrt(${OV})sin${OA}`],from:['ln((x^2/4-y^2/4-1)^2+(x y/2)^2)/2','atan2(x y/2,x^2/4-y^2/4-1)'],turn:[0,PI2],also:round_,twins:turned,span:[WIDE,FULLTURN],focus:[[-2,0,0],[2,0,0]]},
  'Inverse Cassini':{to:[`3cos${OA}/sqrt(${OV})`,`3sin${OA}/sqrt(${OV})`],from:[`ln((9(x^2-y^2)/${R2}^2-1)^2+(18x y/${R2}^2)^2)/2`,`atan2(18x y/${R2}^2,9(x^2-y^2)/${R2}^2-1)`],turn:[0,PI2],also:round_,twins:turned,span:[WIDE,FULLTURN]},
  'Inverse elliptic':{to:['3cosh(x)cos(y)/(cosh(x)^2-sin(y)^2)','3sinh(x)sin(y)/(cosh(x)^2-sin(y)^2)'],from:acosh_(`(3x/${R2})`,`(3y/${R2})`),turn:[0,PI2],also:cosh2,span:[AWAY,FULLTURN],rest:[1,0,0]},
  Cardioid:{to:[`4(x^2-y^2)/${R2}^2`,`8x y/${R2}^2`],from:[`2cos(${ANG}/2)/sqrt(sqrt${R2})`,`2sin(${ANG}/2)/sqrt(sqrt${R2})`],also:([x,y],n)=>n===1?[-x,-y]:null,span:[AWAY,WIDE],rest:[1,1,0]},
  Rose:{to:[`3cos(${ANG}/2)/sqrt(sqrt${R2})`,`3sin(${ANG}/2)/sqrt(sqrt${R2})`],from:[`9(x^2-y^2)/${R2}^2`,`18x y/${R2}^2`],twins:turned,rest:[1,1,0]},
  Rindler:{part:true,to:['x cosh(y)','x sinh(y)'],from:['sign(x)sqrt(x^2-y^2)','ln((x+y)/(x-y))/2'],rest:[1,0,0]},
  Logarithmic:{to:[`ln${R2}`,`2${ANG}`],from:['e^(x/2)cos(y/2)','e^(x/2)sin(y/2)'],rest:[1,1,0]},
  'Ln tan':{to:['ln((cosh(2y)-cos(2x))/(cosh(2y)+cos(2x)))','2atan2(sinh(2y),sin(2x))'],from:['atan2(2e^(x/2)cos(y/2),1-e^x)/2','ln((e^x+2e^(x/2)sin(y/2)+1)/(e^x-2e^(x/2)sin(y/2)+1))/4'],turn:[Math.PI,0],also:([x,y],n)=>[x+n*Math.PI,y],span:[[-Math.PI/2,Math.PI/2],WIDE],rest:[Math.PI/4,.5,0]},
  'Ln cosh':{to:['ln(cosh(x)^2-sin(y)^2)','2atan2(sinh(x)sin(y),cosh(x)cos(y))'],from:acosh_('(e^(x/2)cos(y/2))','(e^(x/2)sin(y/2))'),turn:[0,PI2],also:cosh2,span:[AWAY,FULLTURN],rest:[1,0,0]},
  Maxwell:{to:['x+1+e^x cos(y)','y+e^x sin(y)'],at:maxwell,span:[WIDE,FULLTURN]}};
// maps of the Earth: x is longitude and y is latitude, in degrees. edge: how far past the edge of the map a line may be drawn
const LON='(x pi/180)',LAT='(y pi/180)',DEGS='*180/pi',GLOBE=[[-180,180],[-90,90]],EARTH={span:GLOBE,every:[30,30],map:true,edge:.001},EDGED={...EARTH,edge:4},AWAY_='sqrt(x^2+y^2)',onPole=(r,lat,more={})=>({to:[`${r} sin${LON}`,`-${r} cos${LON}`],from:[`atan2(x,-y)${DEGS}`,`(${lat})${DEGS}`],rest:[0,30,0],...EARTH,...more});
const coneOf=(n,r,r0,lat)=>{const q=`sqrt(x^2+(${r0}-y)^2)`;return{to:[`${r}sin(${n}${LON})`,`${r0}-${r}cos(${n}${LON})`],from:[`atan2(x,${r0}-y)/${n}${DEGS}`,`(${lat(q)})${DEGS}`],...EDGED}},CONE=(()=>{const{sin,cos,tan,log,PI}=Math,a=PI/6,b=PI/3,t=v=>tan(PI/4+v/2),n=log(cos(a)/cos(b))/log(t(b)/t(a)),F=3*cos(a)*t(a)**n/n,m=(sin(a)+sin(b))/2,C=cos(a)**2+2*m*sin(a),k=(cos(a)-cos(b))/(b-a),G=cos(a)/k+a,w=v=>v.toFixed(12);return{conformal:coneOf(w(n),`(${w(F)}/tan(pi/4+${LAT}/2)^${w(n)})`,w(F/t(PI/4)**n),q=>`2atan((${w(F)}/${q})^(1/${w(n)}))-pi/2`),albers:coneOf(w(m),`(3sqrt(${w(C)}-${w(2*m)}sin${LAT})/${w(m)})`,w(3*Math.sqrt(C-2*m*sin(PI/4))/m),q=>`asin((${w(C)}-(${q}*${w(m)}/3)^2)/${w(2*m)})`),even:coneOf(w(k),`(3(${w(G)}-${LAT}))`,w(3*(G-PI/4)),q=>`${w(G)}-${q}/3`)}})();
Object.assign(SYSTEMS,{
  Equirectangular:{to:[`2${LON}`,`2${LAT}`],from:[`x/2${DEGS}`,`y/2${DEGS}`],...EARTH},Mercator:{to:[`2${LON}`,`2ln(tan(pi/4+${LAT}/2))`],from:[`x/2${DEGS}`,`(2atan(e^(y/2))-pi/2)${DEGS}`],...EARTH},
  'Transverse Mercator':{to:[`ln((1+cos${LAT}sin${LON})/(1-cos${LAT}sin${LON}))`,`2atan2(sin${LAT},cos${LAT}cos${LON})`],from:[`atan2(sinh(x/2),cos(y/2))${DEGS}`,`asin(sin(y/2)/cosh(x/2))${DEGS}`],...EARTH},Miller:{to:[`2${LON}`,`2.5ln(tan(pi/4+0.4${LAT}))`],from:[`x/2${DEGS}`,`(2.5atan(e^(y/2.5))-0.625pi)${DEGS}`],...EARTH},
  'Equal-area cylinder':{to:[`2${LON}`,`2sin${LAT}`],from:[`x/2${DEGS}`,`asin(y/2)${DEGS}`],...EARTH},'Gall–Peters':{to:[`sqrt(2)${LON}`,`2sqrt(2)sin${LAT}`],from:[`x/sqrt(2)${DEGS}`,`asin(y/sqrt(8))${DEGS}`],...EARTH},'Gall stereographic':{to:[`sqrt(2)${LON}`,`(2+sqrt(2))tan(${LAT}/2)`],from:[`x/sqrt(2)${DEGS}`,`2atan(y/(2+sqrt(2)))${DEGS}`],...EARTH},'Central cylinder':{to:[`2${LON}`,`2tan${LAT}`],from:[`x/2${DEGS}`,`atan(y/2)${DEGS}`],...EARTH},
  Sinusoidal:{to:[`2${LON}cos${LAT}`,`2${LAT}`],from:[`x/(2cos(y/2))${DEGS}`,`y/2${DEGS}`],...EDGED},Mollweide:{to:[`4sqrt(2)/pi${LON}cos(mollweide${LAT})`,`2sqrt(2)sin(mollweide${LAT})`],from:[`pi x/(4sqrt(2)cos(asin(y/sqrt(8))))${DEGS}`,`asin((2asin(y/sqrt(8))+sin(2asin(y/sqrt(8))))/pi)${DEGS}`],...EDGED},
  Hammer:{to:[`4sqrt(2)cos${LAT}sin(${LON}/2)/sqrt(1+cos${LAT}cos(${LON}/2))`,`2sqrt(2)sin${LAT}/sqrt(1+cos${LAT}cos(${LON}/2))`],from:[`2atan2(sqrt(1-(x/8)^2-(y/4)^2)x/2,2(2(1-(x/8)^2-(y/4)^2)-1))${DEGS}`,`asin(sqrt(1-(x/8)^2-(y/4)^2)y/2)${DEGS}`],...EDGED},'Kavrayskiy VII':{to:[`3${LON}sqrt(1/3-(${LAT}/pi)^2)`,`2${LAT}`],from:[`x/(3sqrt(1/3-(y/2/pi)^2))${DEGS}`,`y/2${DEGS}`],...EDGED},
  Globe:{to:[`5cos${LAT}sin${LON}`,`5sin${LAT}`],from:[`asin(x/(5cos(asin(y/5))))${DEGS}`,`asin(y/5)${DEGS}`],...EDGED,span:[[-90,90],[-90,90]]},Stereographic:onPole(`(3tan(pi/4-${LAT}/2))`,`pi/2-2atan(${AWAY_}/3)`),'Equal-area azimuthal':onPole(`(5sin(pi/4-${LAT}/2))`,`pi/2-2asin(${AWAY_}/5)`,{edge:4}),'Equidistant azimuthal':onPole(`(1.8(pi/2-${LAT}))`,`pi/2-${AWAY_}/1.8`,{edge:4}),'Orthographic, from above':onPole(`(5cos${LAT})`,`acos(${AWAY_}/5)`,{span:[[-180,180],[0,90]],edge:4}),Gnomonic:onPole(`(2/tan${LAT})`,`atan2(2,${AWAY_})`,{span:[[-180,180],[0,90]],rest:[0,45,0]}),
  'Conformal cone':CONE.conformal,'Equal-area cone':CONE.albers,'Equidistant cone':CONE.even,'Werner heart':{to:[`(2(pi/2-${LAT}))sin(${LON}cos${LAT}/(pi/2-${LAT}))`,`-(2(pi/2-${LAT}))cos(${LON}cos${LAT}/(pi/2-${LAT}))`],from:[`atan2(x,-y)(${AWAY_}/2)/sin(${AWAY_}/2)${DEGS}`,`(pi/2-${AWAY_}/2)${DEGS}`],...EDGED,rest:[0,0,0]},
  // the hyperbolic plane, drawn flat
  'Poincaré disc':{disc:5,to:['5tanh(x/2)cos(y)','5tanh(x/2)sin(y)'],from:[`2atanh(${AWAY_}/5)`,'atan2(y,x)'],turn:[0,PI2],also:round_,span:[AWAY,FULLTURN],rest:[1,0,0]},'Klein disc':{disc:5,to:['5tanh(x)cos(y)','5tanh(x)sin(y)'],from:[`atanh(${AWAY_}/5)`,'atan2(y,x)'],turn:[0,PI2],also:round_,span:[AWAY,FULLTURN],rest:[1,0,0]},
  'Hyperbolic axes':{disc:5,to:['5sinh(x)cosh(y)/(1+cosh(x)cosh(y))','5sinh(y)/(1+cosh(x)cosh(y))'],from:['atanh(10x/(25+x^2+y^2))','asinh(10y/sqrt(25-x^2-y^2)^2)']},'Half-plane':{to:['x','e^y'],from:['x','ln(y)']},
  Stretched:{to:['x','y/5'],from:['x','5y']}});
const ROUND='sqrt(x^2+y^2)',about=(p,q)=>[`${p}cos(z)`,`${p}sin(z)`,q],STEP3=[.5,Math.PI/6,Math.PI/6],four=[[1,-1,1],[1,1,-1],[1,-1,-1]],flip3=`(${ROUND}^2+z^2)`; // a flat system spun round the z-axis
const long_=(r,h)=>[...acosh_(h,r),ANG],wide__=(r,h)=>{const s=`((sqrt((${r}+1)^2+(${h})^2)+sqrt((${r}-1)^2+(${h})^2))/2)`;return[`acosh(${s})`,`atan2(${r}/${s},${h}/sqrt(${s}^2-1))`,ANG]};
const SYSTEMS3={
  'Prolate spheroidal':{to:about('2sinh(x)sin(y)','2cosh(x)cos(y)'),from:long_(`(${ROUND}/2)`,'(z/2)'),span:[AWAY,HALFTURN,FULLTURN],rest:[1,Math.PI/3,0],step:STEP3},
  'Oblate spheroidal':{to:about('2cosh(x)sin(y)','2sinh(x)cos(y)'),from:wide__(`(${ROUND}/2)`,'(z/2)'),span:[AWAY,HALFTURN,FULLTURN],rest:[1,Math.PI/3,0],step:STEP3},
  'Parabolic, spun':{to:about('x y','(x^2-y^2)/2'),from:[`sqrt(sqrt${flip3}+z)`,`sqrt(sqrt${flip3}-z)`,ANG],span:[AWAY,AWAY,FULLTURN],rest:[1.5,1.5,0],step:[.5,.5,Math.PI/6]},
  Bispherical:{to:about('2sin(x)/(cosh(y)-cos(x))','2sinh(y)/(cosh(y)-cos(x))'),from:[`atan2(4${ROUND},${flip3}-4)`,`ln((${ROUND}^2+(z+2)^2)/(${ROUND}^2+(z-2)^2))/2`,ANG],span:[HALFTURN,WIDE,FULLTURN],rest:[Math.PI/2,1,0],step:[Math.PI/6,.5,Math.PI/6]},
  Toroidal:{to:about('2sinh(y)/(cosh(y)-cos(x))','2sin(x)/(cosh(y)-cos(x))'),from:[`atan2(4z,${flip3}-4)`,`ln(((${ROUND}+2)^2+z^2)/((${ROUND}-2)^2+z^2))/2`,ANG],span:[FULLTURN,AWAY,FULLTURN],rest:[Math.PI/2,1,0],step:[Math.PI/6,.5,Math.PI/6]},
  'Tangent spheres':{to:about(`4x/${R2}`,`4y/${R2}`),from:[`4${ROUND}/${flip3}`,`4z/${flip3}`,ANG],span:[AWAY,WIDE,FULLTURN],rest:[1,1,0],step:[.5,.5,Math.PI/6]},
  Cardioidal:{to:about(`8x y/${R2}^2`,`4(x^2-y^2)/${R2}^2`),from:[`2cos(atan2(${ROUND},z)/2)/sqrt(sqrt${flip3})`,`2sin(atan2(${ROUND},z)/2)/sqrt(sqrt${flip3})`,ANG],span:[AWAY,AWAY,FULLTURN],rest:[1,1,0],step:[.5,.5,Math.PI/6]},
  'Inverse prolate':{to:about('3sinh(x)sin(y)/(cosh(x)^2-sin(y)^2)','3cosh(x)cos(y)/(cosh(x)^2-sin(y)^2)'),from:long_(`(3${ROUND}/${flip3})`,`(3z/${flip3})`),span:[AWAY,HALFTURN,FULLTURN],rest:[.5,Math.PI/3,0],step:STEP3},
  'Inverse oblate':{to:about('3cosh(x)sin(y)/(cosh(x)^2-cos(y)^2)','3sinh(x)cos(y)/(cosh(x)^2-cos(y)^2)'),from:wide__(`(3${ROUND}/${flip3})`,`(3z/${flip3})`),span:[AWAY,HALFTURN,FULLTURN],rest:[.5,Math.PI/3,0],step:STEP3},
  Ellipsoidal:{to:['x y z/2','sqrt((x^2-1)(y^2-1)(1-z^2)/3)','sqrt((x^2-4)(4-y^2)(4-z^2)/3)/2'],span:[[2,Infinity],[1,2],[-1,1]],twins:four,rest:[2.5,1.5,.5],step:[.5,.25,.25]},
  'Confocal paraboloidal':{to:['2sqrt((x-1)(1-y)(1-z))','2sqrt(-x y z)','x+y+z-1'],span:[[1,Infinity],[-Infinity,0],[0,1]],twins:[[-1,1,1],[1,-1,1],[-1,-1,1]],rest:[2,-1,.5],step:[.5,.5,.25]},
  Conical:{to:['x y z/2','x sqrt((y^2-1)(1-z^2)/3)','x sqrt((4-y^2)(4-z^2)/3)/2'],span:[AWAY,[1,2],[-1,1]],twins:four,rest:[3,1.5,.5],step:[1,.25,.25]},
  '6-sphere':{to:['x','y','z'].map(v=>`6${v}/(x^2+y^2+z^2)`),from:['x','y','z'].map(v=>`6${v}/(x^2+y^2+z^2)`),rest:[1,1,1]}};
const typed=own=>own.map((t,i)=>toText(t||'').replace(/[\s*]/g,'')||'xyz'[i]).join(';'),systemOf=new Map(),readySystems=()=>{ // made on first use, once everything it needs has loaded
  for(const l of[SYSTEMS,SYSTEMS3])for(const[name,s]of Object.entries(l)){s.name=name;s.own=[0,1,2].map(i=>toTex(s.to[i]||''));s.flat=l===SYSTEMS;s.twins??=[];systemOf.set(typed(s.own),s)}};
function named(g){if(!g.own||/^w=/.test(g.own[0]))return null;if(!systemOf.size)readySystems();return systemOf.get(typed(g.own))||null} // a rule typed the same way counts too
const wayFrom=s=>s.way??=s.at?(...p)=>[...s.at(p[0],p[1]),p[2]??0]:s.from?(f=>(x,y,z=0)=>f.map(k=>k(x,y,z)))([0,1,2].map(i=>comp(ast(s.from[i]||'xyz'[i])))):null; // spot -> address, or null where it has to be searched for
