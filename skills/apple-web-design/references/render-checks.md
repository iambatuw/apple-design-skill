# Review a rendered build

## Optional local check

Use the project's existing Playwright installation and Chromium. The checker resolves playwright, @playwright/test or playwright-core from the current project. When only an installed Chrome is available set AW_CHANNEL=chrome in the environment. Use the existing preview server for framework routes. The output directory must be new and its parent must exist.

```sh
node /path/to/apple-web-design/scripts/check-layout.cjs http://localhost:3000/ ./review-home
node /path/to/apple-web-design/scripts/check-layout.cjs "examples/mira/index.html#buds" ./review-buds
```

The second example assumes the repository root as working directory. Supply a local path or loopback HTTP URL, never a production checkout. Use a separate directory per route. Keep screenshots out of commits unless requested. If dependencies are unavailable, use the environment's existing browser workflow and inspect the same states manually.

The script creates fresh Chromium contexts for 320, 390, 734, 735, 833, 834, 1068, 1069, 1280 and 1440 px plus short windows at 1369 × 374, 1280 × 620 and 1280 × 621. It tests reduced motion and transparency at 390 × 844 and 1520 × 780. It writes report.json and selected full-page captures. For pinned product scenes, it also checks for a collapsed frame, vertical clipping and header overlap. A nonzero exit signals a finding or setup failure. Investigate each item. Some applications intentionally use different heading structures.

The checks cover document overflow, visible h1 count, basic image markup and failures, some clipped controls, uncaught page exceptions, and reduced-preference behavior of the starter classes. They cannot prove image quality, text contrast, screen reader behavior, full media playback, real touch interactions or checkout correctness. A full-page screenshot does not trigger every lazy-loaded section. Scroll through manually before signing off.

## Manual review order

1. **First paint and settled state.** Check the hero before media loads, just after fonts settle and with missing media. Keep purchase links stable. Inspect both edges of every product image and the transition to the next section.
2. **Movement.** Scroll slowly, reverse mid-transition, then jump to the bottom. Test an actual pause longer than a full cycle and resume from the same fraction. Move focus through the gallery. Hidden controls must stay out of the tab order.
3. **Material.** Scroll a pale patch, dark edge and detailed photo under the same bar. Compare the rendered surface behind the glyphs with foreground text. Normal text should meet 4.5:1, large text 3:1 and meaningful boundaries 3:1. If it fails, increase tint density before increasing blur. Disable backdrop filtering and repeat.
4. **Real content.** Test a long name, unsupported query, unavailable combination, empty cart and one successful demo path. Inspect labels at browser zoom 200%. Device pixel ratio emulation alone does not test zoom.
5. **Recovery.** Confirm Back, refresh, Escape, focus return and orientation changes. Use real Safari or a touch device when available and identify emulations honestly.

Record route, viewport, action, visible result and any limitation. For a defect, note the responsible component, fix the narrowest applicable rule and rerun that state plus the neighboring breakpoint. A screenshot alone cannot demonstrate a working control.
