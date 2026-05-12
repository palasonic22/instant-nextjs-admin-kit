# Instant Design System

This is the single source of truth for the `instant` design system.

If you are an AI reading this folder, read this file first and treat it as the master instruction file for all design-related work.

The goal of this folder is simple:

- give a new Next.js project the same high-quality, compact, premium admin UI system every time
- avoid redesigning from scratch
- reuse the included components and styling
- allow only light brand customization such as product name, logo, and accent colors

This is a plain reusable design system. It is not tied to any one product name.

---

## 1. What This Folder Contains

This folder already contains the actual design ingredients, not just documentation.

### Included source files

- `source/app/globals.css`
- `source/app/layout.tsx`
- `source/components.json`
- `source/components/app-sidebar.tsx`
- `source/components/dashboard-layout.tsx`
- `source/hooks/use-mobile.ts`
- `source/lib/utils.ts`

### Included UI primitives

Inside `source/components/ui/`:

- `accordion.tsx`
- `alert-dialog.tsx`
- `alert.tsx`
- `aspect-ratio.tsx`
- `avatar.tsx`
- `badge.tsx`
- `breadcrumb.tsx`
- `button-group.tsx`
- `button.tsx`
- `calendar.tsx`
- `card.tsx`
- `carousel.tsx`
- `chart.tsx`
- `checkbox.tsx`
- `collapsible.tsx`
- `combobox.tsx`
- `command.tsx`
- `context-menu.tsx`
- `dialog.tsx`
- `direction.tsx`
- `drawer.tsx`
- `dropdown-menu.tsx`
- `empty.tsx`
- `field.tsx`
- `hover-card.tsx`
- `input-group.tsx`
- `input-otp.tsx`
- `input.tsx`
- `item.tsx`
- `kbd.tsx`
- `label.tsx`
- `menubar.tsx`
- `native-select.tsx`
- `navigation-menu.tsx`
- `pagination.tsx`
- `popover.tsx`
- `progress.tsx`
- `radio-group.tsx`
- `resizable.tsx`
- `scroll-area.tsx`
- `select.tsx`
- `separator.tsx`
- `sheet.tsx`
- `sidebar.tsx`
- `skeleton.tsx`
- `slider.tsx`
- `sonner.tsx`
- `spinner.tsx`
- `switch.tsx`
- `table.tsx`
- `tabs.tsx`
- `textarea.tsx`
- `toggle-group.tsx`
- `toggle.tsx`
- `tooltip.tsx`

### Included reference page patterns

- `source/app/login-client.tsx`
- `source/app/students-client.tsx`
- `source/app/student-dialog.tsx`
- `source/app/scan-client.tsx`
- `source/app/invoices-client.tsx`

These reference pages show how the components should actually be composed in a real app.

---

## 2. How To Use This Folder

If you are building a new project:

1. Use a Next.js app.
2. Copy this folder’s `source/` files into the new app as needed.
3. Reuse the included components instead of rebuilding them.
4. Keep the design system intact.
5. Only customize branding first.

This folder is meant to be dropped into a new repo as the design system pack.

---

## 3. What The AI Should Do

If you are the AI working in a new repo with this folder:

1. Read this file first.
2. Reuse the included component system.
3. Match the same spacing, sizing, density, and loading behavior.
4. Ask the user only for the brand inputs if they have not been provided yet.
5. Build new pages by composing the existing primitives and patterns.
6. Do not invent a different visual language unless the user explicitly asks for it.

---

## 4. What The AI Should Ask The User

If these are not already defined, ask for:

- product name
- logo or logo direction
- primary brand color
- optional secondary accent color
- app icon or favicon if needed

Only ask for additional design input if absolutely necessary.

Do not ask broad open-ended design questions if the system already answers them.

---

## 5. Design Direction

The `instant` design system should feel:

- compact
- premium
- operational
- clean
- neutral-first
- quietly polished

It should not feel:

- generic default shadcn
- airy consumer SaaS
- marketing-heavy
- flashy
- overly colorful
- oversized

This is a practical admin system with strong discipline in spacing and component use.

---

## 6. Core Visual Rules

### Layout

- Use sidebar + sticky top header for authenticated app screens.
- Use padded main content.
- Use cards for major page sections.
- Use tables for structured operational data.
- Keep spacing compact and consistent.

### Typography

- Keep shell titles compact.
- Keep page titles strong but not oversized.
- Use small body text and muted helper text.
- Preserve dense, readable admin typography.

### Color

- Most surfaces should stay neutral.
- Accent colors should be used sparingly.
- Brand color should mostly appear in primary actions, icon chips, badges, and emphasis.
- Destructive colors should be clear but controlled.

### Shape

- Use rounded cards, rounded controls, rounded pills.
- Keep the radius system consistent across the app.

