---
name: "Aurelia Chauffeur"
description: "Obsidian, Champagne Gold, and Warm Pearl luxury design system for modern black car, airport transfer, and live chauffeur tracking."
---

## Overview

Aurelia Chauffeur is a private black car, aviation transfer, and bespoke event transportation house. Its interface pairs deep obsidian night surfaces (`#0C0E12`) with warm champagne gold (`#D4AF37`) accents and alternating warm pearl (`#F8F7F4`) editorial sections. **Cormorant Garamond** brings refined serif authority to display headlines, while **Plus Jakarta Sans** delivers crisp legibility across booking controls, tabular telemetry, and live ride tracking.

This design system operates primarily in **dark mode** (`#0C0E12` obsidian ground) with high-contrast **light mode** (`#F8F7F4` warm pearl) sections for scannable contrast.

## Colors

- **Primary (`#D4AF37`)**: Champagne Gold used for primary CTAs, active booking tabs, route telemetry paths, and VIP highlights.
- **Surface (`#0C0E12`)**: Deep Obsidian ground for hero stages, rate calculators, and navigation chrome.
- **Surface Container (`#1A1F29`)**: Elevated obsidian card surface for inputs, route overlays, and vehicle selectors.
- **Warm Pearl (`#F8F7F4`)**: Light editorial contrast surface for "How it works", Fleet Explorer, and FAQ sections.

```yaml
colors:
  accent: "#D4AF37"
  emerald-status: "#10B981"
  dark:
    primary: "#D4AF37"
    on-primary: "#0C0E12"
    primary-container: "#E5C358"
    on-primary-container: "#0C0E12"
    secondary: "#A8ADB8"
    on-secondary: "#0C0E12"
    secondary-container: "#1A1F29"
    on-secondary-container: "#F5F3EE"
    background: "#0C0E12"
    on-background: "#F5F3EE"
    surface: "#0C0E12"
    surface-dim: "#0C0E12"
    surface-bright: "#1A1F29"
    surface-container-lowest: "#080A0D"
    surface-container-low: "#141820"
    surface-container: "#1A1F29"
    surface-container-high: "#222836"
    surface-container-highest: "#272D3B"
    on-surface: "#F5F3EE"
    on-surface-variant: "#A8ADB8"
    outline: "#8C929E"
    outline-variant: "#272D3B"
    inverse-surface: "#F8F7F4"
    inverse-on-surface: "#12151C"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
  light:
    primary: "#0C0E12"
    on-primary: "#F5F3EE"
    primary-container: "#1A1F29"
    on-primary-container: "#F5F3EE"
    secondary: "#525866"
    on-secondary: "#FFFFFF"
    secondary-container: "#E4E1D8"
    on-secondary-container: "#12151C"
    background: "#F8F7F4"
    on-background: "#12151C"
    surface: "#F8F7F4"
    surface-dim: "#E4E1D8"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F8F7F4"
    surface-container: "#EFECE4"
    surface-container-high: "#E4E1D8"
    surface-container-highest: "#D8D4C9"
    on-surface: "#12151C"
    on-surface-variant: "#525866"
    outline: "#6E7482"
    outline-variant: "#E4E1D8"
    inverse-surface: "#0C0E12"
    inverse-on-surface: "#F5F3EE"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
```

## Typography

**Cormorant Garamond** sets display headlines and vehicle class titles with refined luxury proportions, paired with **Plus Jakarta Sans** for modern UI controls, booking forms, and `tabular-nums` telemetry.

```yaml
typography:
  display-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 52px
    fontWeight: 600
    lineHeight: 58px
    letterSpacing: -0.8px
  display-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 46px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Cormorant Garamond"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Cormorant Garamond"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.0px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 1.2px
```

## Layout & Spacing

Desktop layouts use a 12-column grid (max-width `1280px` with `48px` outer margins and `24px`–`32px` gutters), alternating between dark obsidian hero/telemetry bands and warm pearl editorial sections.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 48px
```

## Elevation & Depth

Surfaces use crisp `1px` hairline borders (`#272D3B` on dark obsidian, `#E4E1D8` on warm pearl) and subtle tonal elevation (`#0C0E12` → `#141820` → `#1A1F29`). Interactive cards lift subtly (`-4px`) on hover with a champagne gold border highlight.

## Shapes

Modern tailored geometry with `8px`–`16px` rounded corners on cards, booking containers, and buttons, and `9999px` pills for status badges and amenity tags.

```yaml
rounded:
  none: 0px
  sm: 6px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Interactive controls respond within `150ms` (`ease-out`), cards lift smoothly over `250ms`, and live route telemetry uses continuous `stroke-dashoffset` and radar pulse animations that honor `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone**: Assured, discreet, and aviation-grade — clear flat-rate transparency with concierge warmth.
- **Numbers & Telemetry**: Always use `tabular-nums` for flight numbers, ETAs, passenger/luggage counts, and rates.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
