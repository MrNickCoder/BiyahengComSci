# Components and UI behavior

This guide explains how the interface is composed, what each component owns, and where to make common changes. Components follow the existing Next.js App Router split: pages and data loading stay server-rendered where possible, while components that need browser events or local state opt into the client runtime.

## Component map

```text
RootLayout
├── Navbar
├── ParallaxClouds ── useParallax
├── Current route
├── JeepneyFooter
└── JeepneyProgressBar ── useActiveMilestone

HomePage (server)
└── JourneyExplorer (client)
    ├── HeroIntro
    ├── Search and tag filter
    ├── Milestone sections from MILESTONES
    │   ├── CloudPaperCard
    │   └── PostCarousel (when a stop has multiple posts)
    └── PostModal
        └── MarkdownRenderer
            ├── CodeBlock (for fenced code)
            ├── TerminalBlock (for simulated terminal sessions)
            └── MermaidDiagram (for Mermaid fences)
```

The homepage loads posts on the server in `src/app/page.tsx`, then passes the typed `BlogPost[]` into `JourneyExplorer`. The browser does not fetch the Markdown repository itself. The explorer owns only temporary presentation state: search text, selected tag, and the post currently open in the reader.

## Layout components

### `Navbar`

**File:** `src/components/layout/Navbar.tsx`  
**Runtime:** Client component

Renders the site identity, shared jeepney mark, desktop links, and mobile menu.

- The route list is declared once in the component and used for desktop and mobile navigation.
- The current route is read with `usePathname`; the matching link receives an active visual marker and `aria-current="page"` in both navigation layouts.
- The mobile menu is toggled by local `menuOpen` state and closes when a route is selected.
- The theme button is placed immediately after the Contact link on desktop and beside the menu button on mobile. It stores `light` or `dark` in `localStorage` and applies the selection through `html[data-theme]`.
- The menu button exposes `aria-expanded` and a state-specific accessible name.
- The header spans the viewport; its inner content is constrained to the shared site width.

Change the route list here when adding a top-level page. Keep both menu presentations driven by the same list.

### `JeepneyFooter`

**File:** `src/components/journey/JeepneyFooter.tsx`  
**Runtime:** Server component

Renders the closing message, two-column footer illustration, and copyright row. The main footer content stacks on narrow screens and places the text beside the jeepney on wider screens. The illustration is inline SVG, so it does not depend on a remote image request.

### `RootLayout`

**File:** `src/app/layout.tsx`  
**Runtime:** Server component

Wraps every route with global metadata, styles, navbar, parallax backdrop, footer, and fixed journey route bar. The body reserves bottom space for the fixed route bar so page content is not obscured.

The scrollbar palette and shared colors are defined in `src/app/globals.css` as:

| Token | Value | Use |
| --- | --- | --- |
| `journey-ice` | `#EEF5FF` | Light page and tag surfaces |
| `journey-mist` | `#B4D4FF` | Borders and subtle fills |
| `journey-sky` | `#86B6F6` | Scrollbar thumb and accents |
| `journey-teal` | `#176B87` | Interactive and high-contrast accents |

The selected color mode is persisted by `Navbar`. Dark-mode surface, text, paper, cloud, and scrollbar treatments are scoped to `html[data-theme="dark"]` in the same stylesheet; a first visit uses the light palette.

## Journey components

### `HeroIntro`

**File:** `src/components/journey/HeroIntro.tsx`  
**Props:** `{ postCount: number }`  
**Runtime:** Server component

Renders Point 1, the student introduction, journey statistics, profile image, and link to About. The post count comes from the same list used by the journey cards; edit the fixed profile details and copy here.

### `JourneyExplorer`

**File:** `src/components/journey/JourneyExplorer.tsx`  
**Props:** `{ posts: BlogPost[] }`  
**Runtime:** Client component

Coordinates homepage interactions and milestone content:

- **Search** matches post title, summary, and tags, without regard to letter case.
- **Tag filter** matches posts carrying the selected exact tag.
- **Final Reflection** follows search but deliberately ignores the tag filter.
- **Milestone rendering** iterates `MILESTONES`, skipping its introduction entry because `HeroIntro` renders Point 1.
- **Card selection** stores the selected post and opens `PostModal`.

