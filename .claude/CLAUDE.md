# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the website for Collegium Pedale Cantorum (fahrradchor.de), a German cycling choir that tours with bicycles each summer. The site is built with SvelteKit 3 (Svelte 5), uses Tailwind CSS 4 for styling, and is deployed on Vercel.

## Tech Stack

- **Framework**: SvelteKit 3 with Svelte 5 (modern runes syntax)
- **Styling**: Tailwind CSS 4 (using `@theme` directive, not traditional config file)
- **Content**: MDsveX 1 for Markdown content with templates
- **Images**: `@sveltejs/enhanced-img` for optimized image handling
- **Deployment**: Vercel with `@sveltejs/adapter-vercel`
- **Package Manager**: pnpm

## Development Commands

```bash
# Install dependencies
pnpm install

# Development server
pnpm dev

# Type checking
pnpm check              # Single run
pnpm check:watch        # Watch mode

# Linting and formatting
pnpm lint               # Run prettier check and eslint
pnpm format             # Format all files with prettier

# Build
pnpm build              # Production build
pnpm preview            # Preview production build
```

## Architecture

### Directory Structure

- `src/routes/` - SvelteKit file-based routing
  - `+page.svelte` - Landing page
  - `+layout.svelte` - Root layout with navigation and footer
  - `konzerte/` - Concert listing and individual concert pages
  - `chronik/`, `impressum/`, `datenschutz/`, `intern/` - Other pages
- `src/lib/` - Reusable components and utilities
  - `components/` - Svelte components (prefixed with `Cpc`)
  - `konzerte/` - Concert Markdown files (`.md`)
  - `img/` - Images and gallery assets
  - `server/` - Server-side utilities (Vercel Blob integration)

### Content Management: Concert System

Concert information is managed through Markdown files in `src/lib/konzerte/`:

- Each concert is a `.md` file with frontmatter metadata
- Template is picked with `template: konzert` in frontmatter, which maps to `KonzerteLayout.svelte`
- Frontmatter fields: `title`, `start`, `end`, `venue`, `street`, `plz`, `place`, `link`
- Files are loaded via `import.meta.glob()` in `konzerte/+page.server.ts`
- Concerts are automatically sorted and split into past/future events

### MDsveX Configuration

MDsveX 1 runs as a Vite plugin in `vite.config.ts` with templates:

- `konzert` template → `src/lib/KonzerteLayout.svelte`
- Default template → `src/lib/MarkdownLayout.svelte`
- Supported extensions: `.md`, `.svx`
- MDsveX 1 syntax is not CommonMark: `*bold*`, `_italic_` (`**x**` renders as nested bold). Bare URLs/emails are not auto-linked; write `[text](url)`. Prettier is disabled for `src/**/*.{md,svx}` because it would rewrite this syntax.

### Styling with Tailwind CSS 4

Tailwind configuration is in `src/app.css` using the new `@theme` directive:

- Custom color palette: `cpc-*` and `cpcAnalog-*` (100-900 shades)
- Custom font: Mulish (self-hosted in `/static/fonts/`)
- Typography and container-queries plugins enabled
- No separate `tailwind.config.js` file - all config in CSS

### Component Conventions

All reusable components are prefixed with `Cpc` (Collegium Pedale Cantorum):

- `CpcH2`, `CpcParagraph`, `CpcSection` - Layout components
- `CpcInfoBox`, `CpcImageTextBlock`, `CpcGalleryGrid` - Content components
- `CpcButtonLink`, `CpcAudio`, `CpcTimeRestricted` - Interactive components

Components use Svelte 5 runes syntax (`$props`, `$state`, `{@render children()}`).

### Image Handling

Images use `@sveltejs/enhanced-img`:

- Import with `?enhanced` query parameter for optimization
- Use `<enhanced:img>` component in templates
- Gallery images loaded via `import.meta.glob()` with `eager: true` and `query: { enhanced: true }`

### Server Integration

Vercel Blob storage integration in `src/lib/server/blob.ts`:

- Uses `BLOB_READ_WRITE_TOKEN` environment variable
- Voters are stored as HMAC ids (`src/lib/server/voterId.ts`), never as names
- `download()` function fetches data from Vercel Blob storage

## Key Technical Details

### SvelteKit Configuration

- Configured via the `sveltekit({...})` plugin in `vite.config.ts` (there is no `svelte.config.js`)
- Adapter: Vercel (`@sveltejs/adapter-vercel`)
- CSP enabled with `script-src: ['self']`; reports go to `/csp-report`
- Environment variables are declared in `src/env.ts` and imported from `$app/env/private` / `$app/env/public`
- `/intern` is guarded by the token check in `src/hooks.server.ts` (covers form actions too)

### TypeScript

- Strict mode enabled
- Extends `$app/tsconfig`; TypeScript 6 (Kit 3 supports ^6 or >=7.1)
- `$lib` is gone: import via `#lib/...` (package.json `imports`), `.ts` files with extension

### Vite Plugins

1. `@tailwindcss/vite` - Tailwind CSS 4 integration
2. `enhancedImages()` - Image optimization
3. `mdsvex()` - Markdown documents
4. `sveltekit()` - SvelteKit integration (also holds the Vitest `test` config)

### ESLint Configuration

Flat config format using:

- TypeScript ESLint
- Svelte plugin
- Prettier integration
- Includes `.gitignore` patterns

## Code Style Rules

- **No empty `alt` attributes**: Do not add `alt=""` to images. Either provide a meaningful alt text or omit the attribute entirely.
