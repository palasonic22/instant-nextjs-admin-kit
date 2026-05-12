# Instant Design Starter

Read `INSTANT.md` first.

That file is the single master instruction file for this folder.

This folder contains:

- the reusable component source
- the styling source
- the shell/layout pieces
- reference page patterns

If an AI is using this folder, it should treat `INSTANT.md` as the main design-system source of truth.

---

## Setup Instructions

This kit is meant to be dropped into a new Next.js project. Follow these steps:

### 1. Create a new Next.js project

```bash
npx create-next-app@latest my-app --typescript --tailwind --app --src-dir
```

### 2. Install dependencies

```bash
npm install @tabler/icons-react sonner class-variance-authority radix-ui cmdk clsx tailwind-merge react-day-picker embla-carousel-react input-otp next-themes react-resizable-panels recharts tw-animate-css @base-ui/react vaul
```

### 3. Copy the source files

Copy the contents of this folder's `source/` directory into your new project's `src/` directory. This includes:

- `source/app/` — pages, globals.css, and reference page patterns
- `source/components/` — UI primitives + layout components
- `source/hooks/` — custom hooks
- `source/lib/` — utility functions

### 4. Configure the path alias

Ensure your `tsconfig.json` has the `@/*` path alias pointing to `src/`:

```json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### 5. Start building

Customize branding first (product name, logo, primary color), then build new pages by composing the existing components and following the included reference patterns.

---

## Key files

- `INSTANT.md` — design system rules, AI instructions, everything about how things should look and behave
- `source/app/globals.css` — CSS theme tokens, colors, spacing, radius system
- `source/components/ui/` — all UI primitives (50+ components)
- `source/app/*-client.tsx` — reference page patterns showing how to compose components
