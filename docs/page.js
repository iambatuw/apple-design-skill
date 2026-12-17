const $ = s => document.querySelector(s)
const all = s => [...document.querySelectorAll(s)]
const reduced = matchMedia('(prefers-reduced-motion:reduce), (max-height:620px)')
const small = matchMedia('(max-width:790px)')
const scrollMode = () => reduced.matches ? 'instant':'smooth'
const root = document.documentElement
const base = 'https://www.apple.com/v/airpods-max/l/images/overview/'
const colors = {
 blue:[206,75,78],midnight:[221,28,65],starlight:[39,57,80],purple:[263,60,80],orange:[22,92,78]
}
const photos = {
 blue:'blqgkfdancya f5acfya6r5e2 z6fv5c2qemqa cfidljp9xd7m galot3dk9nyq el5e6ez9xcsy',
 orange:'btmsk5kl9q3m vu53zik05f2e ckr1n59ibq1y fzf8s5fv45ea sr8wgkrex7uy bkid68e9o9ma',
 starlight:'f7v0k5blkzqm dw9z9ovnwt26 f1r3r9yyebu6 ebnv443uzms2 ehkae276i342 f6g7v5nftii6',
 midnight:'4jy1tkqh9qay c4h88dvygxkm csvor4qqjyi6 d38igje6phm6 fhwni7pkavma c4holic2rmeu',
 purple:'2udwesqoiyq2 gj7lois7cq6a c3njc7k6equu d6l96cp8wbau fzyi8qccv7e6 c5c9vn7aircm'
}
let selected='blue', request=0
const front=$('.front img'),side=$('.side img'), original=front.src
side.src=original
const picture = i => base+'bento/'+selected+'/bento_'+i+'_airpod_max_'+selected+'__'+photos[selected].split(' ')[i-1]+'_large.jpg'
const descriptions=[
 ['Digital Crown','Turn for volume. Press once to pause, twice to skip ahead.'],
 ['Knit canopy','A breathable mesh distributes weight across the top of your head.'],
 ['Ear cushions','Memory foam follows the shape of your ears to create an acoustic seal.'],
 ['Aluminum shell','Each cup moves on its own to follow the angle of your head.'],
 ['Telescoping arms','Slide the stainless steel arms to adjust the fit.']
]
const track=$('.track')
track.innerHTML=descriptions.map(([name,text],i)=>`<article data-aw="card"><button aria-label="Enlarge ${name}"><img loading="lazy" src="${picture(i+2)}" alt="${name}"><i aria-hidden="true" class="aw-float" data-glass="lens">+</i></button><h3>${name}</h3><p>${text}</p></article>`).join('')
const swatches=all('[data-color]')
for(const btn of swatches)btn.onclick=async()=>{
 const key=btn.dataset.color,token=++request
 if(key===selected){$('#finish').textContent=btn.ariaLabel;return}
 const image=new Image()
 image.src=original.replace('-blue_', '-'+key+'_')
 $('#finish').textContent='Loading…'
 try{await image.decode()}catch{
  if(token===request)$('#finish').textContent='Image unavailable'
  return
 }
 if(token!==request)return
 selected=key
 const [h,s,l]=colors[key]
 root.style.setProperty('--h',h);root.style.setProperty('--s',s+'%');root.style.setProperty('--l',l+'%')
 swatches.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)))
 front.src=side.src=image.src
 front.alt='AirPods Max 2 in '+btn.ariaLabel
 $('#finish').textContent=btn.ariaLabel
 all('article img').forEach((im,i)=>im.src=picture(i+2))
 if(!reduced.matches){
  $('.headset').animate([{opacity:.35,scale:.93,rotate:'6deg'},{opacity:1,scale:1,rotate:'0deg'}],{duration:520,easing:'cubic-bezier(.2,.8,.25,1)'})
  $('.light').animate([{opacity:.55},{opacity:1}],{duration:420})
 }
}
const light = $('.waves')
light.innerHTML='<defs><linearGradient id="silk" x2="1" y2=".25"><stop stop-color="white" stop-opacity="0"/><stop offset=".5" stop-color="white" stop-opacity=".85"/><stop offset="1" stop-color="white" stop-opacity=".15"/></linearGradient></defs>'+
 Array.from({length:62},(_,i)=>`<path d="M-40 ${580+i*4} C440 ${900-i*2} 810 ${690+i*5} 1500 ${86+i*8}" stroke="url(#silk)" stroke-width="${i%12===0?2:1}" opacity="${.54-i*.006}" fill="none"/>`).join('')
