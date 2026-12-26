// Runs the whole page without a browser: every script in index.html, with a stand-in for whatever it asks of the page. docs/make.mjs and the btg command both start here.
import fs from 'node:fs';
const root=new URL('../',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8').replace(/\r/g,'');
export const HOME='https://praanjalpanda.github.io/bend-the-grid/';
const blank=()=>new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':k===Symbol.iterator?function*(){}:k==='length'?0:k==='then'?undefined:k==='ready'?{then(){}}:k==='hot'||k==='claude'?undefined:blank(),set:()=>true,apply:()=>blank(),construct:()=>blank()}),none=()=>{},once=()=>0,watch=class{observe(){}unobserve(){}disconnect(){}};
export const page={document:blank(),window:blank(),navigator:blank(),localStorage:{getItem:()=>null,setItem:none},sessionStorage:blank(),location:{hash:'',search:'',href:HOME},history:blank(),matchMedia:()=>({matches:false,addEventListener:none}),addEventListener:none,removeEventListener:none,requestAnimationFrame:once,cancelAnimationFrame:none,setTimeout:once,clearTimeout:none,setInterval:once,getComputedStyle:blank,IntersectionObserver:watch,ResizeObserver:watch,MutationObserver:watch,Worker:class{postMessage(){}},devicePixelRatio:1,innerWidth:1200,innerHeight:800,fetch:()=>new Promise(none),alert:none,screen:blank(),visualViewport:null};
export function loadPage(last){ // last: code that runs after the page's own, where it can use all of its names. What it returns comes back
  const src=[...read('index.html').matchAll(/<script src="(js\/[^"]+)">/g)].map(m=>read(m[1])).join('\n').replace(/^const begin=.*$/m,'');
  return new Function(...Object.keys(page),`${src}\nreturn(()=>{${last}\n})()`)(...Object.values(page))}
