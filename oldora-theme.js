/* OLDERA unified header, bottom navigation and dashboard tabs. Does not touch page data logic. */
(()=>{'use strict';
const LOGO={ar:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 710 710%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 gradientUnits=%22userSpaceOnUse%22 x1=%22100%22 y1=%2280%22 x2=%22610%22 y2=%22640%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3dc9a%22/%3E%3Cstop offset=%22.45%22 stop-color=%22%23c4a46a%22/%3E%3Cstop offset=%22.75%22 stop-color=%22%23e8cd88%22/%3E%3Cstop offset=%221%22 stop-color=%22%23a8863f%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx=%22355%22 cy=%22355%22 r=%22338%22 fill=%22%230c0b09%22/%3E%3Ccircle cx=%22355%22 cy=%22355%22 r=%22322%22 fill=%22none%22 stroke=%22url(%23g)%22 stroke-width=%2212%22/%3E%3Ccircle cx=%22355%22 cy=%22355%22 r=%22302%22 fill=%22none%22 stroke=%22url(%23g)%22 stroke-width=%223%22/%3E%3Cg transform=%22translate(355 270) scale(1.3) translate(-355 -256)%22%3E%3Cg fill=%22url(%23g)%22%3E%3Crect x=%22240%22 y=%22112%22 width=%22230%22 height=%2224%22 rx=%228%22/%3E%3Crect x=%22240%22 y=%22376%22 width=%22230%22 height=%2224%22 rx=%228%22/%3E%3Crect x=%22256%22 y=%22134%22 width=%2216%22 height=%22242%22 rx=%225%22/%3E%3Crect x=%22438%22 y=%22134%22 width=%2216%22 height=%22242%22 rx=%225%22/%3E%3Ccircle cx=%22264%22 cy=%22255%22 r=%2215%22/%3E%3Ccircle cx=%22446%22 cy=%22255%22 r=%2215%22/%3E%3C/g%3E%3Cpath d=%22M292 140H418C418 206 368 230 368 262C368 294 418 316 418 372H292C292 316 342 294 342 262C342 230 292 206 292 140Z%22 fill=%22rgba(196,164,106,.12)%22 stroke=%22url(%23g)%22 stroke-width=%226%22 stroke-linejoin=%22round%22/%3E%3Cpath d=%22M316 190H394C388 218 364 234 358 254L352 254C346 234 322 218 316 190Z%22 fill=%22url(%23g)%22/%3E%3Cpath d=%22M355 258V318%22 stroke=%22url(%23g)%22 stroke-width=%224%22/%3E%3Cpath d=%22M302 368H408C398 338 372 322 355 308C338 322 312 338 302 368Z%22 fill=%22url(%23g)%22/%3E%3C/g%3E%3Cg stroke=%22url(%23g)%22 stroke-width=%224%22 stroke-linecap=%22round%22 fill=%22none%22%3E%3Cpath d=%22M180 520H325%22/%3E%3Cpath d=%22M385 520H530%22/%3E%3C/g%3E%3Cpath d=%22M355 506l14 14-14 14-14-14z%22 fill=%22url(%23g)%22/%3E%3C/svg%3E',en:'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 710 710%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 gradientUnits=%22userSpaceOnUse%22 x1=%22100%22 y1=%2280%22 x2=%22610%22 y2=%22640%22%3E%3Cstop offset=%220%22 stop-color=%22%23f3dc9a%22/%3E%3Cstop offset=%22.45%22 stop-color=%22%23c4a46a%22/%3E%3Cstop offset=%22.75%22 stop-color=%22%23e8cd88%22/%3E%3Cstop offset=%221%22 stop-color=%22%23a8863f%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Ccircle cx=%22355%22 cy=%22355%22 r=%22338%22 fill=%22%230c0b09%22/%3E%3Ccircle cx=%22355%22 cy=%22355%22 r=%22322%22 fill=%22none%22 stroke=%22url(%23g)%22 stroke-width=%2212%22/%3E%3Ccircle cx=%22355%22 cy=%22355%22 r=%22302%22 fill=%22none%22 stroke=%22url(%23g)%22 stroke-width=%223%22/%3E%3Cg transform=%22translate(355 270) scale(1.3) translate(-355 -256)%22%3E%3Cg fill=%22url(%23g)%22%3E%3Crect x=%22240%22 y=%22112%22 width=%22230%22 height=%2224%22 rx=%228%22/%3E%3Crect x=%22240%22 y=%22376%22 width=%22230%22 height=%2224%22 rx=%228%22/%3E%3Crect x=%22256%22 y=%22134%22 width=%2216%22 height=%22242%22 rx=%225%22/%3E%3Crect x=%22438%22 y=%22134%22 width=%2216%22 height=%22242%22 rx=%225%22/%3E%3Ccircle cx=%22264%22 cy=%22255%22 r=%2215%22/%3E%3Ccircle cx=%22446%22 cy=%22255%22 r=%2215%22/%3E%3C/g%3E%3Cpath d=%22M292 140H418C418 206 368 230 368 262C368 294 418 316 418 372H292C292 316 342 294 342 262C342 230 292 206 292 140Z%22 fill=%22rgba(196,164,106,.12)%22 stroke=%22url(%23g)%22 stroke-width=%226%22 stroke-linejoin=%22round%22/%3E%3Cpath d=%22M316 190H394C388 218 364 234 358 254L352 254C346 234 322 218 316 190Z%22 fill=%22url(%23g)%22/%3E%3Cpath d=%22M355 258V318%22 stroke=%22url(%23g)%22 stroke-width=%224%22/%3E%3Cpath d=%22M302 368H408C398 338 372 322 355 308C338 322 312 338 302 368Z%22 fill=%22url(%23g)%22/%3E%3C/g%3E%3Cg stroke=%22url(%23g)%22 stroke-width=%224%22 stroke-linecap=%22round%22 fill=%22none%22%3E%3Cpath d=%22M180 520H325%22/%3E%3Cpath d=%22M385 520H530%22/%3E%3C/g%3E%3Cpath d=%22M355 506l14 14-14 14-14-14z%22 fill=%22url(%23g)%22/%3E%3C/svg%3E'};
const T={ar:{name:'أولديرا',tagline:'سوق المقتنيات القديمة',home:'الرئيسية',categories:'التصنيفات',add:'أضف',messages:'الرسائل',account:'حسابي',settings:'الإعدادات',mine:'إعلاناتي',new:'أضف إعلان',sales:'المبيعات',me:'الحساب'},
en:{name:'OLDERA',tagline:'Vintage marketplace',home:'Home',categories:'Categories',add:'Sell',messages:'Messages',account:'Account',settings:'Settings',mine:'My items',new:'Add item',sales:'Sales',me:'Account'}};
const lang=()=>document.documentElement.lang==='en'?'en':'ar';
const page=(location.pathname.split('/').pop()||'index.html');
const svg=d=>'<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+d+'"/></svg>';
const header=document.createElement('header');header.className='od-header';
header.innerHTML='<a class="od-brand" href="./"><img alt="OLDERA"><span><strong data-od="name"></strong><small data-od="tagline"></small></span></a>'+(page==='messages.html'?'<a class="od-round" href="settings.html" data-od="settings"></a>':'')+'<div class="od-bell"></div>';
const toggle=document.getElementById('oldoraLanguageSwitch')||document.getElementById('languageSwitch');
if(toggle)header.append(toggle);
document.body.prepend(header);
const banner=document.createElement('div');banner.className='od-banner';banner.setAttribute('aria-hidden','true');header.after(banner);
const bell=document.getElementById('oldoraNotify');if(bell)header.querySelector('.od-bell').append(bell);
const items=[['./','home','M3 11l9-8 9 8v10h-6v-6H9v6H3z'],['./#collection','categories','M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'],['dashboard.html#addListingSection','add','M12 5v14M5 12h14'],['messages.html?inbox=1','messages','M4 5h16v11H9l-5 4z'],['dashboard.html#myListingsSection','account','M4 21c1-6 15-6 16 0M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8z']];
const nav=document.createElement('nav');nav.className='od-nav';const row=document.createElement('div');nav.append(row);
items.forEach(([href,key,d])=>{const a=document.createElement('a');a.href=href;a.dataset.key=key;if(key==='add'){a.className='od-add';a.innerHTML='<i>'+svg(d)+'</i>'}else a.innerHTML=svg(d);const s=document.createElement('span');s.dataset.od=key;a.append(s);row.append(a)});
document.body.append(nav);
function current(key){row.querySelectorAll('a').forEach(a=>a.dataset.key===key?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))}
if(page==='auth.html')document.body.classList.add('od-auth');
if(page==='messages.html'){current('messages');document.body.classList.add('od-messages')}
if(page==='settings.html'||page==='auth.html')current('account');

if(page==='dashboard.html'){
  document.body.classList.add('od-dashboard');
  const mine=document.getElementById('myListingsSection'),add=document.getElementById('addListingSection'),sales=document.getElementById('oldoraSalesArchive'),edit=document.getElementById('editListingCard');
  const account=document.getElementById('signOutButton')?.closest('section');
  const views={mine:[mine,edit],new:[add],sales:[sales],me:[account]};
  const bar=document.createElement('div');bar.className='od-tabs';bar.setAttribute('role','tablist');
  const show=key=>{
    Object.entries(views).forEach(([k,list])=>list.forEach(el=>el&&el.classList.toggle('od-hide',k!==key)));
    bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.view===key)));
    if(key==='sales'&&sales)sales.open=true;
    current(key==='new'?'add':'account');
  };
  Object.keys(views).forEach(key=>{const b=document.createElement('button');b.type='button';b.setAttribute('role','tab');b.dataset.view=key;b.dataset.od=key;b.addEventListener('click',()=>show(key));bar.append(b)});
  document.querySelector('main').before(bar);
  const fromHash=()=>show(location.hash==='#addListingSection'?'new':'mine');
  window.addEventListener('hashchange',fromHash);
  // Tapping a link to the section already in the address bar does not fire hashchange.
  document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#addListingSection"],a[href*="#myListingsSection"]');if(a)show(a.getAttribute('href').includes('#add')?'new':'mine')});
  fromHash();
}
function apply(){const l=lang();header.querySelector('img').src=LOGO[l];document.querySelectorAll('[data-od]').forEach(el=>{const text=T[l][el.dataset.od];if(el.textContent!==text)el.textContent=text})}
apply();new MutationObserver(apply).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