const sections=all('main>section'), links=all('nav a'), cards=all('article')
const header=$('header')
function closeMenu(){
 header.classList.remove('open')
 $('#menu').setAttribute('aria-expanded','false')
}
$('#menu').onclick=()=>$('#menu').setAttribute('aria-expanded',String(header.classList.toggle('open')))
document.addEventListener('click',event=>{if(!event.target.closest('#menu'))closeMenu()})
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&header.classList.contains('open')){closeMenu();$('#menu').focus()}})
small.addEventListener('change',closeMenu)
function showNav(i){
 links.forEach((a,index)=>index===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
window.addEventListener('resize',arrows)
function arrows(){
 $('#prev').disabled=track.scrollLeft<2
 $('#next').disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2
}
function move(dir){track.scrollBy({left:dir*(cards[1].offsetLeft-cards[0].offsetLeft),behavior:scrollMode()})}
track.onscroll=arrows;$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1)
arrows()
const modal=$('dialog')
let current=0
function view(i){
 current=(i+6)%6
 const label=current?descriptions[current-1][0]:'Front and side'
 const img=$('dialog img')
 img.src=picture(current+1)
 img.alt=label
 $('.tools output').textContent=label
 if(!reduced.matches)img.animate([{opacity:.4},{opacity:1}],{duration:240})
 if(!modal.open)modal.showModal()
}
$('#inspect').onclick=()=>view(0)
cards.forEach((e,i)=>e.querySelector('button').onclick=()=>view(i+1))
$('.close').onclick=()=>modal.close()
$('.tools button:first-child').onclick=()=>view(current-1)
$('.tools button:last-child').onclick=()=>view(current+1)
modal.onkeydown=e=>{if(e.key==='ArrowLeft')view(current-1);if(e.key==='ArrowRight')view(current+1)}
modal.onclick=e=>{if(e.target===modal)modal.close()}
const listen=$('#listen')
listen.querySelector('b').innerHTML='<i></i>'.repeat(10)
const bars=all('#listen b i')
bars.forEach((e,i)=>{e.style.height=(4+Math.abs(Math.sin(i*1.13))*15)+'px'})
let audio, timer, soundFrame
function stopSound(){
 if(!audio)return
 const ctx=audio;audio=null
 cancelAnimationFrame(soundFrame);clearTimeout(timer)
 ctx.close()
 listen.setAttribute('aria-pressed','false')
 listen.querySelector('strong').textContent='Play soundscape'
 bars.forEach(e=>e.style.scale='1')
}
listen.onclick=async()=>{
 if(audio){stopSound();return}
 const ctx=new AudioContext();audio=ctx;await ctx.resume()
 if(audio!==ctx)return
 listen.setAttribute('aria-pressed','true');listen.querySelector('strong').textContent='Stop soundscape'
 const main=ctx.createGain()
 main.gain.value=.24;main.connect(ctx.destination)
 const chords=[[146.83,220,277.18,329.63],[123.47,185,220,293.66],[98,146.83,220,246.94],[110,164.81,220,277.18]]
 const start=ctx.currentTime+.03
 for(let i=0;i<48;i++){
  const chord=chords[Math.floor(i/12)], note=chord[[0,1,3,2,1,2][i%6]]
  const osc=ctx.createOscillator(),env=ctx.createGain(),pan=ctx.createStereoPanner()
  const t=start+i*.46
  osc.frequency.value=note*(i%3===0?1:2)
  pan.pan.value=Math.sin(i*.72)*.72
  env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.27,t+.11);env.gain.exponentialRampToValueAtTime(.0001,t+2.1)
  osc.connect(env).connect(pan).connect(main);osc.start(t);osc.stop(t+2.12)
 }
 function pulse(){
  if(!reduced.matches)bars.forEach((e,i)=>e.style.scale='1 '+(.45+Math.abs(Math.sin(ctx.currentTime*4+i*.8))*.8))
  soundFrame=requestAnimationFrame(pulse)
 }
 pulse();timer=setTimeout(stopSound,24000)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSound()})
window.addEventListener('pagehide',stopSound)
mountProductStory($('main'),{
 rail:header,
 onFrame({mediaVisible}){
  const atBottom=scrollY+innerHeight>=document.documentElement.scrollHeight-3
  const active=sections.reduce((a,b,i)=>b.getBoundingClientRect().top<innerHeight*.45?i:a,0)
  showNav(atBottom ? sections.length-1 : active)
  if(!mediaVisible)stopSound()
 }
})
