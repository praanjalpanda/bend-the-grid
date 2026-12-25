// ---------- phones: one menu, a panel you can pull up and down, and room for the phone's own keyboard
const small_=matchMedia('(max-width:680px)');
for(const p of document.querySelectorAll('header [popover],#pieces,#picker')){const h=p.querySelector('h2');if(h)h.insertAdjacentHTML('afterend',`<button class="shut" popovertarget="${p.id}" popovertargetaction="hide" aria-label="Close"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>`)}
$('menu').addEventListener('click',e=>{if(e.target.closest('button'))$('menu').hidePopover()});
const panelLow=on=>{document.body.classList.toggle('low',on);$('ptabs').classList.toggle('low',on)};
{const bar=$('ptabs');let from=null;const tall=h=>{document.body.style.setProperty('--m',(h/innerHeight*100).toFixed(1)+'%');fast=true;later()};
  bar.addEventListener('pointerdown',e=>{from={y:e.clientY,h:document.querySelector('main').offsetHeight}});
  bar.addEventListener('pointermove',e=>{if(!from||!small_.matches)return;const d=e.clientY-from.y;if(!from.moved){if(Math.abs(d)<7)return;from.moved=true;bar.setPointerCapture(e.pointerId)} // not before it moves, or a plain tap never reaches the tab
    const h=from.h+d,left=innerHeight-h-bar.offsetHeight-48;panelLow(left<90);tall(left<90?Math.min(from.h,innerHeight*.6):Math.max(90,h))}); // pushed away, it keeps the height it had
  const end=()=>{if(from?.moved)local_.set(KEY+'-tall',parseFloat(document.body.style.getPropertyValue('--m')));from=null};bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end);
  for(const b of bar.children){const open=b.onclick;b.onclick=()=>{const same=b.getAttribute('aria-selected')==='true';open();panelLow(small_.matches&&same&&!document.body.classList.contains('low'))}}
  const was=local_.get(KEY+'-tall');if(was>10&&was<85)document.body.style.setProperty('--m',was+'%')}
{const v=window.visualViewport;let full=v?.height;const fit=()=>{if(!small_.matches||v.scale>1.05){document.body.classList.remove('kb');document.body.style.removeProperty('--vh');return}full=Math.max(full,v.height);document.body.style.setProperty('--vh',v.height+'px');const kb=v.height<full*.78&&typing();document.body.classList.toggle('kb',kb);if(kb){panelLow(false);scrollTo(0,0);document.activeElement.closest('li,.r,label')?.scrollIntoView({block:'nearest'})}};
  if(v){v.addEventListener('resize',fit);addEventListener('orientationchange',()=>{full=0})}}
