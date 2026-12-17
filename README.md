# Apple Design Skill

**[Open Overtone live](https://iambatuw.github.io/apple-design-skill/)** · [Example source](docs/) · [Scroll and glass recipe](skills/apple-web-design/references/overtone.md)

[![Overtone on desktop with blue AirPods Max 2, a floating navigation rail and five finish controls](examples/overtone/overview.jpg)](https://iambatuw.github.io/apple-design-skill/)

Build Apple.com-inspired product pages with an AI coding agent. **Apple Web Design** is based on a study of [Apple.com US](https://www.apple.com/) and the [AirPods 5 product page](https://www.apple.com/airpods-5/). It covers responsive storefronts, product storytelling, animation and accessible Liquid Glass-style controls.

[Skill instructions](skills/apple-web-design/SKILL.md) · [Measurements](skills/apple-web-design/references/apple-tr.md) · [Glass guide](skills/apple-web-design/references/glass.md) · [CSS](skills/apple-web-design/assets/web.css) · [Liquid Glass CSS](skills/apple-web-design/assets/liquid.css)


## Overtone in motion

Choose a finish and scroll to turn the headphones. The glass picker travels with the product. The next photograph opens to fill the viewport and the navigation switches to a dark tint. Try **Play soundscape** for a 24-second stereo demo, or **Closer look** for the product gallery.

| Side view | Sound | Design |
| --- | --- | --- |
| ![Side view and the moving glass dock](examples/overtone/angle.jpg) | ![Expanded listening scene with dark glass navigation](examples/overtone/sound.jpg) | ![Detail cards with glass zoom controls](examples/overtone/design.jpg) |

<details>
<summary>View the four mobile screenshots</summary>

| Overview | Side view | Sound | Design |
| --- | --- | --- | --- |
| ![Mobile overview](examples/overtone/mobile-overview.jpg) | ![Mobile side view](examples/overtone/mobile-angle.jpg) | ![Mobile audio player](examples/overtone/mobile-sound.jpg) | ![Mobile details](examples/overtone/mobile-design.jpg) |

</details>

Open [docs/index.html](docs/index.html) after downloading the repository. The example loads existing [AirPods Max 2 photography](https://www.apple.com/airpods-max/) from Apple servers and requires internet access. The screenshots above are local captures. **Buy** opens the Apple Store.

The [scroll controller](skills/apple-web-design/assets/story.js) and [scene styles](skills/apple-web-design/assets/story.css) support reverse scrolling, compact layouts and reduced motion. The [glass presets](skills/apple-web-design/assets/liquid.css) provide the rail, dock and lens surfaces used in the example.

## From Apple.com to an original storefront

| Reference | What we measured | What the skill includes |
| --- | --- | --- |
| [Apple.com](https://www.apple.com/) | Campaign playback, search transitions and gallery progress | [US motion study](skills/apple-web-design/references/apple-us-motion.md) |
| [AirPods 5](https://www.apple.com/airpods-5/) | Adaptive local navigation, media chapters, compact glass controls and timing | [Gallery CSS](skills/apple-web-design/assets/gallery.css) and [playback logic](skills/apple-web-design/assets/gallery.js) |

## Liquid Glass

Use the [material guide](skills/apple-web-design/references/glass.md) to choose a floating navigation rail, a purchase dock or a compact lens for playback. The CSS supports light and dark surfaces, pointer highlights and solid fallbacks. Reference imagery comes from existing assets or links to source pages.

Open [Mira](examples/mira/index.html) locally and choose **Audio** to try the floating product navigation, pause button, purchase dock and highlight gallery. The demo reuses existing product artwork and fictional prices. For a smaller offline example, open [Coast Records](examples/index.html).

## Install

With the skills CLI, select the web skill by name.

```sh
npx skills add iambatuw/apple-design-skill --skill apple-web-design
```

For manual installation, copy the entire [apple-web-design](skills/apple-web-design) folder into your agent's skills directory. For Codex use `~/.codex/skills/apple-web-design/`. Start a fresh session. Agents that read Markdown directly can follow the SKILL.md file with its references and assets alongside it.

## Try it

> Use $apple-web-design to build an Overtone-style launch from my existing product photos. Keep the finish picker level as the product changes angle, expand the next photo on scroll and adapt the glass rail to the background.

> Use $apple-web-design to build a launch page for my speakers. Use the existing photos, preserve checkout and check the glass header over both light and dark images.

> Use $apple-web-design to build an animated earbud launch with a floating glass navigation rail, a purchase dock and playback controls. Use the existing photography and test reduced transparency.

## Build and check a page

The [build playbook](skills/apple-web-design/references/build-playbook.md) covers image positioning, localized labels, product variants, interaction states and integration with React, Next.js, Vue and Nuxt.

With Playwright and Chromium available in the current project, run the optional [layout check](skills/apple-web-design/references/render-checks.md) from this repository. Use a new folder for each run.

~~~sh
node skills/apple-web-design/scripts/check-layout.cjs docs/index.html ./review-overtone
~~~

The tool records screenshots and a JSON report for 15 viewport and preference combinations, including short windows and reduced motion. Check actual navigation, contrast, media controls and keyboard behavior separately.

## What the agent learns

- Change the navigation at 833 px while keeping two product columns down to 735 px.
- Preserve the focal point with separate artwork crops and make room for localized text.
- Keep controls crisp over a filtered backdrop and fall back to a solid surface for reduced transparency.
- Verify the rendered page at phone, tablet and desktop sizes, including keyboard and zoom checks.

The [field notes](skills/apple-web-design/references/apple-tr.md) distinguish observed values from design choices. CSS approximates the material visually. Native Liquid Glass includes additional optical behavior.

Independent project, unaffiliated with Apple. Apple product imagery belongs to Apple. Use artwork you have permission to publish in your own projects.
