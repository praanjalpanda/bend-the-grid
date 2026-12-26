#!/usr/bin/env node
// Bend the grid on the command line. Answers come straight from the page's own files (page.mjs, inside.js). Pictures come from the real page in a hidden browser (browser.mjs).
import fs from 'node:fs';import path from 'node:path';import vm from 'node:vm';import crypto from 'node:crypto';import readline from 'node:readline';
import{loadPage}from'./page.mjs';import{openBrowser,CACHE}from'./browser.mjs';

const HELP=`Bend the grid, on the command line.

  btg "int(x^2, x, 0, 3)"                  an answer
  btg "a=3" "a^2+1"                        several lines, which can use each other
  btg "x^2+y^2=4" --grid Polar --keep shape    the same shape, written for another grid
  btg ask "roots of x^2-4"                 plain words
  btg draw "y=sin(x)" --grid Polar         a picture: graph.png
  btg draw "z=x*y" --3d -o saddle.stl      a file for a 3D printer
  btg link "y=x^2" --grid Polar            a link that opens it on the website
  btg open <file, link or code>            reads a graph, and draws it if you add -o
  btg run list.txt                         one line at a time from a file, or - for typed input
  btg list commands|grids|tools|examples|settings|options [word]
  btg help <command or tool>               what goes in each box
  btg                                      type line after line

What to work with
  --set a=2            the value of a letter
  --3d                 work in 3D
  --deg                angles in degrees
  --example NAME       start from an example
  --grid NAME          a ready-made grid
  --bend xk=1          one grid setting, or your own rule: --bend "X=x+y/2"
  --point 2,0,0.5      a special point of the grid: its place, then its index
  --tool NAME          a tool, then its boxes: --tool flow --box vx=-y --box vy=x
  --box preset=NAME    a ready-made filling for that tool
  --opt name=value     anything under Show, Meaning or Colour, like --opt see=size
  --keep equation|shape    what stays the same when the grid bends

Answers
  --json               as data, for other programs
  --steps              with the steps
  --facts              what is true of each graph, like its roots and peaks

Pictures
  -o FILE              ends in .png, .svg, .stl or .json (the graph itself)
  --size 1200x800      --scale 2 (sharper)      --dark
  --x -5,5  --y -3,3   the part to show
  --turn 30,20         the side to look from in 3D: round, then up, in degrees

A line that starts with a minus sign is fine: btg "-x^2+4=0".
`;
const FLAGS={json:0,steps:0,facts:0,'3d':0,deg:0,dark:0,help:0,version:0,set:2,bend:2,point:2,opt:2,tool:1,box:1,example:1,grid:1,keep:1,size:1,scale:1,x:1,y:1,turn:1,out:1},VERBS=['ask','draw','link','open','run','list','help'];
function options(args){ // --name value, or --name=value. A tool's boxes belong to the tool before them
  const o={},words=[];for(let i=0;i<args.length;i++){const a=args[i];if(a==='--'){words.push(...args.slice(i+1));break}const m=/^--([a-z0-9]+)(?:=(.*))?$/s.exec(a==='-o'?'--out':a==='-h'?'--help':a);if(!m){if(/^--[a-z]/.test(a))throw Error(`There is no option ${a}. See btg help.`);words.push(a);continue}
    const[,k,given]=m;if(!Object.hasOwn(FLAGS,k))throw Error(`There is no option --${k}. See btg help.`);if(!FLAGS[k]){o[k==='3d'?'d3':k]=true;continue}
    const v=given??args[++i];if(v===undefined)throw Error(`${a} needs something after it. See btg help.`);
    if(k==='tool')(o.tool??=[]).push({name:v,box:[]});else if(k==='box'){const t=o.tool?.at(-1),j=v.indexOf('=');if(!t)throw Error('--box comes after the --tool it belongs to.');if(j<1)throw Error(`--box is written like name=value, not “${v}”.`);t.box.push([v.slice(0,j),v.slice(j+1)])}else if(FLAGS[k]===2)(o[k]??=[]).push(v);else o[k]=v}
  if(o.size!==undefined){const m=/^(\d+)[x×,](\d+)$/i.exec(o.size);if(!m||m.slice(1).some(v=>v<50||v>8000))throw Error('--size is written like 1200x800, with sides from 50 to 8000.');o.size=[+m[1],+m[2]]}
  if(o.scale!==undefined&&!((o.scale=+o.scale)>=.5&&o.scale<=4))throw Error('--scale takes a number from 0.5 to 4.');return{o,words}}
