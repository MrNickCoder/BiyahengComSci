# Architecture

## Overview

The app is a Next.js App Router project. Server components retrieve typed posts through a repository interface; interactive route navigation, search, filters, and parallax are small client components.

```text
GitHub content repository
        │ Git tree + Markdown (fetch cache: 60 seconds)
        ▼
GitHubMarkdownRepository ── empty post list when remote config is absent
        │
        ▼
parseMarkdownPost ── validate frontmatter ── BlogPost
        │
        ├── Home server route ── JourneyExplorer / CloudPaperCard ── PostModal / MarkdownRenderer
        └── Direct /posts/[slug] URL ── MarkdownRenderer

Content push ── authenticated POST /api/revalidate
        └── clear github-content tag + revalidate journey and post pages
```

## Principles in the implementation

- **SRP:** Types and milestones live in `src/types/` and `src/config/`; remote access is in `src/services/`; parsing and image URI resolution are in `src/lib/`; visual features are composed from focused components.
- **Open/Closed and dependency inversion:** UI routes use the `PostRepository` interface. `GitHubMarkdownRepository` is the current implementation; a different source can implement the same contract without changing the route UI.
- **DRY:** `MILESTONES` is the single source for the seven numbered stops, descriptions, section IDs, route labels, and filters.
- **KISS:** Posts are Markdown files in Git. Small hooks handle scroll position and parallax without a state library or animation dependency.

Remote settings are all-or-nothing. If all `CONTENT_REPO_*` settings are absent, the repository returns an empty post list and the journey renders its empty states. A partial configuration reports which settings are missing. If a configured GitHub request fails or Markdown is invalid, the error is surfaced.
