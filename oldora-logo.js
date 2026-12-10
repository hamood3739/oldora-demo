/* Approved bilingual OLDERA logo artwork; original files remain unchanged. */
(()=>{'use strict';
const files={en:'assets/IMG_1991.png',ar:'assets/819971CF-FDB0-4A94-86FA-7DC50DC8A9CD.png'};
function init(){
 const style=document.createElement('style');
 style.textContent='.oldora-official-logo{display:block;width:clamp(72px,17vw,130px);height:auto;aspect-ratio:1/1;object-fit:cover;object-position:center center;border-radius:50%;clip-path:circle(47% at 50% 50%);background:transparent}.oldora-official-logo.large{width:clamp(130px,35vw,210px);height:clamp(130px,35vw,210px);margin:0 auto 12px}.oldora-logo-link{display:inline-flex;align-items:center;text-decoration:none}.oldora-logo-heading{display:none!important}header .oldora-official-logo{width:clamp(62px,12vw,96px);height:clamp(62px,12vw,96px)}';
 document.head.append(style);
 let target=null,large=false;
 if(document.querySelector('body>.logo')&&document.querySelector('body>h1')){target=document.querySelector('body>.logo');large=true;document.querySelector('body>h1').classList.add('oldora-logo-heading')}
 else if(document.querySelector('header .hourglass')){target=document.querySelector('header .hourglass');large=true;const h=document.querySelector('header h1');if(h)h.classList.add('oldora-logo-heading')}
 else {target=document.querySelector('header a.logo')||document.querySelector('header a[href="./"]');}
 if(!target)return;
 const isLink=target.tagName==='A';
 target.textContent='';
 if(isLink)target.classList.add('oldora-logo-link');
 const ns='http://www.w3.org/2000/svg';
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 710 710');svg.setAttribute('role','img');svg.setAttribute('aria-label','OLDERA logo');svg.classList.add('oldora-official-logo');if(large)svg.classList.add('large');svg.style.overflow='visible';
 const defs=document.createElementNS(ns,'defs'),clip=document.createElementNS(ns,'clipPath'),circle=document.createElementNS(ns,'circle');
 const clipId='oldora-emblem-clip';clip.setAttribute('id',clipId);circle.setAttribute('cx','355');circle.setAttribute('cy','355');circle.setAttribute('r','340');clip.append(circle);defs.append(clip);svg.append(defs);
 const NS='http://www.w3.org/2000/svg';
 const gold='url(#oldera-gold)';
 const g=document.createElementNS(NS,'g');
 g.innerHTML='<defs><linearGradient id="oldera-gold" gradientUnits="userSpaceOnUse" x1="100" y1="80" x2="610" y2="640"><stop offset="0" stop-color="#f3dc9a"/><stop offset=".45" stop-color="#c4a46a"/><stop offset=".75" stop-color="#e8cd88"/><stop offset="1" stop-color="#a8863f"/></linearGradient></defs><circle cx="355" cy="355" r="338" fill="#0c0b09"/><circle cx="355" cy="355" r="322" fill="none" stroke="url(#oldera-gold)" stroke-width="12"/><circle cx="355" cy="355" r="302" fill="none" stroke="url(#oldera-gold)" stroke-width="3"/>'
 g.innerHTML+='<g transform="translate(355 235) scale(1.0) translate(-355 -256)"><g fill="url(#oldera-gold)"><rect x="240" y="112" width="230" height="24" rx="8"/><rect x="240" y="376" width="230" height="24" rx="8"/><rect x="256" y="134" width="16" height="242" rx="5"/><rect x="438" y="134" width="16" height="242" rx="5"/><circle cx="264" cy="255" r="15"/><circle cx="446" cy="255" r="15"/></g><path d="M292 140H418C418 206 368 230 368 262C368 294 418 316 418 372H292C292 316 342 294 342 262C342 230 292 206 292 140Z" fill="rgba(196,164,106,.12)" stroke="url(#oldera-gold)" stroke-width="6" stroke-linejoin="round"/><path d="M316 190H394C388 218 364 234 358 254L352 254C346 234 322 218 316 190Z" fill="url(#oldera-gold)"/><path d="M355 258V318" stroke="url(#oldera-gold)" stroke-width="4"/><path d="M302 368H408C398 338 372 322 355 308C338 322 312 338 302 368Z" fill="url(#oldera-gold)"/></g><g stroke="url(#oldera-gold)" stroke-width="3" stroke-linecap="round"><path d="M200 590H335"/><path d="M375 590H510"/></g><path d="M355 578l10 10-10 10-10-10z" fill="url(#oldera-gold)"/>';
 const text=document.createElementNS(NS,'text');text.setAttribute('x','355');text.setAttribute('text-anchor','middle');text.setAttribute('fill',gold);text.setAttribute('font-weight','700');
 g.append(text);svg.append(g);target.append(svg);
 function update(){const lang=document.documentElement.lang==='ar'?'ar':'en';
  if(lang==='ar'){text.textContent='أولديرا';text.setAttribute('y','530');text.setAttribute('font-size','112');text.setAttribute('font-family',"'El Messiri','Tajawal',serif");text.removeAttribute('textLength');text.removeAttribute('letter-spacing')}
  else{text.textContent='OLDERA';text.setAttribute('y','525');text.setAttribute('font-size','96');text.setAttribute('font-family',"'El Messiri',Georgia,'Times New Roman',serif");text.setAttribute('letter-spacing','8')}
  svg.setAttribute('aria-label',lang==='ar'?'شعار أولديرا':'OLDERA logo');}
 update();new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 window.addEventListener('storage',e=>{if(e.key==='oldora_language')update()});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();