// Load with defer. Returns a teardown function for route changes.
function mountProductStory(root, {rail, onFrame} = {}) {
  const query = role => root.querySelector('[data-aw="'+role+'"]')
  const hero = query('hero'), frame = query('frame'), film = query('film'), details = query('details')
  if (!hero || !frame) throw new Error('Product story requires hero and frame')
  const copy = query('copy'), second = query('second'), caption = query('caption')
  const cards = [...root.querySelectorAll('[data-aw="card"]')]
  const themes = [...root.querySelectorAll('[data-rail-tone]')]
  const reduced = matchMedia('(prefers-reduced-motion: reduce), (max-height:620px)')
  const compact = matchMedia('(max-width:790px)')
  const clamp = x => Math.min(1, Math.max(0,x))
  function smooth(x) {
    const t = clamp(x)
    return t*t*(3-2*t)
  }
  const originalTone = rail?.getAttribute('data-tone')
  const previous = new Map()
  const inert = new Map([copy, second, caption].filter(Boolean).map(el => [el,el.inert]))
  function set(node,key,value) {
    if (!node) return
    if (!previous.has(node)) previous.set(node,new Map())
    const saved = previous.get(node)
    if (!saved.has(key)) saved.set(key,node.style.getPropertyValue(key))
    node.style.setProperty(key,value)
  }
  function paint() {
    pending = 0
    const height = window.innerHeight
    const bounds = hero.getBoundingClientRect()
    const media = film?.getBoundingClientRect()
    const grid = details?.getBoundingClientRect()
    const width = frame.clientWidth
    const bar = rail?.getBoundingClientRect()
    const tone = bar && themes.find(section => {
      const box = section.getBoundingClientRect()
      const center = bar.top + bar.height / 2
      return box.top <= center && box.bottom > center
    })?.dataset.railTone
    const still = reduced.matches
    const p = still ? 0 : smooth(-bounds.top / Math.max(1,bounds.height-height))
    const q = still || !media ? 1 : clamp((height*.8-media.top)/(height*1.46))
    const t = still || !grid ? 1 : clamp((height-grid.top)/height)
    const cross = querySide ? smooth((p-.27)/.45) : 0
    const fade = second ? smooth((p-.03)/.28) : 0
    const reveal = smooth((q-.14)/.39)
    set(hero,'--aw-p',p)
    set(hero,'--aw-x-shift',(compact.matches ? 0 : -.49*width*p)+'px')
    set(hero,'--aw-y-shift',(compact.matches ? 34*p : 0)+'px')
    set(hero,'--aw-cross',cross)
    set(hero,'--aw-fade',fade)
    set(hero,'--aw-second',smooth((p-.57)/.35))
    set(film,'--aw-mask',1-smooth(q*1.7))
    set(film,'--aw-q',q)
    set(film,'--aw-caption',reveal)
    cards.forEach((card,i)=>set(card,'--aw-card',still?1:smooth((t-.08-Math.min(i,7)*.042)/.53)))
    if (copy) copy.inert = fade > .95
    if (second) second.inert = p < .57
    if (caption) caption.inert = reveal < .05
    if (rail) {
      const next = rail.classList.contains('open') ? 'light' : tone || originalTone || 'light'
      if (rail.dataset.tone !== next) rail.dataset.tone = next
    }
    onFrame?.({progress:p, mediaProgress:q, mediaVisible:!!media && media.top<height*.8 && media.bottom>0, still})
  }
  const querySide = query('side')
  let pending = 0
  function schedule() {
    if (!pending) pending = requestAnimationFrame(paint)
  }
  const resize = new ResizeObserver(schedule)
  for (const node of [hero,frame,film,details,rail]) if (node) resize.observe(node)
  window.addEventListener('scroll',schedule,{passive:true})
  window.addEventListener('resize',schedule)
  reduced.addEventListener('change',schedule)
  const menu = new MutationObserver(schedule)
  if (rail) menu.observe(rail,{attributeFilter:['class']})
  paint()
  return () => {
    resize.disconnect()
    menu.disconnect()
    window.removeEventListener('scroll',schedule)
    window.removeEventListener('resize',schedule)
    reduced.removeEventListener('change',schedule)
    cancelAnimationFrame(pending)
    previous.forEach((props,node)=>props.forEach((value,key)=>node.style.setProperty(key,value)))
    inert.forEach((value,node)=>node.inert=value)
    if (rail && originalTone==null) rail.removeAttribute('data-tone')
    else if (rail) rail.dataset.tone=originalTone
  }
}