The available tag options are derived from the post list, so adding a tag to content does not require adding a UI option manually.

### `CloudPaperCard`

**File:** `src/components/journey/CloudPaperCard.tsx`  
**Props:** `post`, `noteNumber`, `onRead`, and optional `className`  
**Runtime:** Server component

Displays a post preview as a ruled paper card over the decorative cloud silhouette. It shows the first tag, formatted date, title, optional cover image, summary, all tags, and note number. The **Read paper** button calls `onRead(post)`; it does not navigate away or own modal state.

Cloud and paper shapes are styled by `.cloud-wrapper`, `.cloud-backdrop`, and `.paper-sheet` in `globals.css`.

### `PostCarousel`

**File:** `src/components/journey/PostCarousel.tsx`  
**Props:** `{ label: string; children: ReactNode }`  
**Runtime:** Client component

Provides horizontal, snap-aligned post navigation for milestone sections with more than one card.

- The scrollbar is visually hidden; previous/next buttons are shown only when the row overflows.
- Button state is recalculated from viewport size and horizontal scroll position.
- Each button advances by one slide width plus the CSS grid gap.
- Native touch/trackpad horizontal scrolling and keyboard focus on the carousel region remain available.
- Smooth scrolling follows the user’s reduced-motion preference.

Slide sizing and responsive column count live in `.post-carousel-track` in `globals.css`.

### `JeepneyProgressBar`

**File:** `src/components/journey/JeepneyProgressBar.tsx`  
**Props:** None  
**Runtime:** Client component

Renders the fixed seven-stop route at the bottom of the viewport, including the route track, active stop, and jeepney image.

- `MILESTONES` supplies stop order, IDs, point numbers, and labels.
- On the home route, each stop smoothly scrolls to the matching section ID.
- On other routes, each stop links back to the matching homepage anchor.
- `aria-current="step"` identifies the active stop.
- The active marker and colored track fill are measured against the active stop; a `ResizeObserver` recalculates their positions when the route width changes.
- On non-home routes the route display defaults to the Introduction stop.

### `ParallaxClouds`

**File:** `src/components/journey/ParallaxClouds.tsx`  
**Runtime:** Client component

Provides decorative cloud, sun/moon, star, and cityscape elements behind page content. The wrapper is `aria-hidden` and ignores pointer input, so it does not interfere with navigation or reading. The skyline uses layered silhouettes and window details, with restrained light- and dark-theme colors.

Cloud and sun elements use `data-parallax-speed` and `data-parallax-sun` attributes consumed by `useParallax`. Cityscape groups use `data-cityscape-speed`; each skyline layer moves sideways at a different rate as page scroll progress changes. The SVG extends beyond the viewport edges to prevent gaps during movement. The hook batches scroll updates with `requestAnimationFrame` and disables parallax when reduced motion is requested.

## Post reader components

### `PostModal`

**File:** `src/components/post/PostModal.tsx`  
**Props:** `{ post: BlogPost | null; onClose: () => void }`  
**Runtime:** Client component

Uses the native modal `<dialog>` element to display the full post without changing the route.

- Resolves the milestone label from `MILESTONES` and displays the date, summary, tags, and rendered Markdown.
- Opening locks document body scrolling; the modal panel owns vertical scrolling and contains scroll chaining.
- Previous and next controls traverse the currently visible posts in journey-section order, keeping the dialog open and returning the reader panel to the top for each post. Controls disable at the start and end of the sequence.
- Closing with the X, Escape, or backdrop restores the body’s previous overflow style without programmatically moving the page to a new scroll position.
- The close button receives initial focus. Native dialog behavior keeps focus within the modal while it is open.
- The modal panel is constrained to the viewport height and has rounded, themed scrollbars.

### `MarkdownRenderer`

**File:** `src/components/post/MarkdownRenderer.tsx`  
**Props:** `{ post: BlogPost }`  
**Runtime:** Server component

Converts the post body with `react-markdown`, GitHub Flavored Markdown, and sanitized raw HTML. It customizes:

