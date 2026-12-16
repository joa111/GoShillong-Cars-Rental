# GoShillong: Design Direction

## Positioning
A local, trustworthy self-drive car rental in Shillong. Not a travel-agency brochure and not a tech startup.
The site should feel like a well-kept route sheet handed over by someone who knows the roads.

## Audience
1. Tourists landing in Shillong or arriving from Guwahati, planning Cherrapunji, Dawki, Mawlynnong, Umiam. Often on mobile, often on slow data.
2. Locals and long-stay visitors who need a car for a few days.
They want: what is available, what it costs, what to bring, and a fast way to reach a human.

## Mobile first
Most visitors will be on a phone, on mobile data, often standing next to a car or planning a trip from a hotel. Design and build for the phone first.
- Base styles (no breakpoint prefix) are the 360px layout. Add md: and lg: styles upward for tablets and desktop. Never write desktop styles and override them downward.
- The WhatsApp button is reachable without scrolling on every page (header button, plus a sticky bottom bar on car pages).
- Fluid type is sized for 360px first: the hero headline must fit in 4 lines or fewer at 360px (use clamp, minimum about 44px), body text never below 17px.
- Touch targets 48px minimum, 16px side gutters, 8px or more between tappable items.
- Nothing important lives behind hover. Hover effects (such as the fleet preview image) are desktop enhancements only; the mobile version shows the same information plainly.
- tel: and wa.me links must open the phone app directly.
- Performance budget on 4G: hero image under about 150KB, LCP under 2.5s, no heavy client-side JavaScript. Photos are served with next/image in AVIF/WebP at mobile sizes.
- Build and review order: 360px first, then 390, 768, 1280, 1920.

## Concept
"Route sheet." Calm, precise, a little cartographic. Fine rules, monospaced data labels, elevation and distance as quiet recurring details.
Rust red is the colour of Meghalaya's laterite roads. Deep pine is the hills. Pale mist is the weather.

## Voice
Plain, warm, specific. First person plural ("we"). Short sentences.
Banned words: unleash, elevate, seamless, journey, unforgettable, premium experience, discover the magic, effortless, tailored, curated.
No exclamation marks. No emojis anywhere on the site.

## Design tokens
--paper:   #F2EFE6   (page background)
--mist:    #E2E5DB   (alternate section background, hairlines on dark)
--ink:     #17201B   (text)
--ink-2:   #55605A   (secondary text, check AA on --paper)
--pine:    #1E3A2F   (dark sections)
--rust:    #B5482A   (single accent: primary buttons, key numerals, links on hover)
--rule:    rgba(23,32,27,0.18)  (1px hairlines)
Only these. No gradients. No shadows except a 1px focus ring. No glow.
Verify every text/background pair with a contrast checker (AA minimum).

## Type
Display: Newsreader (variable, optical size on), for headlines and car names. Weights 400 and 500 only. Tight tracking on large sizes (-0.02em), line-height 1.02 to 1.1.
Body/UI: Hanken Grotesk, 400 and 500. Body 17-18px, line-height 1.6, max 62ch.
Labels/data: DM Mono, 12-13px, uppercase, +0.06em tracking. For rates, distances, step numbers.
Scale (fluid with clamp): 12 / 14 / 17 / 22 / 32 / 48 / 72 / 112.
Load with next/font, latin subset, display swap.

## Layout
12-column grid, max width 1280px, gutters 24px (16px on mobile). 8px spacing base. Section padding 96-160px desktop, 64-88px mobile.
Asymmetry is the default. Never repeat the same layout in two consecutive sections.
Hairline rules (1px --rule) divide content instead of boxes and cards.

## Components
- Buttons: rectangular, 2px radius, 14px/500 Hanken, 48px min height. Primary = --rust fill, paper text. Secondary = text link with a 1px underline that slides in on hover. No pill buttons.
- Links: underlined, offset 4px.
- Images: fixed ratios only (4:5 portrait, 3:2 landscape), 0 radius, mist background while loading, subtle clip-path reveal on first view.
- Lists: ruled rows, not cards.
- Icons: almost none. Only functional ones (menu, close, WhatsApp, external link), same stroke weight.

## Motion
Duration 500-700ms, ease cubic-bezier(0.2, 0.7, 0.2, 1). Only: fade-and-rise on scroll reveal (12px), image clip reveal, link underline slide, nav overlay transition.
No parallax, no counters, no marquee, no cursor effects.
All motion disabled under prefers-reduced-motion.

## Hard no list
Purple/blue/pink gradients, glassmorphism, glow, floating blobs, card grids of three, centered-hero-with-illustration, pill buttons, decorative icons, stock photos, fake reviews/ratings/stats/logos, emojis, aggregateRating without real reviews.

## Global rules
- Anything null in lib/site.ts (address, Instagram, maps URL) must be hidden in the UI. Never render "null", an empty link, or "#".
- Never show "₹0". A daily_rate of 0 means "Rate on WhatsApp".
- Cars whose slug starts with "placeholder-" are never indexed or put in the sitemap/JSON-LD.
- No policy, claim or number appears on the site unless it is in lib/terms.ts, lib/routes.ts or lib/copy.ts.

## Accessibility and quality
Semantic landmarks, skip link, visible focus ring (2px rust, 2px offset), keyboard-operable everything, alt text written for meaning, AA contrast, 44px+ touch targets, no horizontal overflow at 360px.