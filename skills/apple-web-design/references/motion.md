# Motion for a product storefront

For reversible scroll progress, a two-angle turn or a photograph that expands as the visitor scrolls, use the [Overtone controller and scene map](overtone.md). The entrance observer below is for one-time reveals.

Choose motion according to what changed. A fresh product entering the viewport, an opened detail panel and a selected camera angle are different events. Keep the page usable in its final state without animation. These timings are starting points for the web.

| Event | Effect | Constraints |
| --- | --- | --- |
| First stage | Let the photo settle by 18px over 580ms with cubic-bezier(.2,.75,.2,1) | Show title and actions immediately. Never delay loading the hero |
| Scroll | Reveal each new visual once on entry | Keep the outer stage stationary. Observe the child and unobserve on entry |
| Glass button | Follow a fine pointer with a small radial highlight and compress to .965 on press | Leave the outer hit area and label readable. No pointer tracking for touch |
| Detail sheet | Enter the inner panel over 280ms with a small vertical offset | Open the dialog and place focus synchronously. Escape works even mid-animation |
| Product inspection | Move between measured focal points over 450–550ms | Clip only the image, keep controls fixed, support previous/next and arrow keys |
| Color change | Crossfade matching photographs for 180–240ms after decode | Maintain framing and intrinsic dimensions, announce the selected color |

## Starter

Copy web.css and [motion.css](../assets/motion.css) in that order, followed by [liquid.css](../assets/liquid.css). Load [motion.js](../assets/motion.js) once, after the product markup. For a static page, use defer. Example:

```html
<div data-reveal><img src="product.webp" width="920" height="660" alt="Blue speaker"></div>
<button type="button" class="aw-float" data-glass="lens" aria-haspopup="dialog">Take a closer look</button>
```

Wire the button to a working detail dialog. Position the outer wrapper separately so the entry transform cannot override centering. The script auto-observes initial static content. In an SPA adapt it to mount and cleanup, call revealProducts(routeElement) after rendering new items, use the returned disconnect function on unmount and register the delegated pointer listener only once.

## Quality checks

- Turn on reduced motion before loading. Content and selection changes must appear immediately. Disable smooth scrolling and pointer tracking. With reduced transparency use the solid plate even when hovered.
- When scripting a carousel, give users previous, next and pause controls. Stop autoplay on interaction, page hide and when out of view. Never require motion to understand the offer.
- Avoid per-frame changes to dimensions, positioning or blur strength. Keep pointer-driven paint on the small control. Check quick reversals, a long label, slow loading and focus restoration.
- If the brief asks for visible motion, implement and exercise it. Report the actual trigger, the observed effect and untested devices.
