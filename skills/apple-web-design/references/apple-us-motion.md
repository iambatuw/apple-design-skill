# Apple.com and AirPods 5 · web motion study

Reference pages: [Apple US](https://www.apple.com/), [AirPods 5](https://www.apple.com/airpods-5/), [Apple’s regional storefront](https://www.apple.com/tr/). Sampled on 17 December 2026 in Windows Chrome. This is independent research on the public web pages. Campaign content, playback and theme vary by viewport and browser.

## Select the right page model

Use the US or regional homepage for a storefront with multiple destinations. Open the [layout study](apple-tr.md) for dimensions. Use the AirPods pattern for a product story with a single purchase path. For a multi-page store, link the appropriate product CTA to that story. Keep the two page rhythms distinct.

## Measurements and their limits

Sampled the US pages across the scroll range at 1440 × 900, inspected the AirPods chapters at 1440 × 860 and 390 × 860, and compared initial playback under reduced motion. Used computed styles, video state, browser animation timings, gallery controls and screenshots. Timings below refer to the measured property only. They cannot describe every JavaScript frame, campaign variant, hardware capability, Safari-specific effect or linked film. Narrow desktop Chrome selected a different enhancement path. Treat it as a compact layout sample.

| Surface | Observation | Implementation decision |
| --- | --- | --- |
| US global bar | Fixed, white .8, saturate(1.8) blur(20px) | One steady frosted strip above the catalog |
| US navigation search | Fade-and-slide animation on results, 320 ms | Keep the field ready immediately. Animate the result group once |
| US lead and promo | Two video elements, lead played a 5 s non-looping campaign clip | Give a seasonal moment a clear ending. Keep product CTA available throughout |
| US entertainment | Translated horizontal track, 4160 ms linear dot progress, playback control | Keep clipped neighbors as a drag cue and synchronize progress to selection |
| AirPods local nav | Wrapper transform 230 ms, title and background color 240 ms. Light rgb(250 250 252 / .8) and dark rgb(22 22 23 / .8) with saturate(1.8) blur(20px) | Use a sticky product rail. Switch contrast as a section crosses the rail. Avoid filtering its text |
| AirPods intro | Viewport-height opening, 6.4 s looping video in this run, lower-left type and purchase action, pause button. Video initially paused with reduced motion | Use an original short film or subject-specific motion over a poster. Keep the lower text region quiet |
| Highlight controls | 56 px backgrounds, rgb(232 232 237 / .7) and blur(7px). Control opacity and transform 400 ms cubic-bezier(.3,2,.5,1) | Give the small controls a single restrained overshoot. Keep media stationary during control arrival |
| Highlight clock | 6250 ms linear progress. Four video elements among the cards | Drive advancement from the progress clock. Freeze it on pause, hidden tab, modal or viewport exit |
| Detail gallery | Close-up cards, previous/next, replayable gesture demo. Sampled arrow color, fill and background transitions 100 ms | Separate hover feedback from slide travel. A 100 ms hover is not the gallery speed |

## AirPods chapter map

The sampled page exposed 13 section elements including a wrapper around four chapters. Heights below are approximate CSS pixels at 1440 × 860. Child heights overlap their parent.

1. **Welcome (860)**. A full-width lifestyle scene gives the product scale. Keep purchase visible when playback stops.
2. **Highlights (1170)**. A large rounded media frame, short captions, film link, progress dots and a separate play/pause control. Carry the user’s pause choice across viewport changes.
3. **Bento gallery (1157)**. Light close-up product views, small supporting captions and directional controls. Show each physical gesture in isolation.
4. **Product stories (9515 including children)**. Alternating chapter colors drive local navigation contrast. Do not pin the entire page or intercept wheel scrolling.
   - **Noise cancellation (1763)**. Blue lifestyle field resolves into a light explanation. Use the shift in visual density to reinforce the change in sound.
   - **Audio experience (3092)**. Dark chapter with purple concentric light, centered explanation and navigable panels. Separate high-contrast controls from the illustration.
   - **Everyday interactions (2554)**. Pairing animation with a phone and case, playback control, then a horizontal feature rail. A clip of about 8 s was sampled while scrolling.
   - **Charging (1946)**. Green field transitions to a light section with an isolated case and large numeric comparisons. Keep numbers readable without animation.
5. **Shopping cards (772)**. Supplemental details use explicit expansion controls and horizontal navigation. Preserve the opener on close.
6. **Comparison (2471)**. Dense product facts and buy paths. Favor aligned rows over motion.
7. **Environment (590)**. Expandable cards. Keep additional evidence available by keyboard.
8. **Values (640)**. Horizontal navigation for supporting content. Hide unnecessary arrows if the whole row fits.
9. **Index (680)**. Grouped destinations end the product story. Keep the end of the page stable.

## Reuse the pattern

Use [gallery.css](../assets/gallery.css) after web.css, add [liquid.css](../assets/liquid.css) last for enhanced glass, and load [gallery.js](../assets/gallery.js) after creating the markup. Place two to four sibling articles with data-slide inside .aw-highlights. Set a responsive height or aspect ratio on the frame. Add this as the last child for two slides, localized for the site:

```html
<div class="aw-controls">
  <button class="aw-float" data-glass="lens" data-play data-start="Play" data-stop="Pause"></button>
  <div class="aw-float" data-glass="lens">
    <button data-dot aria-label="Noise cancellation"><span><i></i></span></button>
    <button data-dot aria-label="Comfort"><span><i></i></span></button>
  </div>
</div>
```

Call `const dispose = mountHighlights(frame, 6250)` with the gallery element and call `dispose()` on unmount. Use one labeled button per slide. Manual dot selection, arrow keys and swipes pause rotation. Autoplay begins only after 35% visibility and respects reduced motion. Keep the frame short enough to reach the visibility threshold. Use a scrollable rail or additional compact layout for larger sets. If adding video, explicitly synchronize media play/pause with data-running and the active slide and handle autoplay refusal.

The CSS crossfade, 35% threshold and manual pause behavior are engineering choices. The included web demo uses original artwork, animated sound rings and a charging indicator. It does not contain Apple video or a native Liquid Glass renderer.
