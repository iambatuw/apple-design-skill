const story = document.createElement('main');
story.id='buds';
story.hidden=true;
$('#main').after(story);
const features=[
 ['Noise cancellation','Turn down the city.','Active noise cancellation softens the sound of your commute.'],
 ['Transparency','Hear the world around you.','Talk to the person beside you without taking out your earbuds.'],
 ['Charging','One cable is enough.','Charge the case with the same USB-C cable as your phone.']
];
function campaign(){
 story.innerHTML=`
 <nav class="aw-bar product-bar" data-glass="rail" data-floating aria-label="Mira Buds Pro" data-tone="light">
   <div class="aw-rail"><a href="#p2">‹ Store</a><b>Mira Buds Pro</b>
   <button class="aw-cta" data-action="buy" data-id="2">Buy</button></div>
 </nav>
 <section class="intro">
   <div class="rhythm" aria-hidden="true"><i></i><i></i><i></i></div>
   ${art(products[2])}
   <div class="pitch"><h1>Mira Buds Pro</h1><p>Less noise.<br>More music.</p></div>
   <div class="aw-float offer" data-glass="dock"><b>$199</b><button class="aw-cta" data-action="buy" data-id="2">Buy</button></div>
   <button class="aw-float beat" data-glass="lens" aria-label="Pause animation">Ⅱ</button>
 </section>
 <section class="focus">
   <h2>Highlights.</h2>
   <div class="aw-highlights" role="region" aria-label="Earbud features" aria-roledescription="carousel">
   ${features.map(([name,title,text],i)=>`<article data-slide class="feature f${i}"><div><h3>${title}</h3><p>${text}</p></div>
   ${i<2?art(products[2]):i===2?'<div class="battery" aria-hidden="true"><i></i></div>':''}</article>`).join('')}
   <div class="aw-controls">
     <button class="aw-float" data-glass="lens" data-play data-start="Play gallery" data-stop="Pause gallery"></button>
     <div class="aw-float" data-glass="lens">${features.map(([name])=>`<button aria-label="${name}" data-dot><span><i></i></span></button>`).join('')}</div>
   </div></div>
 </section>
 <section class="detail">
  <div data-reveal>${art(products[2])}</div>
  <div><h2>Your sound.<br>Your choice.</h2>
  ${features.map(([name,title,text],i)=>`<details ${i===0?'open':''}><summary>${name}</summary><p>${text}</p></details>`).join('')}
  <button class="aw-cta" data-action="buy" data-id="2">Buy</button></div>
 </section>`;
}
let tidy;
function routeStory(){
 const active=location.hash==='#buds';
 if (active===!story.hidden) return;
 if(dialog.open)dialog.close();
 story.hidden=!active;
 $('#main').hidden=active;
 $('header').hidden=active;
 document.title=active?'Mira Buds Pro — Mira':'Mira — Explore products';
 if(!active){
  tidy?.();
  story.replaceChildren();
  document.querySelector(location.hash.match(/^#p[0-7]$/)?.[0]||'#main').scrollIntoView({behavior:'instant'});
  return;
 }
 campaign();
 window.scrollTo({top:0,behavior:'instant'});
 const heading=story.querySelector('h1');
 heading.tabIndex=-1;
 heading.focus({preventScroll:true});
 const dispose=mountHighlights($('.aw-highlights'));
 const unobserve=revealProducts(story);
 const pref=matchMedia('(prefers-reduced-motion: reduce)');
 const play=$('.beat'),hero=$('.intro'),bar=$('.product-bar');
 let paused=pref.matches, visible=true;
 function update(){
   hero.classList.toggle('still',paused||!visible||document.hidden||dialog.open);
   play.textContent=paused?'▶':'Ⅱ';
   play.setAttribute('aria-label',paused?'Play animation':'Pause animation');
   play.hidden=pref.matches;
 }
 function change(){paused=pref.matches;update()}
 play.onclick=()=>{paused=!paused;update()};
 const watcher=new IntersectionObserver(([entry])=>{
   visible=entry.isIntersecting;
   bar.dataset.tone=entry.isIntersecting?'light':'dark';
   update();
 },{rootMargin:'-64px 0px 0px'});
 watcher.observe(hero);
 const modal=new MutationObserver(update);
 modal.observe(dialog,{attributes:true,attributeFilter:['open']});
 pref.addEventListener('change',change);
 document.addEventListener('visibilitychange',update);
 update();
 tidy=()=>{dispose();unobserve();modal.disconnect();watcher.disconnect();pref.removeEventListener('change',change);document.removeEventListener('visibilitychange',update)};
}
window.addEventListener('hashchange',routeStory);
routeStory();
