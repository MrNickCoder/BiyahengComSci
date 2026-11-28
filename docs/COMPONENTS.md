# Components and interaction

- `Navbar` provides route links and an accessible compact-screen menu.
- `HeroIntro` presents the route origin and student introduction.
- `JourneyExplorer` renders the configured stops and provides live keyword search and milestone filtering.
- `CloudPaperCard` shows a Markdown post preview as a ruled paper sheet above a cloud silhouette; each card links to its full post.
- `PostCarousel` provides touch/trackpad horizontal scrolling, a visible native scrollbar, and overflow-aware arrow controls for milestone sections with multiple notes.
- `MarkdownRenderer` renders GFM and sanitized HTML, including responsive Markdown and HTML images.
- `ParallaxClouds` and `useParallax` move clouds at different scroll speeds and guide the sun from right to left along a gentle sunrise-to-sunset arc, updating once per animation frame and honoring reduced-motion preferences.
- `JeepneyProgressBar` and `useActiveMilestone` keep the active route stop and jeepney position in sync with scroll. Stop buttons scroll to the shared milestone section IDs.
- `JeepneyFooter` draws the illustrated terminal and links to the required pages.
- `ContactForm` opens an email draft locally; it does not claim to submit to a server.

The scrolling progress uses the document's scrollable height. The active stop is based on the last milestone section whose top passes 38% of the viewport height. Both handlers are passive and frame-throttled.
