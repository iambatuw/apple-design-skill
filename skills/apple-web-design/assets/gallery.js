// Load once. Call the returned cleanup on unmount.
function mountHighlights(root, duration = 6250) {
  const slides = [...root.querySelectorAll('[data-slide]')];
  const dots = [...root.querySelectorAll('[data-dot]')];
  const toggle = root.querySelector('[data-play]');
  const pref = matchMedia('(prefers-reduced-motion: reduce)');
  const events = new AbortController();
  const options = {signal: events.signal};
  if (!toggle || slides.length < 2 || slides.length !== dots.length) {
    throw new Error('Provide a play button and one dot per slide');
  }
  let index = 0, visible = false, paused = pref.matches, clock;
  function sync() {
    toggle.setAttribute('aria-label', paused ? toggle.dataset.start : toggle.dataset.stop);
    toggle.dataset.paused = String(paused);
    const running = visible && !paused && !document.hidden && !root.closest('[hidden]') && !document.querySelector('dialog[open]');
    root.dataset.running = String(running);
    if (!clock) return;
    if (running) clock.play();
    else clock.pause();
  }
  function choose(next, manual = false) {
    if (manual) paused = true;
    index = (next + slides.length) % slides.length;
    clock?.cancel();
    slides.forEach((slide, i) => {
      slide.inert = i !== index;
      slide.setAttribute('aria-hidden', String(i !== index));
      dots[i].setAttribute('aria-current', String(i === index));
    });
    const fill = dots[index].querySelector('i');
    clock = fill.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],
      {duration, easing:'linear', fill:'both'});
    clock.onfinish = () => choose(index + 1);
    sync();
  }
  dots.forEach((dot,i) => dot.addEventListener('click', () => choose(i, true), options));
  toggle.addEventListener('click', () => { paused = !paused; sync(); }, options);
  root.addEventListener('keydown', e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    choose(index + (e.key === 'ArrowRight' ? 1 : -1), true);
    dots[index].focus({preventScroll:true});
  }, options);
  let start;
  root.addEventListener('touchstart', e => {start = e.touches[0]}, {passive:true,...options});
  root.addEventListener('touchend', e => {
    if (!start) return;
    const dx = e.changedTouches[0].clientX - start.clientX;
    if (Math.abs(dx) > Math.max(46,Math.abs(e.changedTouches[0].clientY - start.clientY))) choose(index - Math.sign(dx), true);
    start = null;
  }, options);
  pref.addEventListener('change', () => {if (pref.matches) {paused = true; sync()}}, options);
  document.addEventListener('visibilitychange', sync, options);
  const modal = new MutationObserver(sync);
  document.querySelectorAll('dialog').forEach(d => modal.observe(d,{attributes:true,attributeFilter:['open']}));
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .35;
    root.dataset.visible = String(visible);
    sync();
  }, {threshold:[0,.35]});
  choose(0);
  observer.observe(root);
  return () => { events.abort(); observer.disconnect(); modal.disconnect(); clock.cancel(); };
}
