# Overtone scroll and glass recipe

[Live demo](https://iambatuw.github.io/apple-design-skill/) · [Working markup and styles](https://github.com/iambatuw/apple-design-skill/tree/main/docs) · [Eight reference frames](https://github.com/iambatuw/apple-design-skill/tree/main/examples/overtone)

Use a pinned scene when a second viewpoint explains a product feature. Keep checkout and short catalogs in ordinary flow. The following values are creative choices from Overtone.

## Mount the story

Copy [web.css](../assets/web.css), [liquid.css](../assets/liquid.css), [story.css](../assets/story.css), [motion.js](../assets/motion.js) and [story.js](../assets/story.js) into the target project. Load styles in that order. Defer the scripts and initialize once after rendering the product. The host owns layout, artwork, copy and controls.

~~~js
const dispose = mountProductStory(document.querySelector('main'), {
  rail: document.querySelector('[data-story-rail]'),
  onFrame({mediaVisible}) {
    if (!mediaVisible) document.querySelector('audio')?.pause()
  }
})
~~~

Call dispose() on unmount. The helper observes viewport and chapter sizes, batches scroll events into animation frames and restores previous CSS variables on cleanup. Use window scrolling. An overflow container surrounding a sticky scene can change its scroll reference.

## Map the elements

Assign each role below with data-aw, for example `<section data-aw="hero">`. The hero and frame are required. Leave out unused optional nodes.

| Parent | Children | Layout |
| --- | --- | --- |
| main | hero, film, details | Three consecutive sections |
| hero | pin | A sticky viewport inside 214svh, or 205svh on compact screens |
| first pin | parallax, frame | Decorative layer behind a centered, positioned frame, about 84% wide and 100% tall |
| frame | copy, product, picker, second, cue | Copy at left, secondary explanation at right. Center the product and picker at 74% of the frame with transform: translateX(-50%) |
| product | shadow, turn | Reserve an aspect ratio and give both layers the same center |
| turn | front, side | Absolute overlapping angles in the same bounds. Use matching cutouts at the same effective scale |
| film | pin | Second sticky viewport inside 178svh |
| second pin | photo, caption | Full-size photo wrapper containing an img with object-fit:cover. Place the caption outside the mask |
| details | card on each item | Allow horizontal scrolling independently of the vertical reveal |

At 790px and below, center product and picker at 50%, stack the two copy states at the top and leave room for the dock below. The controller owns translate on the moving layers. Use transform for static centering on their parent or the elements themselves. Keep the picker outside the rotating layer.

## Tune the sequence

1. Fade the first copy before the object crosses the center. The front and side crossfade from 27% to 72% of eased progress. The caption enters from 57% to 92%. The turn runs from −14 to +10 degrees. With a single view, omit the side layer. For rigid geometry use a real image sequence or remove the scaleX approximation.
2. Give the fixed header class aw-bar and attributes data-glass="rail", data-floating and data-story-rail. Set data-rail-tone="dark" on dark sections. Tint switches when the bar midpoint crosses a section boundary. Keep the menu's open class on the rail while expanded. Verify button contrast in both themes.
3. Pair aw-float with data-glass="dock" on the finish picker. The dock follows the product across 49% of the desktop frame while its text stays level. Compact layouts shift the product down 34px instead. Use data-glass="lens" for individual inspection, close and gallery controls.
4. The second image opens from a 9% inset and 55px corners to full bleed while scale drops from 1.28 to 1. Keep the subject clear of the caption. Use mediaVisible to stop playback outside the scene. Start audio only on request.
5. Detail cards rise up to 105px with staggered starts. Provide keyboard navigation and keep essential actions outside hidden captions.

## Verify

Scrub forward, reverse, resize and reload at a deep link. Compare the initial view, completed turn, open photograph and detail row. Check that hidden copy cannot receive focus. Test solid glass separately from reduced motion. With reduced motion or a viewport height of 620px or less the pins release. Keep a definite height on the hero pin when its frame uses a percentage height and absolutely positioned children. A minimum height alone can collapse the frame. Set --aw-min-height on the pin for short layouts. Keep secondary facts and alternate angles accessible elsewhere, such as the detail row and gallery.