### Motion

- Motion should be minimal and useful.
- Use subtle hover lift, hover shadow, spin, pulse, and blur only where appropriate.
- Do not add decorative motion for its own sake.

---

## 7. Component Rules

### Buttons

- Compact, rounded, and icon-friendly
- Primary buttons should feel solid and controlled
- Secondary actions should usually be outline or ghost
- Avoid oversized CTA styling unless the page genuinely needs it

### Cards

- Default container for sections, forms, tables, and steps
- Should feel light, structured, and calm

### Inputs

- Compact height
- Soft filled or muted feel
- Clear focus ring
- No oversized or loud form controls by default

### Tables

- Dense and operational
- Clear row hover state
- Tight padding
- Built for real admin usage, not presentation fluff

### Badges

- Small pill indicators
- Used for status, counts, and metadata

### Dialogs

- Compact and practical
- Used for CRUD forms and confirmations

### Sidebar

- Core part of the system shell
- Keep navigation simple and operational

---

## 8. Loading And Feedback Rules

This system uses restrained, inline loading.

### Default loading behavior

- Prefer inline spinners in buttons
- Prefer short loading labels like:
  - `Saving...`
  - `Loading...`
  - `Scanning...`
  - `Signing in...`

### Async feedback

- Use toast loading, success, and error feedback where appropriate
- Keep messages short and clear

### Skeletons

- Use only when genuinely helpful
- Do not overuse skeleton screens if a simple spinner is enough

### Validation

- Keep validation messages short
- Use destructive color carefully
- Keep error styling visually consistent with the rest of the system

---

## 9. Brand Customization Rules

Safe to change:

- product name
- logo
- favicon/app icon
- primary brand color
- optional secondary accent color
- product-specific copy

Do not change early if you want the same `instant` feel:

- spacing rhythm
- component sizes
- table density
- card structure
- loading behavior
- radius language
- shell layout

The fastest way to preserve the system is:

- change branding first
- keep structure second
- build product pages third

---

## 10. Files That Matter Most

If you need to inspect the design system in code, start here:

- `source/app/globals.css`
- `source/app/layout.tsx`
- `source/components/ui/button.tsx`
- `source/components/ui/card.tsx`
- `source/components/ui/input.tsx`
- `source/components/ui/table.tsx`
- `source/components/ui/badge.tsx`
- `source/components/ui/spinner.tsx`
- `source/components/ui/skeleton.tsx`
- `source/components/ui/sidebar.tsx`
- `source/components/app-sidebar.tsx`
- `source/components/dashboard-layout.tsx`

If you need to inspect real composition patterns, start here:

- `source/app/students-client.tsx`
- `source/app/student-dialog.tsx`
- `source/app/scan-client.tsx`
- `source/app/invoices-client.tsx`
- `source/app/login-client.tsx`

---

## 11. Rules For Building New Pages

When creating a new page:

1. Reuse the existing shell and primitives.
2. Choose the closest existing pattern first:
   - table page
   - dialog form
   - settings card page
   - process step page
3. Keep the design compact and operational.
4. Add only the product-specific data, fields, and actions.
5. Keep loading, empty, success, and error states consistent with the included patterns.

Do not start from a blank design direction unless explicitly told to.

---

## 12. Rules For Reviewing AI Output

A page is on-system if:

- it feels compact, not airy
- it mostly uses cards and tables correctly
- the typography feels small and disciplined
- the colors stay neutral-first
- the controls feel like part of the same family
- the loading states are inline and lightweight
- it could sit beside the included example pages without looking off

If a page feels too generic, too large, too colorful, or too decorative, revise it.

---

## 13. Default AI Prompt

Use this prompt if you want another AI to build with this system:

```text
Read `INSTANT.md` first and follow it as the design-system source of truth.

Use the existing components and patterns included in this folder. Do not redesign the interface from scratch and do not default to generic shadcn styling.

Build the requested page or feature using the existing design language:
- compact premium admin UI
- neutral-first palette
- rounded cards and controls
- dense but clean tables
- compact forms
- sticky header + sidebar shell
- subtle hover states
- inline spinner loading states
- toast-based async feedback

If branding inputs are missing, ask only for:
- product name
- logo
- primary brand color
- optional secondary accent color

Keep the structure, spacing, sizing, and interaction style aligned with this system.
```

---

## 14. Important Note

This folder contains the design system source and component layer.

It is intended for reuse inside a compatible Next.js app.

The components are included here. The design rules are included here. The composition patterns are included here.

So if this folder is dropped into a new repo and the AI reads this file first, it should understand:

- what components exist
- where they are
- how they should look
- how they should behave
- what it is allowed to customize
- what it should keep fixed

That is the purpose of `instant`.
