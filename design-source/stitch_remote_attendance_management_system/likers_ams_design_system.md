---
name: "Likers AMS Design System"
description: "Clean, calm, and trustworthy enterprise SaaS design system for Likers Software Solutions' Attendance Management System."
---

## Overview

The **Likers AMS Design System** powers an internal Attendance Management System for **Likers Software Solutions**, built for a fully remote workforce. Its visual language is **Corporate / Modern**—calm, structured, and privacy-respecting, avoiding surveillance aesthetics or playful clutter. Generous whitespace, crisp 1px slate borders, subtle ambient elevation, and an indigo focal accent create an efficient, trustworthy workspace for both Employees and Admins across 1440×900 and 1280×720 desktop viewports.

## Colors

The palette pairs **Indigo (`#4F46E5`)** as the primary interactive accent with cool **Slate** neutrals (`#F8FAFC` canvas background, `#FFFFFF` elevated cards, `#0F172A` primary ink, `#64748B` secondary ink, and `#E2E8F0` hairline borders). A dedicated dark mode variant uses deep slate neutrals (`#0F172A` background, `#1E293B` surface) rather than pure black to prevent text halation.

Semantic status colors are strictly reserved for attendance, timer, and task states, and are always paired with an icon or text label—never relying on color alone.

```yaml
colors:
  primary-hover: "#4338CA"
  working: "#16A34A"
  working-bg: "#DCFCE7"
  working-ink: "#15803D"
  on-break: "#F59E0B"
  on-break-bg: "#FEF3C7"
  on-break-ink: "#B45309"
  offline: "#94A3B8"
  offline-bg: "#F1F5F9"
  offline-ink: "#475569"
  present: "#16A34A"
  present-bg: "#DCFCE7"
  present-ink: "#15803D"
  absent: "#DC2626"
  absent-bg: "#FEE2E2"
  absent-ink: "#B91C1C"
  on-leave: "#7C3AED"
  on-leave-bg: "#EDE9FE"
  on-leave-ink: "#6D28D9"
  late: "#EA580C"
  late-bg: "#FFEDD5"
  late-ink: "#C2410C"
  half-day: "#0EA5E9"
  half-day-bg: "#E0F2FE"
  half-day-ink: "#0369A1"
  holiday: "#0D9488"
  holiday-bg: "#CCFBF1"
  holiday-ink: "#0F766E"
  weekly-off: "#CBD5E1"
  weekly-off-bg: "#F1F5F9"
  weekly-off-ink: "#475569"
  needs-review: "#E11D48"
  needs-review-bg: "#FFE4E6"
  needs-review-ink: "#BE123C"
  priority-low-bg: "#F1F5F9"
  priority-low-ink: "#475569"
  priority-medium-bg: "#DBEAFE"
  priority-medium-ink: "#1D4ED8"
  priority-high-bg: "#FFEDD5"
  priority-high-ink: "#C2410C"
  priority-urgent-bg: "#FEE2E2"
  priority-urgent-ink: "#B91C1C"
  light:
    primary: "#4F46E5"
    on-primary: "#FFFFFF"
    primary-container: "#EEF2FF"
    on-primary-container: "#3730A3"
    secondary: "#475569"
    on-secondary: "#FFFFFF"
    secondary-container: "#F1F5F9"
    on-secondary-container: "#0F172A"
    error: "#DC2626"
    on-error: "#FFFFFF"
    error-container: "#FEE2E2"
    on-error-container: "#991B1B"
    background: "#F8FAFC"
    on-background: "#0F172A"
    surface: "#FFFFFF"
    surface-subtle: "#F1F5F9"
    surface-hover: "#F8FAFC"
    on-surface: "#0F172A"
    on-surface-variant: "#64748B"
    outline: "#CBD5E1"
    outline-variant: "#E2E8F0"
  dark:
    primary: "#818CF8"
    on-primary: "#1E1B4B"
    primary-container: "#312E81"
    on-primary-container: "#E0E7FF"
    secondary: "#94A3B8"
    on-secondary: "#0F172A"
    secondary-container: "#334155"
    on-secondary-container: "#F8FAFC"
    error: "#F87171"
    on-error: "#450A0A"
    error-container: "#7F1D1D"
    on-error-container: "#FEE2E2"
    background: "#0F172A"
    on-background: "#F8FAFC"
    surface: "#1E293B"
    surface-subtle: "#334155"
    surface-hover: "#273549"
    on-surface: "#F8FAFC"
    on-surface-variant: "#94A3B8"
    outline: "#475569"
    outline-variant: "#334155"
```

## Typography

All interface copy uses **Inter** for crisp legibility at dense table sizes and clear hierarchy across dashboard cards. Live timers, hour counters, dates, and table figures use `tabular-nums` so ticking clocks and aligned columns never jitter.

```yaml
typography:
  display-lg:
    fontFamily: "Inter"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Inter"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Inter"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-sm:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Inter"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

The application is designed exclusively for **laptop and desktop viewports** (`1440×900` primary artboard, holding cleanly at `1280×720`). Authenticated views use a persistent **240px collapsible left sidebar** paired with a **64px sticky top bar** and a fluid main content area padded at `24px`–`32px` on a strict **8px spacing grid** (with a 4px half-step for tight icon-to-label gaps).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 32px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface contrast** (`#F8FAFC` canvas behind `#FFFFFF` cards) paired with **1px hairline borders** (`#E2E8F0`). Primary cards use a subtle ambient shadow (`0 1px 2px rgba(15, 23, 42, 0.04)`) rather than heavy drop shadows. Drawers, dropdowns, and confirmation modals step up to a clean medium shadow (`0 10px 25px -5px rgba(15, 23, 42, 0.1)`) with no glassmorphism or backdrop blur on sticky chrome.

## Shapes

Cards, sidebars, and panels use **soft 12px (`md`) rounded corners** for an approachable yet structured SaaS feel. Form inputs, buttons, and table action controls use **8px (`DEFAULT`)** corners, while status pills and filter chips use **`full` (9999px)** pill radii.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, purposeful, and understated. Button hovers and focus rings transition immediately (`100ms`), while drawers and confirmation modals decelerate smoothly into view (`200ms`). Live timers tick cleanly with `tabular-nums` without bouncing or layout shifts.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Professional, calm, and transparent. Copy explains system rules plainly (e.g., *"Accounts are created by your Admin"*, *"Only login/logout, clock-in/out, breaks, and task time are tracked"*) without surveillance language or casual slang.
- **Capitalisation:** Sentence case for headings, form labels, table headers, and buttons (e.g., *"Clock out"*, *"Start break"*, *"Create task"*).
- **Button and action labels:** Clear verb-first phrases naming the outcome (*"Sign in"*, *"Save and continue"*, *"Save note"*, *"Add employee"*).
- **Numbers, dates, and units:** All timestamps display in India Standard Time with an explicit `IST` label (e.g., `09:32 AM IST`, `5h 42m`). Durations use `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
