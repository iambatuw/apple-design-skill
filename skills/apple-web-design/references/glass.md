# Frosted navigation and Liquid Glass

For a working example with an adaptive rail, a moving finish picker and glass gallery controls, follow [Overtone](overtone.md). Use the section tones and separate transform layers described there.

[Apple’s regional storefront](https://www.apple.com/tr/) uses a restrained fixed bar. In Chrome the desktop bar measured white at .8 alpha with saturate(1.8) blur(20px). At 390 the bar itself reported transparent with the same filter. Other layers affect the final color. Inspect the composite before choosing a mobile tint.

[Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/) and [Materials](https://developer.apple.com/design/human-interface-guidelines/materials) describe a native material for navigation and controls above content. CSS backdrop filtering approximates part of that behavior. It does not reproduce optical refraction, dynamic lighting or automatic contrast adaptation.

## Build a visible glass system

Load [web.css](../assets/web.css), optional [motion.css](../assets/motion.css) and [gallery.css](../assets/gallery.css), then [liquid.css](../assets/liquid.css) last. Include [motion.js](../assets/motion.js) once for pointer response. Copy the shared assets into the target project. The enhanced presets below are design choices. The measured Apple.com values appear separately below.

| Preset | Apply to | Blur | Placement |
| --- | --- | ---: | --- |
| rail | Global or local navigation | 24px | Over scrolling content. Add data-floating for a detached rounded rail |
| dock | Price and purchase group, model or finish picker, zoom controls | 22px | At the edge of the subject, with artwork visible behind the whole group |
| lens | Close, play, pause, pagination or inspection button | 11px | Over a textured area, away from the subject's focal point |

~~~html
<nav class="aw-bar" data-glass="rail" data-floating aria-label="Product">
  <div class="aw-rail">
    <a href="#overview">Overview</a>
    <a href="#specs">Specifications</a>
  </div>
</nav>
<div class="aw-float" data-glass="dock">
  <span>From $199</span>
  <a class="aw-cta" href="#options">Choose a finish</a>
</div>
<button type="button" class="aw-float" data-glass="lens" aria-controls="film">Pause</button>
~~~

Use only controls that have real destinations or handlers. Provide the referenced sections, bind the last button to the media and update its name when playback stops. Style the dock's spacing and the button's hit area in the host component. Use a single filtered parent per group. Keep primary actions solid. The newer data-glass controls replace the older aw-liquid modifier.

### Tune the optical cues

1. **Transmission.** Start with the enhanced light tint at .56 alpha or data-tone="dark" at .66. Place one edge across a color boundary and scroll. If the surface stays flat, inspect opaque ancestors and backdrop isolation before adjusting the tint. Raising opacity can be the correct fix for contrast.
2. **Shape.** Give circles equal width and height. Keep the outer radius concentric with an inset button by adding the inner gap to the button radius. Maintain about 8–12px between separate control groups to prevent overlapping rims.
3. **Edge light.** Keep a brighter inset on top and a softer reflection below. The highlight follows a fine pointer through --aw-x. It must never carry information. Test the resting appearance on touch hardware. Animate the small control only.
4. **Contrast.** Change the local bar tone on chapter boundaries with an observer. Avoid sampling individual pixels each frame. For variable footage, use data-solid="true" if the worst frame fails. Keep popovers stable while users read.
5. **Proof.** Inspect the opening, half scroll, pointer press and reduced-transparency states. Record which surface receives the backdrop filter. Verify that foreground glyphs remain sharp and high contrast, the focus ring is visible and the animated background can be paused.

Use existing approved photography or links to original reference pages. Never manufacture reference screenshots. The browser implementation approximates surface tint, edge light and depth. It does not claim native lens refraction.

## Choose the surface

| Situation | Starting treatment |
| --- | --- |
| Global web header | One full-width, flat, sticky frost layer, light tint, no drop shadow |
| Floating media controls | One shared capsule over the media with a thin interior highlight, quiet shadow and solid icons |
| Expanded menu or search | Opaque surface for dense reading. Disable frost in the open state |
| Product, article, price or form | Solid field or a quiet image region. Keep purchase controls distinct |
| Unpredictable video | Stronger tint or solid plate. A transparent control needs a consistently readable backdrop |

For a product launch, see the [AirPods 5 measurements](apple-us-motion.md) before styling controls. Try 20px blur and .8 tint for the local bar. For a small playback group, start with the measured 7px blur and .7 pale neutral tint. Choose an opaque fallback if the composite cannot hold contrast. Never apply the 20px header preset automatically to every control.

## Implement

Use [web.css](../assets/web.css). Put aw-bar on a direct child of the scroll container and aw-rail inside. For a detached control group use aw-float instead. Add data-tone="dark" to either for dark chrome. Set data-solid="true" on that surface while expanded or when the user opts out. The code keeps a solid base for unsupported engines.

- Background alpha mixes the layer. Element opacity fades its children. filter: blur() blurs the foreground. backdrop-filter samples behind it. Keep the text and icons in the foreground.
- If blur seems invisible, first scroll a sharp contrasting edge under the bar. Check for an opaque intervening wrapper, an ancestor filter, mask, opacity or isolation of the backdrop. Check ancestor overflow when sticky positioning fails.
- Tune tint before radius. Blur removes detail but cannot rescue white text over white. Check the darkest and lightest frames separately. For unstable contrast increase opacity or switch to solid. Avoid nested filters and animated blur radii. Limit the filtered area and profile scroll on a slower device.
- For an explicitly liquid feel, use a restrained upper rim and a pressed fill on the control, with a short color transition. Keep labels still and geometry stable. Avoid specular sweeps across text. Favor the flat bar for homepage fidelity.

## Interaction contract

Use a single active panel. Opening search closes the menu. Trigger with real buttons, aria-controls and aria-expanded. Desktop flyouts must work by keyboard and click even if hover is supported. Keep the pointer path continuous. Move focus to the search input on open. Escape closes and restores focus. Close on outside activation without swallowing the destination click.

For a modal mobile sheet use dialog.showModal(), a visible close control, scroll containment and focus restoration. Reset open state and scroll locks when crossing back to desktop. A simple disclosure can stay in document flow without a focus trap. Keep search results, empty state and bag count connected to real data or omit those tools.

Test keyboard focus over both backgrounds, reduced transparency, increased contrast, forced colors and reduced motion. Provide an explicit solid variant since browser support for preferences varies. Compare the final composited pixels behind text, not just two CSS variables. See [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).