const lines=l=>l.flatMap(t=>{let n=0,c='';const out=[];for(const k of t){if('([{'.includes(k))n++;if(')]}'.includes(k))n--;if(k===';'&&n<=0){out.push(c);c=''}else c+=k}return[...out,c]}).map(t=>t.trim()).filter(Boolean); // "a=3; a^2" is two lines, as in Help
const split=t=>(t.match(/"[^"]*"|'[^']*'|[^\s"']+=(?:"[^"]*"|'[^']*')|[^\s]+/g)||[]).map(s=>s.replace(/^(["'])(.*)\1$/s,'$2').replace(/^([^"'=]+=)(["'])(.*)\2$/s,'$1$3'));

let X;const page=()=>X??=loadPage(fs.readFileSync(new URL('inside.js',import.meta.url),'utf8'));
// The algebra library is the one the website loads. It is fetched once, checked against this fingerprint, and kept.
const CAS_SUM='ba3b3a42762018b727f59c0c919517802fc0284839cc35ec5d6ef79848d68091';let algebra;
async function readyAlgebra(){if(algebra)return algebra;const url=page().CASLIB,file=path.join(CACHE,'algebra.js'),good=t=>crypto.createHash('sha256').update(t).digest('hex')===CAS_SUM;let t;
  try{t=fs.readFileSync(file);if(!good(t))t=null}catch{}
  if(!t){try{const r=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!r.ok)throw 0;t=Buffer.from(await r.arrayBuffer())}catch{throw Error('The algebra part didn’t load. It is fetched once, so check your connection and try again.')}if(!good(t))throw Error('The algebra part arrived changed or damaged, so I didn’t use it.');try{fs.mkdirSync(CACHE,{recursive:true});fs.writeFileSync(file,t)}catch{}}
  const box={};box.window=box.self=box;vm.createContext(box);vm.runInContext(t.toString(),box);globalThis.nerdamer=box.nerdamer;
  return algebra=job=>{box.job=()=>page().algebra(job);try{return vm.runInContext('job()',box,{timeout:12000})}catch(e){if(e.code==='ERR_SCRIPT_EXECUTION_TIMEOUT')return{error:'That took too long, so I stopped.'};throw e}}}
async function answers(o){const l=page().answer(o.facts);for(const r of l)if(r.cas){const job=r.cas;delete r.cas;let a;try{a=(await readyAlgebra())(job)}catch(e){a={error:e.message}}if(a.error){r.error=a.error;continue}r.text=a.lines||(a.text?[a.text]:[]);if(a.note)r.note=a.note;if(a.graph)r.graph=a.graph;if(a.steps)r.steps=a.steps.map(([w,t])=>t?`${w}: ${t}`:w)}return l.filter(r=>r.kind!=='empty')}

