// Pictures. Opens the real page in a hidden Edge or Chrome, so they match the site, and asks it for a PNG, an SVG or an STL.
import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import{spawn}from'node:child_process';
const PAGE=new URL('../index.html',import.meta.url).href,wait=ms=>new Promise(r=>setTimeout(r,ms));
function findBrowser(){
  const own=process.env.BTG_BROWSER;if(own){if(fs.existsSync(own))return own;throw Error(`BTG_BROWSER points to ${own}, and there is nothing there.`)}
  const win=['ProgramFiles(x86)','ProgramFiles','LOCALAPPDATA'].map(k=>process.env[k]).filter(Boolean).flatMap(d=>['Microsoft/Edge/Application/msedge.exe','Google/Chrome/Application/chrome.exe','BraveSoftware/Brave-Browser/Application/brave.exe','Chromium/Application/chrome.exe'].map(f=>path.join(d,f)));
  const mac=['Google Chrome','Microsoft Edge','Chromium','Brave Browser'].map(n=>`/Applications/${n}.app/Contents/MacOS/${n}`),unix=(process.env.PATH||'').split(path.delimiter).flatMap(d=>['google-chrome','google-chrome-stable','chromium','chromium-browser','microsoft-edge','brave-browser'].map(f=>path.join(d,f)));
  const hit=({win32:win,darwin:[...mac,...unix]}[process.platform]||unix).find(f=>fs.existsSync(f));if(hit)return hit;throw Error('Pictures need Edge, Chrome, Chromium or Brave on this computer. If you have one in an unusual place, put its full path in BTG_BROWSER.')}
// what is fetched once and kept: the algebra library, and the font of the page
export const CACHE=path.join(process.env.XDG_CACHE_HOME||process.env.LOCALAPPDATA||path.join(os.homedir(),'.cache'),'bend-the-grid');
async function font(){ // the lettering of the page, as one piece of CSS. Without it the numbers use the computer's own font
  const file=path.join(CACHE,'font.css'),get=async u=>{const r=await fetch(u,{signal:AbortSignal.timeout(20000)});if(!r.ok)throw Error(r.status);return r};try{return fs.readFileSync(file,'utf8')}catch{}
  try{let css=await(await get('https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;600;700&display=swap')).text();const at=[...new Set(css.match(/https:[^)]+/g))],got=await Promise.all(at.map(async u=>Buffer.from(await(await get(u)).arrayBuffer()).toString('base64')));at.forEach((u,i)=>css=css.replaceAll(u,'data:;base64,'+got[i]));fs.mkdirSync(CACHE,{recursive:true});fs.writeFileSync(file,css);return css}catch{return''}}
export async function openBrowser(){
  const lettering=await font();
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'btg-')),exe=spawn(findBrowser(),['--headless=new','--remote-debugging-port=0',`--user-data-dir=${dir}`,'--no-first-run','--no-default-browser-check','--hide-scrollbars','--mute-audio',...process.getuid?.()===0?['--no-sandbox']:[],'about:blank'],{stdio:'ignore'});
  let gone='',ws;exe.on('error',e=>gone=e.message);exe.on('exit',()=>gone||='it closed by itself');
  const close=async()=>{const left=exe.exitCode===null&&!gone&&new Promise(r=>exe.once('exit',r));try{send('Browser.close').catch(()=>{})}catch{}if(left){const late=setTimeout(()=>exe.kill(),3000);await left;clearTimeout(late)}ws?.close();try{fs.rmSync(dir,{recursive:true,force:true,maxRetries:10,retryDelay:100})}catch{}};
  const waiting=new Map();let id=0,said=[];
  const send=(method,params={})=>new Promise((ok,no)=>{const n=++id;waiting.set(n,[ok,no]);ws.send(JSON.stringify({id:n,method,params}))});
  try{
    let port;for(let i=0;i<300&&!port;i++){if(gone)throw Error(`The hidden browser didn’t start: ${gone}.`);try{port=fs.readFileSync(path.join(dir,'DevToolsActivePort'),'utf8').split('\n')[0]}catch{}if(!port)await wait(50)}
    if(!port)throw Error('The hidden browser took too long to start.');
    let tab;for(let i=0;i<100&&!tab;i++){try{tab=(await(await fetch(`http://127.0.0.1:${port}/json`)).json()).find(t=>t.type==='page')}catch{}if(!tab)await wait(50)}
    if(!tab)throw Error('The hidden browser took too long to start.');
    ws=new WebSocket(tab.webSocketDebuggerUrl);await new Promise((ok,no)=>{ws.onopen=ok;ws.onerror=()=>no(Error('The hidden browser didn’t answer.'))});
    ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.method==='Runtime.exceptionThrown')said.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text);const w=waiting.get(d.id);if(!w)return;waiting.delete(d.id);d.error?w[1](Error(d.error.message)):w[0](d.result)};
    ws.onclose=()=>{for(const[,no]of waiting.values())no(Error('The hidden browser closed too early.'));waiting.clear()};
    await send('Page.enable');await send('Runtime.enable');await send('Network.enable');await send('Network.setBlockedURLs',{urls:['*://cdnjs.cloudflare.com/*','*://fonts.googleapis.com/*']}); // the library for typing maths, which a picture has no use for, and the font, which is already here
  }catch(e){await close();throw e}
  const run=async t=>{const r=await send('Runtime.evaluate',{expression:t,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw Error((r.exceptionDetails.exception?.description||r.exceptionDetails.text).split('\n')[0].replace(/^\w*Error: /,''));return r.result.value};
  // the same graph a shared link would open, on a page that is nothing but the picture
  const show=async(code,{size:[w,h],scale=1,dark})=>{said=[];await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:scale,mobile:false});await send('Emulation.setEmulatedMedia',{features:[{name:'prefers-color-scheme',value:dark?'dark':'light'},{name:'prefers-reduced-motion',value:'reduce'}]});
    await send('Page.navigate',{url:'about:blank'});await send('Page.navigate',{url:PAGE+'#'+code});
    for(let i=0;;i++){if(await run(`document.readyState==='complete'&&typeof paper==='function'&&typeof told==='function'&&/^(Opened|That)/.test($('told').textContent)`).catch(()=>false))break;if(i>600)throw Error(`The page took too long to open.${said[0]?' It said: '+said[0].split('\n')[0]:''}`);await wait(50)}
    if(await run(`$('told').textContent`)!=='Opened.')throw Error('The page didn’t accept this graph.');
    await run(`(async()=>{const s=document.createElement('style');s.textContent=${JSON.stringify(lettering)}+'main{position:fixed!important;inset:0!important;z-index:9999}';document.head.append(s);await Promise.all([400,600,700].map(w=>document.fonts.load(w+' 13px "Hanken Grotesk"').catch(()=>{})));opt.hand=false;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));later();await new Promise(r=>setTimeout(r,60))})()`)};
  const bytes=t=>Buffer.from(t.slice(t.indexOf(',')+1),'base64');
  const make={png:()=>run(`paper().then(c=>c.toDataURL('image/png'))`).then(bytes),svg:()=>run(`paper().then(()=>svgOf())`).then(t=>Buffer.from(t)),stl:async()=>{const t=await run(`paper().then(()=>{const b=stlOf();return b?new Promise(r=>{const f=new FileReader();f.onload=()=>r(f.result);f.readAsDataURL(new Blob([b]))}):''})`);if(!t)throw Error('There is no surface to print. Draw one in 3D, like z=x*y with --3d.');return bytes(t)}};
  return{show,make,said:()=>said,close}}
