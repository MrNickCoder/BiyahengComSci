# Content and render data flow

## Remote fetch pipeline

1. `GitHubMarkdownRepository` reads `CONTENT_REPO_OWNER`, `CONTENT_REPO_NAME`, `CONTENT_REPO_BRANCH`, and `CONTENT_REPO_PATH`.
2. The GitHub Git tree API is requested recursively and cached for 60 seconds under the `github-content` cache tag.
3. Files below `<CONTENT_REPO_PATH>/` ending in `.md` are fetched individually.
4. `parseMarkdownPost` validates frontmatter, normalizes the date, and creates a typed `BlogPost`.
5. `JourneyExplorer` groups posts by milestone and applies keyword/tag filters.
6. `CloudPaperCard` opens the complete typed post in `PostModal`; `MarkdownRenderer` converts the Markdown body safely.

The same repository instance also backs direct `/posts/[slug]` routes, but homepage cards remain modal-first.

## Image resolution

- Absolute `http://` or `https://` image URLs are used directly.
- Relative Markdown and HTML paths resolve beside the `.md` file.
- Paths beginning with `/` resolve from the content repository raw-content root.
- Markdown and raw HTML are sanitized before rendering.