const out=t=>process.stdout.write(t+'\n'),wide=s=>[...s].length;
const columns=(rows,gap='  ')=>{const n=Math.max(...rows.map(r=>r.length)),w=Array.from({length:n-1},(_,j)=>Math.min(48,Math.max(...rows.map(r=>wide(String(r[j]??''))))));return rows.map(r=>r.map((c,j)=>j<n-1?String(c??'')+' '.repeat(Math.max(0,w[j]-wide(String(c??'')))):String(c??'')).join(gap).trimEnd()).join('\n')};
function say(l,o){ // answers as text. With one question there is no need to repeat it
  const asked=l.filter(r=>!(r.kind==='const'&&!r.text?.length)&&!(r.kind==='fn'||r.kind==='func'||r.kind==='def'));for(const r of asked.length?asked:l){
    const p=[...r.text||[]],bad=r.error||r.needs&&`This needs a value for ${r.needs.join(', ')}. Add ${r.needs.map(k=>`--set ${k}=1`).join(' ')}`;if(r.note)p.push(r.note);if(r.table)p.push(columns(r.table));if(o.steps&&r.steps)p.push('Steps:',...r.steps.map((t,i)=>`${i+1}. ${t}`));if(r.facts)p.push(...r.facts);
    if(bad){process.stderr.write((asked.length>1?r.input+'\n  ':'')+bad+'\n');continue}if(!p.length)p.push(r.kind==='const'?`${r.name} = ${r.value}`:r.drawn?`This is a graph. To see it: btg draw "${r.input}"`:'Read.');
    out(asked.length>1?r.input+'\n'+p.join('\n').replace(/^/gm,'  '):p.join('\n'))}}

let browser;const kinds=['png','svg','stl','json'];
async function draw(state,l,o){
  const file=o.out||(()=>{for(let i=1;;i++){const n=`graph${i>1?'-'+i:''}.png`;if(!fs.existsSync(n))return n}})(),kind=path.extname(file).slice(1).toLowerCase();if(!kinds.includes(kind))throw Error(`-o takes a file that ends in ${kinds.map(k=>'.'+k).join(', ')}.`);
  if(!fs.existsSync(path.dirname(path.resolve(file))))throw Error(`There is no folder ${path.dirname(path.resolve(file))}.`);
  const bad=l.find(r=>r.error||r.needs);if(bad)throw Error(bad.error||`${bad.input} needs a value for ${bad.needs.join(', ')}. Add ${bad.needs.map(k=>`--set ${k}=1`).join(' ')}`);
  if(kind==='svg'&&state.dim===3)throw Error('SVG is for flat graphs. In 3D use .png or .stl.');if(kind==='stl'&&state.dim===2)throw Error('STL is for 3D graphs. Add --3d.');
  let data;if(kind==='json')data=JSON.stringify(state,null,1);else{const code=await page().code();browser??=await openBrowser();await browser.show(code,{size:[1200,800],...o});data=await browser.make[kind]()}
  fs.writeFileSync(file,data);return file}

const kept=new Map(); // letters and functions from earlier lines, for run and for typing
async function once(args,live){ // does one command. true when everything worked
  let[verb,...rest]=args;if(!VERBS.includes(verb)){verb='';rest=args}const{o,words}=options(rest);
  if(o.version){out(JSON.parse(fs.readFileSync(new URL('../package.json',import.meta.url),'utf8')).version);return true}
  if(o.help||verb==='help'&&!words.length){out(HELP.trimEnd());return true}
  if(verb==='help'||verb==='list'){if(verb==='list'&&!words.length)throw Error('Say what to list: commands, grids, tools, examples, settings or options.');const l=verb==='help'?page().help(words[0]):page().list(words[0],words.slice(1).join(' '));if(!l.length)throw Error('Nothing fits that word.');out(o.json?JSON.stringify(l.map(([name,about])=>({name:name.trim(),about}))):columns(l));return true}
  if(verb==='run')return runList(words,o);
  let typed=verb==='ask'?page().words(words.join(' ')):verb==='open'?[]:lines(words);
  if(verb==='open'){if(words.length!==1)throw Error('Say which file, link or code to open.');o.file=await opened(words[0])}
  else if(!typed.length&&!o.example&&!o.grid&&!o.bend&&!o.point&&!o.tool)throw Error('Say what to work out or draw. See btg help.');
  if(live&&!o.file&&!o.example){const mine=new Set(typed.map(t=>/^\s*([a-zA-Z]\w*)\s*(\([^=]*\))?\s*=/.exec(t)?.[1])),before=[...kept].filter(([k])=>!mine.has(k)).map(([,t])=>t);o.before=before.length;typed=[...before,...typed]} // earlier letters and functions still count, without being drawn again
  const state=page().build(typed,o);
  if(live)for(const[k,t]of page().names())kept.set(k,t);
  if(verb==='link'){const code=await page().code();if(code.length>8000)throw Error('This graph is too big for a link. Save it to a file instead, with btg draw … -o graph.json.');out(o.json?JSON.stringify({link:page().HOME+'#'+code}):page().HOME+'#'+code);return true}
  const l=(await answers(o)).slice(o.before||0);
  if(verb==='draw'||verb==='open'&&o.out){const file=await draw(state,l,o);out(o.json?JSON.stringify({file:path.resolve(file)}):`Saved ${file}`);return true}
  const grid=o.keep||o.grid||o.bend||o.point||o.tool||verb==='open'?page().grid():[];
  if(o.json)out(JSON.stringify(live&&l.length===1?l[0]:grid.length?{lines:l,grid}:l));else{say(l,o);if(grid.length)out(grid.join('\n'))}
  return!l.some(r=>r.error||r.needs)}
