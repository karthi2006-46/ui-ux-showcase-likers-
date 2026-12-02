# Likers AMS — UI/UX Showcase

A presentation website for the **Likers AMS** attendance management system design archive by **Likers Software Solutions**. It brings all supplied Stitch exports together in one browsable, filterable, live-previewable collection.

The showcase itself is a separate presentation layer. It does not recreate, redesign, or extend the product screens — every preview runs the original exported HTML.

---

## Quick start

```bash
cd likers-ams-showcase
npm install
npm run dev
```

Open the printed local URL (Vite defaults to `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

Requires Node.js 20.19+ (or 22.12+), as required by Vite 8.

---

## What's inside

| Route | Page |
| --- | --- |
| `#/` | Landing page — hero, archive stats, module overview, featured screens, design-system link |
| `#/gallery` | Searchable, module-filtered gallery of all 19 screens |
| `#/screen/<id>` | Individual screen preview with live prototype, screenshot mode, zoom, fullscreen, prev/next |
| `#/design-system` | Documented tokens, typography, components, navigation, tables, icons, and foundations |
| `#/about` | Project scope, design principles, archive integrity, module breakdown, credits |

### Gallery

- Search by screen name, description, module, or workflow keyword (`/` focuses the search field).
- Filter by the six modules; the active filter and query are stored in the URL (`#/gallery?module=employee&q=leave`).
- Filtered state and scroll position are restored when returning from a preview.
- Every card links to the live preview.

### Screen preview

- **Prototype** — the original `code.html` export in an iframe, scaled to fit.
- **Screenshot** — the locally rendered 1440 × 900 PNG, useful offline or as a visual baseline.
- **Zoom** — fit, zoom in/out, and actual size (100%).
- **Fullscreen** — native fullscreen where supported, with a pseudo-fullscreen fallback.
- **Navigation** — previous/next buttons, adjacent-screen rails, and keyboard shortcuts.
- **Open original** — opens the untouched export in a new tab.

Keyboard shortcuts on a preview page:

| Key | Action |
| --- | --- |
| `←` / `→` | Previous / next screen |
| `F` | Toggle fullscreen |
| `Esc` | Back to gallery (or exit pseudo-fullscreen) |
| `/` | Focus search (gallery page) |

---

## The archive

The supplied ZIP contains **19 screen exports**. Each export is one folder with a single `code.html` and no image assets. A 20-screen brief was expected; the 20th export was not present in the archive. Nothing was invented, substituted, or generated to fill that gap. The site states this transparently in the gallery and about page.

### Authentication — 1

| Screen | Folder | Route |
| --- | --- | --- |
| Sign in | `a1_login` | `#/screen/login` |

### Employee Workspace — 5

| Screen | Folder | Route |
| --- | --- | --- |
| Employee Dashboard | `e1_employee_dashboard` | `#/screen/employee-dashboard` |
| My Tasks | `e2_my_tasks` | `#/screen/my-tasks` |
| My Hours | `e3_my_hours` | `#/screen/my-hours` |
| My Attendance | `e4_my_attendance` | `#/screen/my-attendance` |
| My Leave | `e5_my_leave` | `#/screen/my-leave` |

### Attendance Operations — 4

| Screen | Folder | Route |
| --- | --- | --- |
| Admin Dashboard | `m1_admin_dashboard` | `#/screen/admin-dashboard` |
| Attendance Records & Review Queue | `m8_attendance_records_review_queue` | `#/screen/attendance-records` |
| Reports | `m9_reports` | `#/screen/reports` |
| Audit Log | `m10_audit_log` | `#/screen/audit-log` |

### People & Scheduling — 4

| Screen | Folder | Route |
| --- | --- | --- |
| Employees | `m2_employee_management` | `#/screen/employees` |
| Leave Management | `m7_leave_management` | `#/screen/leave-management` |
| Schedules & Shifts | `m5_schedules_shifts` | `#/screen/schedules-shifts` |
| Holiday Calendar | `m6_holiday_calendar` | `#/screen/holiday-calendar` |

### Task & Administration — 3

| Screen | Folder | Route |
| --- | --- | --- |
| Weekly Planner | `m4_weekly_task_planner` | `#/screen/weekly-planner` |
| Tasks | `m3_task_management` | `#/screen/tasks` |
| Settings | `m11_settings` | `#/screen/settings` |

### System & Shared States — 2

| Screen | Folder | Route |
| --- | --- | --- |
| Notifications Drawer | `s1_notifications_drawer` | `#/screen/notifications` |
| System Dialogs | `s2_system_dialogs` | `#/screen/system-dialogs` |

---

## Archive integrity

- **Originals** live in `design-source/stitch_remote_attendance_management_system/` exactly as extracted from the ZIP. Do not edit them.
- **Live preview copies** live in `public/designs/<folder>/code.html`. They are byte-identical copies of the originals so the iframe can serve them; no markup, copy, or styling was changed.
- **Screenshots** in `public/screenshots/` were captured from those same HTML files at 1440 × 900, then used as thumbnails and as the screenshot fallback. No AI-generated screenshots or dummy thumbnails are used.
- **The logo** was cropped from the supplied design source; the untouched original is kept at `public/logo/source-logo.png`.

To re-verify the copies against the originals:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify-archive.ps1
```

---

## Design system

The showcase uses the official Likers brand blue:

| Token | Value |
| --- | --- |
| Primary | `#027AFD` |
| Hover | `#0069DF` |
| Active | `#0056B8` |
| Light | `#EAF4FF` |
| Background | `#F8FAFC` |

The exported product screens use **Indigo `#4F46E5`** as their action colour. The design-system page documents both: the official blue as the showcase/brand token, and the exported indigo/slate palette as it actually appears in the source screens. The exports themselves were not restyled.

The design-system page also documents the real exported token inventory: status colours, typography scale, surfaces, radii, spacing, elevation, motion, Material Symbols, and representative components.

---

## Live previews and network access

The original exports load **Tailwind CSS from a CDN** and **Inter / Material Symbols from Google Fonts**. The live prototype therefore needs an internet connection to render with final styling. Without it, the iframe may appear unstyled even though the HTML loads.

The **Screenshot** mode is fully local and works offline. It is also the reliable fallback if a CDN request fails.

---

## Responsive behaviour

- **Desktop:** 3-column gallery, 3-column modules, sidebar filters.
- **Tablet:** 2-column gallery, horizontal module chips, stacked preview sidebar.
- **Mobile:** 1-column gallery, drawer-style navigation, stacked preview controls.
- Respects `prefers-reduced-motion`; all interactive controls have visible focus states.

---

## Project structure

```
likers-ams-showcase/
├─ index.html
├─ package.json
├─ scripts/
│  ├─ generate-screenshots.ps1
│  └─ verify-archive.ps1
├─ design-source/
│  └─ stitch_remote_attendance_management_system/
│     ├─ a1_login/code.html
│     ├─ e1_employee_dashboard/code.html
│     ├─ … (19 folders)
│     └─ likers_ams_design_system.md
├─ public/
│  ├─ designs/<folder>/code.html      # untouched copies used by iframes
│  ├─ screenshots/<folder>.png        # 1440 × 900 captures
│  ├─ logo/logo-mark.png
│  ├─ logo/source-logo.png
│  └─ favicon.png
└─ src/
   ├─ main.js                         # app entry
   ├─ router.js                       # hash router + page lifecycle
   ├─ data/screens.js                 # 19-screen data model, modules, stats
   ├─ components/                     # navbar, footer, cards, icons
   ├─ pages/                          # home, gallery, preview, design system, about, 404
   ├─ utils/dom.js                    # DOM, reveal, image loading, toast helpers
   └─ styles/                         # base, shell, preview, design system, about, responsive
```

---

## Regenerating screenshots

With Google Chrome installed:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/generate-screenshots.ps1
```

The script renders every `design-source/**/code.html` at 1440 × 900 with headless Chrome and writes `public/screenshots/<folder>.png`. It uses a 10-second virtual time budget so the CDN Tailwind build and fonts settle before capture.

---

## Verification performed

Tested with headless Chrome (Playwright) at 1440 × 900, 834 × 1112, and 390 × 844:

- All 19 gallery cards and thumbnails render.
- Module filters, search, deep links, empty state, and reset work.
- All 19 previews load the original HTML in the iframe; all 19 screenshot fallbacks load.
- Previous/next, keyboard navigation, zoom controls, fullscreen enter/exit, and static/prototype switching work.
- Gallery return restores the active filter and scroll position.
- Design-system anchors scroll and update the active nav item; copy-to-clipboard toast works.
- Tablet shows 2 gallery columns; mobile shows 1; no horizontal overflow at either size.
- 45/45 automated checks passed with no console errors. (Navigating away mid-load can abort in-flight CDN requests; this does not affect rendered pages.)

---

## Notes

- This is an internal design presentation, not a functional attendance application.
- Screen counts, labels, and module groupings describe the supplied archive only.
- The 20th expected screen is absent from the ZIP; the site documents that rather than fabricating it.

© 2026 Likers Software Solutions · Internal design presentation.
"# ui-ux-showcase-likers-" 
