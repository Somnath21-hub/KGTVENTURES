# KGT Ventures implementation report

## Made of India creative redesign

The homepage now opens with a full-width silk scene, oversized Newsreader typography, and a mobile crop composed around the silk’s movement. Its portfolio pairs offset editorial images with a compact Uphaarly preview. The Kavvi lookbook has a dark exhibition layout, and a handloom photograph introduces the approach section. An espresso, copper, and parchment palette carries through the inner pages, menus, forms, and footer.

- **Motion.** GSAP and ScrollTrigger handle scroll reveals, the hero light and SVG thread, image parallax, counters, magnetic buttons, and card tilt. The separate motion chunk loads after initial rendering on desktop and on scroll on smaller devices. Ambient motion pauses off screen, and the interactive effects clean up when viewers change their motion preference or leave the route. Anchor navigation uses the browser’s native scrolling. [GSAP media-query cleanup documentation](https://www.gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/)
- **Performance.** The hero, editorial portfolio crops, and handloom use responsive AVIF with WebP fallbacks. Public routes remain prerendered, and the opening content is visible before GSAP loads. The redesign adds GSAP as its only runtime dependency.
- **Preserved workflows.** Venture and company routes, the legacy Uphaarly URL, metadata, forms, offer, archive slideshow and lightbox, founder milestones, and Kavvi storefront link continue to work. Contact and notification requests use the existing user-sent email draft flow.

### Production preview measurements

Lighthouse 13.8.0 ran locally in Brave. The comparison uses a fresh run of the preceding homepage build under the same mobile settings.

| Measure | Prior mobile build | Final mobile build | Final desktop build |
| --- | ---: | ---: | ---: |
| Lighthouse performance | 94 | **98** | **100** |
| Accessibility | 100 | **100** | **100** |
| Best practices | 100 | **100** | **100** |
| SEO | 100 | **100** | **100** |
| Largest Contentful Paint | 2.48 s | **2.12 s** | **0.50 s** |
| Total network transfer | 501 kB | **455 kB** | **474 kB** |

Mobile CLS measured 0.011. These are local lab results. Production traffic and field INP remain unmeasured.

The main implementation is in [Hero.jsx](src/components/Hero.jsx), [Home.jsx](src/pages/Home.jsx), [BrandCard.jsx](src/components/BrandCard.jsx), [GallerySection.jsx](src/components/GallerySection.jsx), [index.css](src/styles/index.css), and the [motion module](src/motion).

### Verification

- Production build, lint, the five regression tests, and the dependency audit passed. The audit reported zero advisories.
- Brave covered 12 route states at 10 widths from 320 to 2560 px. Browser checks reported zero overflow, unexpected console messages, or failed requests. axe reported zero violations in the tested page and dialog states.
- Motion checks exercised activation, pointer response, offscreen pausing, cleanup when reduced motion changes, route transitions, and keyboard focus after an anchor jump. The prerendered brand deep link also rendered with JavaScript disabled.

### New art direction

The built-in image generation tool created two new images. The hero is available as [desktop AVIF](public/images/made-of-india-1536.avif) and [mobile AVIF](public/images/made-of-india-portrait-820.avif). The [handloom image](public/images/handloom-840.avif) appears in the approach section. The existing venture, archive, and founder photography remains in use.

**Silk campaign prompt**

> Use case: photorealistic-natural. Create a breathtaking cinematic 3:2 horizontal photograph for the main homepage hero of a premium Indian consumer brand house. An enormous length of lustrous rust-red, burnished copper and muted antique gold Indian woven silk floats in a single dramatic sculptural arc like a breaking wave, stretching diagonally across the RIGHT two-thirds of the frame. Emphasize fine handwoven pattern, one beautiful narrow artisan zari border, deep velvety folds and a sense of scale. Setting: a monumental centuries-old Indian sandstone pavilion, with restrained architectural pillars catching one narrow beam of warm late-afternoon light, matte dark espresso floor and background. The cloth feels like a physical textile art installation photographed in-camera, no people. Keep the leftmost 38 percent particularly low contrast and nearly dark blank shadow for an overlay website headline; keep the main illuminated curling form primarily between x=45% and x=90%, with clear crisp folds there so the right portion can be independently cropped for mobile. Warm dramatic directional cinematic light, rich copper and tobacco shadows with a single soft diagonal ray illuminating texture, grounded photographic realism, high-end Indian craftsmanship editorial, no glossy CGI look. Edge to edge, no typography, no signage, no logos, no watermarks, no border.

**Handloom prompt**

> Use case: photorealistic-natural. Premium editorial photograph of a close-up of a traditional Indian wooden handloom as a craftsperson’s hands guide copper-brown and cream silk threads. Side-lit from the left with warm window light, clean dark studio surroundings, natural wood with subtle texture, hand and threads in sharp focus, rich shadows, muted rust and cream. Center the compositional focal point so both landscape and square crops work. Photographic and quiet, documentary detail, no graphics, no letters, no frame, no watermark. 3:2 wide crop.

## Previous implementation and baseline

### What changed

- **Design and layout.** Rebuilt the homepage, venture directory and detail pages, About, Founder, Contact and 404 around the existing KGT wordmark and a warm charcoal, gold and ivory palette. Shared typography, containers, spacing and controls give long copy, cards, forms and navigation consistent layouts at different widths.
- **Imagery.** Integrated an original editorial hero and responsive WebP variants for the existing venture, archive and founder photography. Images carry dimensions and contextual alternative text. Offscreen images use native lazy loading. Manrope and Newsreader are self-hosted with their licenses.
- **Interactions.** Kept the archive showcase, grid, slideshow and lightbox, along with the approach and founder milestone selectors. The Christmas offer opens on request and its code can be copied. Pricing, products, the Kavvi storefront link and the legacy Uphaarly spelling remain available.
- **Accessibility.** Added a skip link, route focus management, labelled controls, visible focus and inline validation. Native dialogs handle background interaction, Escape and focus restoration. The slideshow starts paused, and motion effects respect system preferences.
- **Contact and launch requests.** The original forms displayed a local confirmation without delivering a message. They now validate fields and prepare editable email drafts with an email-app handoff and a copy option. Contact privacy and terms links still prefill their corresponding topics. Generic social links and the placeholder phone number were removed.
- **Rendering and maintenance.** Replaced the blocking introduction, WebGL background and JavaScript animation libraries with responsive images and lightweight CSS interactions. The promotional dialog loads on demand. A clean npm install works with the updated lockfile.
- **SEO and reliability.** Public routes render to HTML during the build, with unique titles and descriptions, social tags, organization structured data, and a separate unindexed 404. The build emits a sitemap and absolute canonical and social URLs when the public origin is configured. The router was upgraded to address npm advisories, and the generated HTML includes a same-origin content security policy.

### Measured results

Mobile Lighthouse 13.8.0 ran against the original and final production previews using the same local Brave browser and simulated mobile settings. The original build required a lockfile repair in an isolated copy. These are lab results from the homepage.

| Measure | Original | Final |
| --- | ---: | ---: |
| Lighthouse performance | 70 | **95** |
| Lighthouse accessibility | 100 | **100** |
| Lighthouse best practices | 96 | **100** |
| Lighthouse SEO | 92 | **100** |
| Largest Contentful Paint | 6.71 s | **2.19 s** |
| Cumulative Layout Shift | 0.002 | **0.006** |
| Total Blocking Time | 298 ms | **201 ms** |
| Total network transfer | 4.53 MB | **0.50 MB** |
| Minified JavaScript across all emitted chunks | 1.06 MB | **249 kB** |
| Emitted CSS | 52.45 kB | **19.55 kB** |

Field Interaction to Next Paint and production traffic performance remain unmeasured. Lighthouse reports Total Blocking Time as a separate lab metric.

### Verification

- A clean dependency install, production build, ESLint and five regression tests passed. The final npm audit reported zero advisories.
- Brave exercised 12 route states at 320, 375, 390, 480, 768, 840, 1024, 1440, 1920 and 2560 px. The checks reported zero horizontal overflow, unexpected console messages or failed requests.
- axe covered public page templates at 390 px and the archive grid, dialogs, invalid contact form and prepared draft states. It reported zero violations in the tested WCAG A and AA rules. These checks cover the tested browser states.
- Browser journeys covered mobile navigation, keyboard dismissal and focus restoration, archive layouts and playback, milestone selection, form validation, draft editing, clipboard failure recovery and the storefront link destination. A brand deep link rendered its heading and metadata with JavaScript disabled. Missing brand URLs returned HTTP 404.
- Visual review covered the desktop and mobile homepage, its image crops and the full page after lazy images loaded.

### Main files

| Area | Files |
| --- | --- |
| Shared layout, components and routes | [App.jsx](src/App.jsx), [components](src/components), [pages](src/pages), [index.css](src/styles/index.css) |
| Portfolio data and page metadata | [brands.js](src/data/brands.js), [siteConfig.js](src/data/siteConfig.js), [pageMetadata.js](src/data/pageMetadata.js), [PageMeta.jsx](src/components/PageMeta.jsx) |
| Static build and preview | [entry-server.jsx](src/entry-server.jsx), [prerender.mjs](scripts/prerender.mjs), [vite.config.js](vite.config.js), [index.html](index.html) |
| Email handling and regression tests | [email.js](src/lib/email.js), [EmailDraft.jsx](src/components/EmailDraft.jsx), [tests](tests) |
| Image and font assets | [images](public/images), [fonts and licenses](public/fonts) |

### Release configuration

Use Node 20.19 or newer. Run `npm ci`, `npm run lint`, `npm test` and `npm run build`. Run `npm run preview` to inspect the production output locally.

Set `VITE_SITE_URL` to the verified public origin at build time. Publish `dist/` on a static host that resolves clean route paths to their directory `index.html` files and serves `404.html` with HTTP 404 for missing documents. The project preview exercises those rules locally. The example-origin build verified sitemap and canonical generation for the legacy Uphaarly route. [Vite preview middleware documentation](https://vite.dev/guide/api-plugin.html#configurepreviewserver)

Messages and notification requests are sent by visitors through their own email clients. Automated delivery, subscriptions and discount redemption would require a service integration. The configured Kavvi storefront destination was retained. External site availability and email delivery remain unverified.

### Editorial image

The built-in image generation tool produced the hero. The [1200 px WebP](public/images/heritage-editorial-1200.webp) has 480, 720 and 960 px siblings in [public/images](public/images).

> Use case: photorealistic-natural. Asset: premium editorial hero photograph for KGT Ventures, an Indian consumer brand house. Create a wide landscape photograph 3:2 of an elegant Indian woman in profile with her hair in a low traditional bun, wearing a sumptuous muted copper-gold and antique bronze handwoven silk saree with a deep oxblood border, standing on a low weathered stone step in a sweeping historic Indian sandstone courtyard. Large piece of the rich woven saree pallu blows rightward, woven silk catches late sunlight, visible stitching and brocade texture. Composition: woman centered horizontally and framed from head to ankles, her pose calm and dignified, background fills frame with dark warm grey weathered limestone walls and softly out-of-focus ancient steps and niches, left 25% is mostly texture and architecture. Frame subject with generous negative space above and around. Warm softly directional sunset light, slightly muted highlights, shadows deep brown not black, tones cognac, olive-stone and aged gold. Photograph with tasteful medium-format grain, authentic contemporary Indian fashion editorial, premium brand campaign. No text, no graphics, no logos, no border, no product claims, no watermark.