async function opened(t){let s=t;if(fs.existsSync(t)){if(fs.statSync(t).size>2e7)throw Error('That file is too big to be a graph.');s=fs.readFileSync(t,'utf8').trim()}try{const d=s[0]==='{'?JSON.parse(s):await page().open(s);if(!Array.isArray(d?.rows?.[2])&&!Array.isArray(d?.rows?.[3]))throw 0;return d}catch{throw Error(s===t&&!/[gsd]-/.test(t)?`There is no file ${t}.`:'That file, link or code could not be read.')}}
const command=(t,o)=>{const l=split(t),v=VERBS.includes(l[0])&&l.length>1;return[...v?l:[...lines([t])],...o.json&&!l.includes('--json')?['--json']:[],...o.deg?['--deg']:[],...o.d3?['--3d']:[],...!v&&o.steps?['--steps']:[]]};
async function runList(words,o){if(words.length!==1)throw Error('Say which file to run, or - for typed input.');if(words[0]!=='-'&&!fs.existsSync(words[0]))throw Error(`There is no file ${words[0]}.`);let fine=true,n=0;
  for await(const t of readline.createInterface({input:words[0]==='-'?process.stdin:fs.createReadStream(words[0])})){n++;if(!t.trim()||t.trim()[0]==='#')continue;if(/^run\s/.test(t.trim())){process.stderr.write(`Line ${n}: a list can’t start another list, so I skipped it.\n`);fine=false;continue}
    try{fine=await once(command(t.trim(),o),true)&&fine}catch(e){fine=false;o.json?out(JSON.stringify({input:t.trim(),error:e.message})):process.stderr.write(`Line ${n}: ${e.message}\n`)}}return fine}
async function talk(){out('Bend the grid. Type a line and press Enter. help shows what else there is, and exit leaves.');const r=readline.createInterface({input:process.stdin,output:process.stdout,prompt:'> '});r.prompt();
  for await(const t of r){const s=t.trim();if(/^(exit|quit)$/i.test(s))break;if(s)try{await once(s==='help'?['help']:command(s,{}),true)}catch(e){out(e.message)}r.prompt()}r.close()}

const args=process.argv.slice(2);let fine=true;process.stdout.on('error',e=>{if(e.code==='EPIPE')process.exit(0);throw e});
for(const s of['SIGINT','SIGTERM'])process.on(s,async()=>{await browser?.close();process.exit(130)});
try{if(args.length)fine=await once(args);else if(process.stdin.isTTY)await talk();else fine=await runList(['-'],{})}catch(e){process.stderr.write(e.message+'\n');fine=false}finally{await browser?.close()}
process.exitCode=fine?0:1;
