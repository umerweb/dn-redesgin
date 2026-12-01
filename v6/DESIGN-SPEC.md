# DigitalNordic — Version 6 hero study

## Direction

Three deliberately different first-screen compositions for a Nordic business partner: editorial restraint, cinematic confidence, and an expressive digital-studio system. They share the established DigitalNordic palette and logo, but do not share a template.

## Existing identity retained

| Use | Token |
| --- | --- |
| Navy | `#142B49` |
| Blue | `#2878D5` |
| Teal | `#16856B` |
| Pale blue | `#EAF2FC` |
| Body ink | `#26364A` |
| Muted ink | `#5A6E85` |

The original `digitalnordic-dark.png` / `digitalnordic-light.png` wordmarks are used unchanged.

## System

- **Type:** Plus Jakarta Sans for all UI and display type; Inter for reading text. The contrast comes from scale, line breaks, weight, and space—not a decorative font.
- **Scale:** display `clamp(4rem, 9.1vw, 10rem)`, supporting heading `clamp(2.8rem, 5vw, 5.5rem)`, body 16px / 1.55, metadata 10–11px with 0.1em tracking.
- **Grid:** 12 columns, max content width 1440px, page edges `clamp(20px, 4vw, 64px)`; this intentionally becomes a single reading column below 700px.
- **Spacing:** 8px base with 16 / 24 / 40 / 64 / 96 / 128px intervals. Every hero reserves breathing room around the display type instead of filling the frame with components.
- **Buttons:** a precise, squared-off primary action with a 1px rule and arrow; no pills, glass panels, shadows, or floating cards.
- **Image treatment:** use supplied Nordic interiors / architectural footage as cropped editorial material. Low saturation and light navy overlays maintain brand coherence without falsifying the photography.
- **Motion:** Concept B alone uses its supplied looping architectural footage. Other movement is limited to an accessible 180ms link state; all motion stops for `prefers-reduced-motion`.
- **Navigation:** four restrained text links and a single contact action. Mobile replaces links with a compact “Menu” control; it is intentionally non-functional in this hero study so the preview does not imply a finished site.

## Responsive rules

- **1440px:** preserve art direction, with display copy spanning roughly 7–8 columns and imagery occupying a deliberate counterweight.
- **1280px:** fluid `clamp()` type and side gutters preserve the same composition; nothing depends on fixed breakpoints above tablet.
- **390px:** priority is headline, message, CTA, and a composed image crop. Navigation reduces; metadata moves below the action; display scale never falls below 64px.

## Reference principles applied

Reviewing Bakken & Bæck and Kurppa Hosk in-browser showed two useful, non-copyable principles: decisive one-message typography with direct navigation, and art-directed media with minimal chrome. These studies apply that restraint to DigitalNordic’s existing navy/blue/teal identity rather than importing their visual languages.
