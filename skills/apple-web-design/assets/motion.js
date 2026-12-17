// Load with defer after rendering, or call after mounting the route.
function revealProducts(root = document) {
  const nodes = root.querySelectorAll('[data-reveal]');
  if (!('IntersectionObserver' in window) ||
      matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('aw-enter');
      observer.unobserve(entry.target);
    }
  }, {threshold: 0});
  nodes.forEach(node => observer.observe(node));
  return () => observer.disconnect();
}
revealProducts();

/* A single pointer sample per frame, limited to the active control. */
const awPointer = matchMedia('(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)')
let awFrame = 0, awTarget, awClientX
function awReset() {
  cancelAnimationFrame(awFrame)
  awFrame = 0
  awTarget?.style.removeProperty('--aw-x')
  awTarget = null
}
document.addEventListener('pointermove', event => {
  if (!awPointer.matches) return
  const target = event.target.closest?.('.aw-liquid,.aw-float[data-glass]:not([data-solid="true"])')
  if (target !== awTarget) awReset()
  if (!target) return
  awTarget = target
  awClientX = event.clientX
  if (!awFrame) awFrame = requestAnimationFrame(() => {
    awFrame = 0
    const rect = target.getBoundingClientRect()
    if (rect.width) target.style.setProperty('--aw-x', ((awClientX - rect.left) / rect.width * 100) + '%')
  })
}, {passive:true})
awPointer.addEventListener('change',awReset)
window.addEventListener('blur',awReset)
document.addEventListener('pointerleave',awReset)
