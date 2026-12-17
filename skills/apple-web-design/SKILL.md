---
name: apple-web-design
description: Build or redesign Apple.com-inspired product websites, launch pages and storefronts with responsive product photography, precise typography and accessible Liquid Glass-style navigation, motion and interactive product reveals. Use for Apple.com US, AirPods-style animated product storytelling, Liquid Glass interfaces, frosted web navigation or Apple-style landing page requests. For web UI, not native app reviews.
---

# Apple Web Design

Implement the page in the user's stack. For a design critique, return findings and proposed fixes instead. Answer and write interface copy in the requested language. Preserve the brand, working routes, commerce flows and analytics.

## Select a workflow

Treat the brief as a request for a usable result. Work directly in the target framework, keep edits proportional to the task and load only the relevant guides.

| Request | Read first | Deliver |
| --- | --- | --- |
| Overtone-style launch, sticky chapters or scroll-linked product turns | [Overtone implementation](references/overtone.md) | Reversible product motion, a level glass picker and adaptive navigation with a static fallback |
| New storefront or redesign | [Build playbook](references/build-playbook.md) and [layout measurements](references/apple-tr.md) | A working browsing path from first impression to the requested destination |
| Animated launch or AirPods-like story | [Motion study](references/apple-us-motion.md) and [motion recipes](references/motion.md) | A product-specific opening, a meaningful interaction and a stable purchase path |
| Glass, navigation, search or sheet | [Material guide](references/glass.md) | One surface with working open, close, focus and fallback states |
| Existing UI critique or debugging | [Rendered checks](references/render-checks.md) | Reproducible findings, ranked by task impact, with concrete fixes in the existing stack |

For a component-only brief keep unrelated sections unchanged. For a complete site map every visible destination to a working route, an intentional dialog or a real external link. Match the project language, currency, browser support and asset pipeline. Separate measured reference values from defaults and project-specific choices.

## Start with the product

1. Inspect the app shell, fonts, assets and destinations. Pick one lead product, one concrete reason to care and the most useful next action. Use real claims. If the brief is sparse, build a coherent concept with original imagery and disclose any sample data. Never imply Apple affiliation.
2. For Apple.com homepages, AirPods-style launches, media galleries and adaptive materials, read [the Apple US and AirPods 5 motion study](references/apple-us-motion.md). For a regional Apple homepage, read [the measurements and module map](references/apple-tr.md). For glass, sticky navigation, search or mobile menus, read [the material and interaction guide](references/glass.md). Use [the optional CSS](assets/web.css) as a starting point. Copy needed rules into the project so deployment never depends on a local skill directory.
3. Decide the crop **before** placing text. Mark the subject's silhouette and the quiet area in each crop. Use existing approved imagery. For visual references link to the original pages or use provided photos. Do not generate new reference images. If artwork is missing, preserve the intended dimensions and report the missing asset. Avoid empty device frames, placeholder gradients, copied campaign assets and remote Apple font dependencies.

## Compose the page

- Default to a slim global bar followed immediately by a full-width product stage. Center the name, a short benefit and one or two actions. Give the object more space than the copy. For an existing site adapt this hierarchy to its actual information architecture.
- Use broad, square-edged fields separated by thin white seams. Follow a major launch with a change of scale, color or composition. Move the copy below the subject when the upper edge is busy. Pair secondary stories in a grid, then close with terms and grouped links. Omit sections without distinct content. A single product may need a detail shot and comparison instead of a catalog.
- Keep the primary action solid, secondary outlined. Use links for navigation and buttons for state changes. Distinguish repeated link names for assistive technology. Keep a single descriptive h1, logical headings and DOM reading order. Never nest a button inside a linked tile.
- Set system-ui or the brand face with optical sizing, semibold display type and regular supporting copy. Balance headings, allow localized line wraps, keep model suffixes with names where space permits. Set the document language to the content language. Avoid forced uppercase, invented superlatives, redundant badges and extra eyebrow labels.
- Keep glass on floating controls. Preserve crisp text, solid product stages and unobstructed photography. No blanket blur, glowing blobs or generic shadowed card grids.
- Prefer a separate responsive picture in normal flow for transparent product art. For campaign backgrounds use an isolated clipping layer, reserve copy space and switch source at the crop boundary. Set image dimensions, prioritize only the lead image and defer offscreen assets. Pause decorative motion offscreen and supply a static reduced-motion frame.

