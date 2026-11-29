# Components and interaction

- `Navbar` provides route links, an accessible compact-screen menu, and the shared jeepney mark.
- `HeroIntro` presents the route origin, student introduction, profile photo, and understated journey stats.
- `JourneyExplorer` renders the configured stops and provides live keyword search and filtering by post tags.
- `CloudPaperCard` shows a Markdown post preview as a ruled paper sheet above a cloud silhouette and opens the full entry in a modal.
- `PostCarousel` provides horizontal scrolling without a visible scrollbar, with centered responsive card columns and overflow-aware previous/next buttons for milestone sections with multiple notes.
- `MarkdownRenderer` renders GFM and sanitized HTML, including responsive Markdown and HTML images.
- `PostModal` presents the selected Markdown entry in an accessible, dismissible reader without leaving the journey page.
- `ParallaxClouds` and `useParallax` move clouds at different scroll speeds and guide the sun from right to left along a gentle sunrise-to-sunset arc, updating once per animation frame and honoring reduced-motion preferences.
- `JeepneyProgressBar` and `useActiveMilestone` keep the active route stop, track fill, and shared jeepney icon in sync with scroll. Stop buttons scroll to the shared milestone section IDs.
- `JeepneyFooter` places the route reflection beside the illustrated jeepney in a responsive two-column terminal layout.
- `ContactForm` opens an email draft locally; it does not claim to submit to a server.

The active stop is based on the last milestone section whose top passes 38% of the viewport height. The route marker and fill are measured against the active stop and track, then recalculated on resize.

The interface colors are centralized in `src/app/globals.css` as the four-color journey palette.
