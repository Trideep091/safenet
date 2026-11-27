# SafeNet Design and Quality Checklist

This document details the visual, typographic, and architectural design constraints governing SafeNet. All items are verified by `qa/lint_design_rules.py`.

## 1. Colour System
- Page Background: `#F3EFE6` (Warm off-white paper tone). Never pure `#FFFFFF`.
- Card Surface: `#FAF8F5` (Slightly lighter paper tint).
- Card Surface Alt / Hover: `#EBE6DC` (Slightly darker paper tint).
- Text Primary: `#1C1B18` (Warm near-black ink). Meets WCAG AAA.
- Text Muted: `#5C584E` (Warm dark slate ink). Meets WCAG AA.
- Hairline Border: `#D8D2C5` (1px solid). Focus border: `#1F4D3A`.
- Brand Accent: `#1F4D3A` (Deep forest green). Used sparingly for primary CTA and links.
- Risk Scale:
  - Low Risk: `#2F6B4F` (Forest olive)
  - Medium Risk: `#9A6A0B` (Earthy amber)
  - High Risk: `#B04A12` (Earthy rust)
  - Critical Risk: `#8E1B1B` (Deep crimson)
- Strictly Forbidden: Purple, purple and black schemes, neon colors, multi-hue rainbows, basic pastels, and gradients. All fills must be flat solid colors.

## 2. Surfaces and Depth
- Shadows: No drop shadows or box-shadow anywhere. Depth is expressed exclusively through 1px solid borders and generous whitespace.
- Glassmorphism: No backdrop blur, no translucent panels, no liquid glass effects.
- Visual Ornaments: No radial orbs, glowing blobs, blurred shapes, or sparkle/dot-grid decorations.
- Radii: Tight corners only (2px to 4px). No pill buttons, no large soft radii.
- Border Stripes: No colored left-side stripes (`border-l-*`) on callout cards. All cards use full 1px borders, accompanied by an icon and a bold label.

## 3. Typography
- Headings: Source Serif 4 (Semi-bold, 600).
- Body & UI: IBM Plex Sans (Regular 400, Medium 500, Semi-bold 600).
- Monospace / Numbers / Codes: IBM Plex Mono (Regular 400, Medium 500).
- Fallback Indic Fonts: Noto Sans Devanagari (Hindi, Marathi), Noto Sans Bengali (Bengali), Noto Sans Kannada (Kannada).
- Forbidden Fonts: Inter, Geist, Space Grotesk, system-ui as primary face.
- Punctuation Rule: Never use em dashes in UI strings, i18n files, or documentation. Use commas, colons, periods, or parentheses.

## 4. Layout
- Mobile-First: Touch targets minimum 48px height.
- Home Page Structure: Single working tool at the top (Message, Email, Link, QR, Screenshot, APK) with a large input area.
- Editorial Flow: Followed by "How a check works" (numbered vertical list), "What to do if you already acted" (state table), and "Known limits" (plain prose).
- No Bento Grids: Avoid generic startup feature cards or 3-column feature grids.
- Commercial Transparency: Absolutely no pricing tables, no subscription plans, no upsell cards. SafeNet is 100% free public interest software.

## 5. Iconography and Motion
- Icons: Phosphor Icons (`@phosphor-icons/react`), regular weight only. No Lucide.
- Emoji Ban: Zero emojis anywhere in UI, toasts, i18n, or docs.
- Motion: Zero hover transforms, zero bounce animations, zero parallax, zero shimmer. Instant color or underline changes only. Respect `prefers-reduced-motion`.