## Implement the important states

- Start with the actual lead asset, the longest localized CTA and the narrowest screen. Set aside a safe region for readable text. Use the [crop calculation](references/build-playbook.md#art-direction-and-responsive-geometry) when positioning a subject within cover art.
- Build the main path first. For example, follow the selected model from the product rail to a finish choice, a matching price and the correct cart item. Show the selected finish in text as well as color. Reuse the existing source of truth for stock, price and availability.
- Keep navigation and overlay state consistent. Escape closes the active layer, Back restores the previous route, and closing a panel returns focus to its opener when it still exists. When switching routes move focus to the page heading. Verify direct entry without visiting the homepage.
- For search or selection with asynchronous results, handle slow, empty and failed requests. Prevent late responses from replacing the latest selection. An unavailable variant needs an explanation and a reachable alternative.
- For React, Vue or a routed storefront, follow the [integration notes](references/build-playbook.md#integrate-without-fighting-the-stack). Keep the static content readable before mounting motion. Dispose observers, timers and listeners on route changes.

## Make Liquid Glass visible

For a full Apple-style build, use [liquid.css](assets/liquid.css) after the other styles and follow [the material recipes](references/glass.md). Give each useful control layer a distinct silhouette. Put a glass navigation rail above the first scene, a floating purchase or inspection dock near the product and compact lenses on gallery, pause, close and zoom controls when those actions exist. In a component-only request apply the appropriate material to that component.

Show the effect in the opening viewport. Place some color or product detail behind the surface. Verify a visible rim, transmitted backdrop color, a crisp label and an edge that softens when scrolled underneath. If the first frame reads like opaque gray plastic, change placement, tint and depth before adding blur. Use a moving highlight for fine pointers and press feedback for touch. Respect explicit requests for restrained styling.

## Add purposeful motion

For scroll-driven product stories, start with [story.js](assets/story.js) and [story.css](assets/story.css). Follow the [Overtone role map](references/overtone.md) to connect the product angles, finish picker, photo reveal and staggered cards. Keep the glass dock independent of product rotation. Use the rail midpoint to switch foreground contrast. Verify the opening, completed turn, full-bleed photo and reverse scroll on desktop and phone. Keep all essential facts reachable when motion is reduced.

When asked for animations, Liquid Glass or an interactive storefront, read [motion recipes](references/motion.md) and [glass](references/glass.md). Implement a visible, interruptible response on the relevant controls. For a full animated storefront, pair one entrance with a user-driven detail transition. Use [motion.css](assets/motion.css) and [motion.js](assets/motion.js) where useful. Preserve a complete static layout and solid alternatives. Match the interaction to the subject, such as moving between camera details on a phone or switching finishes on a speaker.

For timed galleries, use [gallery.css](assets/gallery.css) and [gallery.js](assets/gallery.js) with the markup in the motion study. Test automatic advance, manual selection, keyboard, pause and resume. Keep global navigation, local product navigation and compact playback controls visually distinct. Choose blur and tint by surface rather than applying one global filter.

## Verify the rendered result

Read [the browser checklist](references/render-checks.md). Where Playwright is available, run [check-layout.cjs](scripts/check-layout.cjs) against each changed local route with a fresh output folder. Review the screenshots, fix the implementation and repeat failing cases. Otherwise use available browser tools. Test actual interactions separately from the layout check.

Test 390, 834 and 1440 CSS px plus the narrowest supported phone. Check both sides of any changed breakpoint and a short laptop. Inspect screenshots after fonts load, at scroll and with menus open. At 200% zoom, long translated labels must wrap without clipped actions, collisions, hidden focus or horizontal scrolling.

Exercise every visible action, tab order, Escape, focus return, touch targets, media pause and footer expansion where present. Test the glass against light, dark and busy content and with blur disabled. Aim for 4.5:1 normal text, 3:1 large text and meaningful control boundaries. Fix failures in the implementation. Report tested sizes, remaining limitations and any sample assets. Never claim browser checks you did not run.
