const products = [
 ['Mira One Pro','Three lenses. One perspective.','Phone',1099,'48 MP main camera|5× optical zoom|256 GB storage','Sunset, Midnight blue, Silver'],
 ['Mira Book Air','Light enough for the daily commute.','Laptop',999,'14-inch display|16 GB memory|512 GB SSD','Space gray'],
 ['Mira Buds Pro','Turn down the city.','Earbuds',199,'Active noise cancellation|Transparency mode|USB-C charging case','White'],
 ['Mira Watch','Make every step count.','Smartwatch',399,'Titanium case|Dual-frequency GPS|Woven sport band','Orange'],
 ['Mira Pad','From first sketch to final stroke.','Tablet',499,'11-inch display|128 GB storage|Pressure-sensitive stylus','Silver'],
 ['Mira Max','Closer to every note.','Headphones',449,'Spatial audio|30 hours of playback|Aluminum frame','Lavender'],
 ['Mira Home','One speaker. Every corner.','Speaker',149,'360° sound|Wi-Fi and Bluetooth|Touch controls','Graphite'],
 ['One Pro Case','Pick a color.','Accessory',39,'Soft silicone|Magnetic charging|Microfiber lining','Sage, Lilac, Coral']
].map(([name,line,type,price,spec,tones],id)=>({id,name,line,type,price,spec,colors:tones.split(', ')}));
const $=s=>document.querySelector(s);
const dialog=$('dialog'), panel=$('#panel');
const money=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const btn=(action,label,id='',cls='')=>`<button class="${cls}" ${cls.includes("aw-float")?'data-glass="lens"':""} data-action="${action}" data-id="${id}">${label}</button>`;
const art=p=>`<div class="art p${p.id}" role="img" aria-label="${p.name}, ${p.colors.join(', ')}"></div>`;
const nav=btn('shop','Store')+[['One',0],['Book',1],['Pad',4],['Watch',3],['Audio',2],['Home',6],['Accessories',7]].map(([name,i])=>`<a href="${i===2?'#buds':'#p'+i}">${name}</a>`).join('')+btn('support','Support');
$('#links').innerHTML=nav;
function stage(p){
 const tag=p.id?'h2':'h1';
 return `<section id="p${p.id}" class="aw-stage" ${p.id===1?'data-tone="dark"':''}>
 <div class="copy"><${tag} class="aw-title">${p.name}</${tag}><p class="aw-deck">${p.line}</p>
 <div class="aw-actions"><button class="aw-cta" data-action="info" data-id="${p.id}" aria-label="Learn more, ${p.name}">Learn more</button>
 <button class="aw-cta" data-outline data-action="buy" data-id="${p.id}" aria-label="Buy, ${p.name}">Buy</button></div></div>
 <div class="visual" data-reveal>${art(p)}</div>
 ${!p.id?btn('zoom','<span>＋</span> Take a closer look',0,'aw-float lens'):''}</section>`;
}
$('#main').innerHTML=products.slice(0,2).map(stage).join('')+'<div class="aw-pair">'+products.slice(2).map(stage).join('')+'</div>';
const groups=['Products','Audio and home','Store','Help'];
const lists=[[0,1,4,3],[2,5,6,7]].map(ids=>ids.map(i=>`<a href="#p${i}">${products[i].name}</a>`).join(''));
lists.push(btn('shop','All products')+btn('bag','My bag')+btn('search','Search products'),btn('support','Support')+btn('privacy','Privacy'));
$('#groups').innerHTML=groups.map((g,i)=>`<details open><summary>${g}</summary>${lists[i]}</details>`).join('');
const mobile=matchMedia('(max-width:833px)');
function resize(){document.querySelectorAll('footer details').forEach(d=>d.open=!mobile.matches);if(dialog.dataset.view==='menu'&&!mobile.matches) dialog.close()}
mobile.addEventListener('change',resize);resize();
let bag={};
try {bag=JSON.parse(localStorage.getItem('mira-bag-us-v1'))||{}}catch{}
function sync(){
 let count=0;
 for(const [key,n] of Object.entries(bag)){
  const [i,j]=key.split('-');
  if(!/^\d-\d$/.test(key)||!products[i]?.colors[j]||!Number.isSafeInteger(n)||n<1){delete bag[key];continue}
  count+=n;
 }
 $('#badge').hidden=!count;$('#badge').textContent=count;
 try{localStorage.setItem('mira-bag-us-v1',JSON.stringify(bag))}catch{}
}
sync();
function show(view,title,body){
 dialog.dataset.view=view;
 panel.innerHTML=`<h2 id="heading" tabindex="-1">${title}</h2>`+body;
 if(!dialog.open) dialog.showModal();
 dialog.scrollTop=0;
 ($('#query')||$('#heading')).focus({preventScroll:true});
}
function rows(query=''){
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 return products.filter(p=>normalize([p.name,p.type,p.spec,...p.colors].join(' ')).includes(normalize(query.trim()))).map(p=>btn('info',art(p)+`<span>${p.name}<small>${p.type}</small></span><strong>${money(p.price)}</strong>`,p.id,'row')).join('')||'<p>No products found. Try another search.</p>';
}
function basket(review=false){
 let total=0, html='';
 for(const [key,n] of Object.entries(bag)){
  const [i,j]=key.split('-'),p=products[i];total+=n*p.price;
  html+=`<div class="row">${art(p)}<span>${p.name}<small>${p.colors[j]}</small>
  ${review?n+' units':btn('minus','−',key,'qty')+' '+n+' '+btn('plus','+',key,'qty')}</span><strong>${money(n*p.price)}</strong></div>`;
 }
 show(review?'review':'bag',review?'Order summary':total?'Your bag':'Your bag is empty',total?html+`<h3 aria-live="polite">Total ${money(total)}</h3><p>Demo only. No payments or orders will be processed.</p>`+(review?btn('bag','Edit bag','','aw-cta'):btn('review','Review order','','aw-cta')):btn('shop','Visit store','','aw-cta'));
 document.querySelectorAll('.qty').forEach(b=>b.setAttribute('aria-label',products[b.dataset.id[0]].name+(b.dataset.action==='minus'?' decrease quantity':' increase quantity')));
}
const captions=['Three finishes','Sunset','Silver','Midnight blue'];
function zoom(i){
 $('#crop').dataset.step=i; $('#caption').textContent=captions[i];
}
document.addEventListener('click',e=>{
 if(e.target.closest('a')&&dialog.open)dialog.close();
 if(e.target===dialog&& !e.target.closest('#panel')){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 }
 const b=e.target.closest('[data-action]');if(!b)return;
 const {action:a,id}=b.dataset,p=products[id];
 switch(a){
 case 'close':dialog.close();break;
 case 'menu':show(a,'Mira',nav);break;
 case 'shop':show(a,'Store',rows());break;
 case 'search':
  show(a,'Search products','<input type="search" id="query" aria-label="Search products" placeholder="Phone, watch, headphones…"><div id="results" aria-live="polite">'+rows()+'</div>');
  $('#query').oninput=e=>$('#results').innerHTML=rows(e.target.value);break;
 case 'info':case 'buy':
  if(a==='info' && id==='2'){dialog.close();location.hash='buds';break}
  show(a,p.name,art(p)+`<p>${p.line}</p><ul>${p.spec.split('|').map(s=>'<li>'+s+'</li>').join('')}</ul><h3>${money(p.price)}</h3>`+
   (a==='info'?btn('buy','Buy',id,'aw-cta'):`<label>Color <select>${p.colors.map(c=>'<option>'+c+'</option>').join('')}</select></label> `+btn('add','Add to bag',id,'aw-cta')));break;
 case 'add':{const key=id+'-'+$('select').selectedIndex;bag[key]=(bag[key]||0)+1;sync();basket();break}
 case 'bag':case 'review':basket(a==='review');break;
 case 'plus':case 'minus':
  bag[id]+=a==='plus'?1:-1;sync();basket();
  panel.querySelector('[data-action="'+a+'"][data-id="'+id+'"]')?.focus();break;
 case 'zoom':
  show(a,'Mira One Pro','<div id="crop">'+art(p)+'</div><div class="tools aw-float" data-glass="dock">'+btn('prev','‹','','stepper')+'<span id="caption" aria-live="polite"></span>'+btn('next','›','','stepper')+'</div>');
  $('[data-action=prev]').setAttribute('aria-label','Previous view');$('[data-action=next]').setAttribute('aria-label','Next view');zoom(1);break;
 case 'prev':case 'next':zoom((+$('#crop').dataset.step+(a==='next'?1:3))%4);break;
 case 'support':show(a,'Support',`<details open><summary>How do I find a product?</summary><p>Search by name, color or feature.</p></details><details><summary>How do I edit my bag?</summary><p>Use + or − to change the quantity. Set it to zero to remove the item.</p></details><details><summary>Can I pay here?</summary><p>This demo stops at the order summary.</p></details>`+btn('search','Search products','','aw-cta'));break;
 case 'privacy':show(a,'Privacy','<p>Your bag is stored in this browser. Search runs locally. No payment or contact information is collected.</p>'+btn('bag','Edit bag','','aw-cta'));break;
 }
});
dialog.addEventListener('keydown',e=>{
 if(dialog.dataset.view==='zoom'&&['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();zoom((+$('#crop').dataset.step+(e.key==='ArrowRight'?1:3))%4);
 }
});
