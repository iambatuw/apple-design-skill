# From a brief to a working page

## Choose the page before choosing effects

| Brief | First viewport | Next useful decision | Avoid |
| --- | --- | --- | --- |
| Multiple product families | Slim rail, flagship, category entry | Pair a secondary launch with a contrasting product | Eight equally weighted cards above the fold |
| Single device | Product at recognizable scale, one benefit and one next action | Show the mechanism, then compare real configurations | Invented specifications to fill a grid |
| Software or subscription | Legible screenshot showing the actual workflow | Show a short task, outcome and available plans | Decorative hardware hiding the UI |
| Existing business site | Keep its brand, destinations and primary conversion | Change only the requested page or component | Replacing working commerce with a mock cart |
| Glass-only request | Identify what moves behind the specific surface | Verify readability during motion | Introducing a new information architecture |

For an open-ended build, write a short internal outline for each section with a user question, the evidence, the image focal point and the action. Remove sections that repeat a question. For a screenshot match, first compare the rail height, title baseline, CTA bounds, first product pixel and next section edge at the same viewport. Compare again after real assets decode. Do not shift the entire page to correct one bad crop.

## Art direction and responsive geometry

Use this calculation before cropping. For an image of intrinsic size W × H filling a box w × h with cover, scale by max(w/W,h/H). If the horizontal focal point is fraction f of the image and object-position is p, its rendered x coordinate is f × W × scale − p × (W × scale − w). Repeat vertically. With p = f, the subject stays at the same fraction of the frame. If the subject collides with text, change the crop or copy region.

Example: an earbud at 62% across a 1672 × 941 portrait campaign photograph in a 390 × 844 viewport lands at about 242 px with 62% horizontal positioning. A centered crop would push it to about 375 px. Check the face and product together. The calculation only locates a point.

- For transparent products use contain or an in-flow image. Keep each finish at the same apparent scale. For lifestyle campaigns, use a separate mobile crop when the subject and quiet text area cannot both fit.
- Give the image dimensions or an aspect ratio before it loads. Use the first meaningful picture as the priority candidate. Avoid preloading multiple competing hero variants. Use an actual image for informative art, decorative backgrounds only when adjacent text carries the meaning.
- Start with one dominant contrast per screen. At thumbnail size the product silhouette and the primary action should still read. If the design relies on a caption to identify the object, recrop it.
- Fit long localized names at 320 px, including a two-line heading and two uneven buttons. Turn fixed heights into minimum heights before reducing type. Scope icon-button widths to the utility group. A global nav button rule once forced a purchase label into a 44 px circle.
- Use the most specific truthful verb. “Learn more” opens details, “Compare” opens a comparison, “Add to bag” creates a line item and “Buy” begins purchase. Use Intl.NumberFormat with the shop's currency and locale. Do not recalculate authoritative prices on the client.

## Make interactions explicit

| Event | Expected result | Check failure or reverse path |
| --- | --- | --- |
| Open search | One active surface, input ready, current query preserved on return | Clear, no results, slow responses arriving out of order, Escape and focus return |
| Change finish | Update art, readable finish name, selected state, availability and price together | Ignore late image responses. Preserve selection if decode fails and offer retry |
| Open detail route | Meaningful URL, new title and heading, working deep link | Reload, Back, retained filters and original scroll position |
| Add configuration | Stable variant ID, quantity, server price and visible confirmation | Disable duplicate submission while pending, recover from stock errors |
| Open menu at narrow width | Visible close action, appropriate focus management and scroll containment | Rotate or resize to desktop with menu open |
| Play a gallery | Selected slide, progress, caption and playback agree | Pause, select manually, switch tabs, open a modal, return, change reduced motion |

For a one-page prototype, indicate fictional data and stop before a real transaction. For a production integration keep existing routes, state contracts and error handling. A button without a working destination should be removed or replaced with the actual supported action.

## Integrate without fighting the stack

**Static HTML.** Keep core headings and actions readable before JS. Load interactive enhancements once after the markup. Scope selectors and avoid duplicate IDs when adding a second gallery.

**React or Next.js.** Keep the static product copy in server-rendered markup when available. Isolate interactive widgets behind a client boundary. Initialize observers after hydration, return their cleanup function from the effect and retest a development remount. Avoid accessing window at module evaluation on the server. Pass a stable element ref to each gallery.

**Vue or Nuxt.** Bind a ref to each frame. Mount observers when the DOM is ready and dispose on unmount or deactivation. When keyed variants change, reset only their own media, keeping keyboard focus on the selecting control.

**Tailwind or an existing design system.** Map surface, ink, accent and spacing roles to project tokens. Keep fallback materials and preference overrides together in a scoped component. Verify computed styles after resets. Avoid importing the entire starter over existing global CSS.

## Scroll and media

Use sticky positioning only for a chapter where the same subject needs a sequence of explanations. Let normal scrolling enter and exit. Derive a bounded progress fraction from the chapter, e.g. clamp(−rect.top / max(1, rect.height − viewportHeight), 0, 1). Measure on resize and use one animation frame per scroll update. Never consume wheel or touch just to force progression.

Switch to an ordinary stacked sequence for reduced motion, very short viewports or where the CTA would be trapped below the fold. With video, reserve space for a poster, keep audio user-initiated, handle play rejection and offer captions for speech. If a sequence is expensive, prefer a few meaningful keyframes. Keep the controls out of the transformed media container.