- `pre` blocks to extract a `language-*` class and route regular code to `CodeBlock`, terminal/console/shellsession fences to `TerminalBlock`, and Mermaid fences to `MermaidDiagram`.
- Images to resolve content-repository-relative URIs and display with Next.js `Image`.
- Links to use the site’s themed link style and open in a separate tab.

Sanitization configuration and image URI rules are covered in [Content guide](./CONTENT_GUIDE.md).

### `CodeBlock`

**File:** `src/components/post/CodeBlock.tsx`  
**Props:** `{ children: ReactNode; language?: string }`  
**Runtime:** Client component

Presents fenced Markdown code in a horizontally scrollable dark panel. It renders a language label (or `CODE` when no language is specified) and a copy button using the Clipboard API. This component does not perform syntax highlighting; the language is used as a label and CSS class.

Write code in the content repository with normal fenced Markdown:

~~~md
```java
System.out.println("Hello, World!");
```
~~~

### `TerminalBlock`

**File:** `src/components/post/TerminalBlock.tsx`
**Props:** `{ output: string }`
**Runtime:** Server component

Displays a fenced text block in a terminal-style panel. It is intentionally presentational: no commands are executed. Post authors provide command prompts and expected output in the Markdown source.

### `MermaidDiagram`

**File:** `src/components/post/MermaidDiagram.tsx`
**Props:** `{ chart: string }`
**Runtime:** Client component

Loads Mermaid in the browser and renders chart source from a `mermaid` Markdown fence. Mermaid strict security mode is enabled, and the renderer regenerates the chart when the site theme changes. Invalid syntax produces a visible error and exposes the source for correction.

### `ContactForm`

**File:** `src/components/layout/ContactForm.tsx`  
**Props:** `{ email: string }`  
**Runtime:** Client component

Validates name, email, and message fields in the browser, then opens a prefilled `mailto:` draft. It does not submit to an application API or store the message. The destination is supplied by `src/app/contact/page.tsx`.

## Hooks

### `useActiveMilestone`

**File:** `src/hooks/useActiveMilestone.ts`  
**Returns:** active milestone index (`number`)

Listens to passive scroll and resize events, coalescing measurements into an animation frame. A section becomes active when its top passes 38% of the viewport height. Section IDs and order come from `MILESTONES`.

### `useParallax`

**File:** `src/hooks/useParallax.ts`  
**Argument:** `RefObject<HTMLDivElement | null>`

Updates cloud, skyline, and sun transforms in a scheduled animation frame as the user scrolls. It caps cloud movement, moves skyline layers sideways at different speeds, maps the sun across the horizontal viewport using total page progress, recalculates on resize, and does no parallax work when reduced motion is requested.

## Routes and composition

| Route | File | Main responsibility |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Load posts and render `JourneyExplorer` |
| `/about` | `src/app/about/page.tsx` | Explain the journey and project |
| `/contact` | `src/app/contact/page.tsx` | Render contact details and `ContactForm` |
| `/posts/[slug]` | `src/app/posts/[slug]/page.tsx` | Render a directly requested post URL |

Homepage cards are modal-first. The direct post route remains available for bookmarked or shared URLs and uses the same `MarkdownRenderer`.

## Common changes

| Change | Edit |
| --- | --- |
| Add, reorder, or rename a journey stop | `src/config/milestones.ts`; ensure the post milestone type supports it |
| Change the homepage profile/stat content | `HeroIntro.tsx` |
| Change how search or tag filtering works | `JourneyExplorer.tsx` |
| Change card preview layout | `CloudPaperCard.tsx` and `.paper-sheet` styles |
| Change carousel slide widths or spacing | `globals.css` `.post-carousel-track` and `.post-carousel-slide` |
| Change the modal reader or page scroll lock | `PostModal.tsx` |
| Change Markdown features or image rendering | `MarkdownRenderer.tsx` |
| Change code panel behavior | `CodeBlock.tsx` and `.code-block-*` styles |
| Change stop detection or animation behavior | `useActiveMilestone.ts` / `useParallax.ts` |
| Change shared colors or scrollbar appearance | `globals.css` |

When modifying a user interaction, preserve its keyboard access and accessible labels, then run `npm run lint` and `npm run typecheck`. See [Testing guide](./TESTING.md) for a browser verification checklist.
