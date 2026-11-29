# Testing guide

## Local validation

Run:

```bash
npm run typecheck
npm run lint
npm run build
```

Start the app with `npm run dev`, then verify:

- The homepage reads the remote post count.
- Cards open in the reader modal without changing the URL.
- The modal locks the page scroll and scrolls its own content.
- Closing the modal preserves the underlying page position.
- Carousel arrows work only when overflow exists.
- Progress stops align with the active milestone.
- Desktop and mobile navigation links work.

## Content validation

After pushing Markdown to the content repository, wait for the 60-second ISR interval or call the revalidation endpoint. Confirm frontmatter parses, milestone grouping is correct, images resolve, and fenced code blocks render with language labels.
