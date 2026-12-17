# Apple’s regional storefront · homepage field notes

[apple.com/tr](https://www.apple.com/tr/) · 17 December 2026 · regional locale, desktop Chrome on Windows, CSS pixels. These are observations from a changing campaign. Mobile figures come from resized viewports. Native Safari rendering, device touch behavior and other country stores may differ.

## Page anatomy

The fixed global bar reserves its own height above the lead. A brand mark, ten category destinations, search and bag occupy a centered rail. Compact navigation keeps the mark and utility actions and adds a menu trigger. The main page spans the viewport independently of the rail.

| Order | Observed composition | Transferable decision |
| --- | --- | --- |
| 1 · iPhone family | Pale stage, centered copy, two actions, two devices below | Make scale and overlap explain the range |
| 2 · seasonal gifts | Moving mosaic, warm contrasting copy panel, one action, playback control | Keep text on a stable field during motion |
| 3 · AirPods Pro 3 | Large separated silhouettes on pale gray | Return to a calm composition after dense color |
| 4 · iPad / Watch | Product fan below copy vs black field with paired watches between title and actions | Pair different values and visual weights |
| 5 · MacBook Neo / iPad mini | Hand-supported horizontal laptop vs diagonal tablet | Use physical scale and orientation to vary rhythm |
| 6 · MacBook Air / AirPods Max | Pale blue open profile vs layered colorways above bottom copy | Let silhouette choose the copy position |
| End | Footnote, five link columns, store help, region, copyright and policies | Separate qualifications from sales copy, collapse link groups on phones |

At 1440 × 900 the first tile starts at y=44, the next at 748. Promotions start at 2156. Two 702-wide panels sit between 12-wide margins and a 12-wide gap. Footer begins at 3932. At 390 × 844 the second story begins at 560, promotions at 1584 and footer at 4656. The next story peeks into view naturally. Avoid forcing every stage to 100vh.

## Measurements

Values describe the first lead and first promotion. Type is size / line height. Samples also covered widths 1069, 1068, 1024, 834, 833, 735 and 734.

| Property | 1440 × 900 | 1024 × 768 | 390 × 844 |
| --- | ---: | ---: | ---: |
| Bar height | 44 | 44 | 48 |
| Lead height / top inset | 692 / 56 | 650 / 61 | 500 / 39 |
| Title, weight 600 | 56 / 60 | 48 / 52 | 32 / 36 |
| Title tracking in em | −.005 | −.002 | .002 |
| Supporting line, weight 400 | 28 / 32 | 24 / 28 | 19 / 23 |
| Gap after title / after support | 6 / 17 | 4 / 16 | 4 / 11 |
| CTA type | 17 / 20 | 17 / 20 | 14 / 18 |
| CTA height / gap | 44 / 18 | 44 / 18 | 36 / 14 |
| Rendered image plane | 3008 × 692 | 1068 × 650 | 734 × 500 |
| Promo columns | 2 | 2 | 1 |
| Promo height / top inset | 580 / 53 | 490 / 44 | 500 / 39 |
| Promo title | 40 / 44 | 32 / 36 | 32 / 36 |
| Promo support | 21 / 25 | 19 / 23 | 19 / 23 |

At 1280 × 720 the lead shrinks to 580 with a 48 top inset and retains 56 type. Width alone cannot predict the lead height. The starter uses a short-screen approximation and minimum heights so more copy can expand the field.

- **1068 and down** switches lead and promotion scales. **833 and down** changes navigation independently. **734 and down** stacks promotions and removes outer gutters. Preserve 12 vertical gaps. Test 735 with the real labels before accepting two columns.
- Desktop navigation and footer share a 1024 outer rail with 22 padding on each side, leaving 980. Desktop menu text is 12/12 regular with −.01em tracking. Compact menu labels measured 28/28 semibold. Footer text is 12/16 with 16 side padding on phones. Prefer larger text when density permits.
- Ground #f5f5f7, ink #1d1d1f, seams #fff, inverse field #000, inverse text #f5f5f7. Primary #0071e3 with white text. Secondary #0066cc on transparent with a thin outline. Large action padding 11 × 21, small 8 × 15 plus border. The starter increases touch height to 44 and uses a darker blue for legibility.
- The 390 lead crops 172 from **each** edge of a 734-wide image. At 1440 it crops 784 per side. This works because the source includes deliberate negative space. Applying cover blindly to tightly framed art cuts off the product.

## Production adaptations

Use picture sources for narrow, medium and wide crops, then srcset density variants within each. Match the fallback color to the edge pixels. With a centered 734 canvas keep critical detail inside the middle 320 for a 320 phone. If this fails, supply a tighter composition at a smaller subject scale. Check the gap between the last wrapped CTA and the first visible product pixel.

Use labels such as “Explore”, “Compare models” and “Buy” for working destinations. Test “View all available options” beside a short action. Wrap the row before reducing type. Give the footer real legal and regional destinations only. Use native details/summary for compact groups or a disclosure button with synchronized expanded state.

To refresh the snapshot, record locale, date, viewport and zoom. Wait for fonts, scroll to load art, return to the top and inspect computed rectangles, line heights, image currentSrc and the nav backdrop including pseudo-elements. Repeat around each boundary. Keep observations separate from accessibility adaptations.
