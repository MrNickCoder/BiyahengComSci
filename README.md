# Biyaheng CS

A responsive Computer Science journey blog built with the Next.js App Router, TypeScript, Tailwind CSS, and Git-backed Markdown content. There is no CMS.

## Run locally

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

With the GitHub content variables left unset, the local development server loads example posts from `content-fallback/`. To use the remote source, set all four `CONTENT_REPO_*` values in `.env.local`; set `GITHUB_TOKEN` too for a private content repository. The token must have read access to that repository. Vercel deployments require the remote repository variables and never fall back to local examples.

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` before deploying.

## Project map

- `src/config/milestones.ts` is the canonical Point 1–7 route configuration.
- `src/services/githubPostRepository.ts` implements the `PostRepository` and provides the local-only-unconfigured fallback.
- `src/lib/markdown.ts` validates frontmatter and creates typed posts.
- `src/app/posts/[slug]/page.tsx` renders each full Markdown entry.
- `content-fallback/` contains example posts for local bootstrapping; it is not the remote content source.
- `docs/` explains the architecture, content format, UI mechanics, and Vercel deployment.

## Contact and revalidation

The contact form opens the visitor's email application; it does not transmit or store messages. Set `NEXT_PUBLIC_CONTACT_EMAIL` to the address to use.

The authenticated `POST /api/revalidate` endpoint clears the shared Markdown fetch cache and revalidates the journey and post routes. Set `REVALIDATE_SECRET` and configure the content-repository webhook or an Actions workflow to call the endpoint after content changes. See [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

## Documentation

- [Architecture](./docs/ARCHITECTURE.md)
- [Components](./docs/COMPONENTS.md)
- [Content guide](./docs/CONTENT_GUIDE.md)
- [Data flow](./docs/DATA_FLOW.md)
- [Deployment](./docs/DEPLOYMENT.md)
- [Security](./docs/SECURITY.md)
- [Testing](./docs/TESTING.md)
- [Text styling](./docs/TEXT_STYLING.md)
- [Troubleshooting](./docs/TROUBLESHOOTING.md)

## Deploy

Import the project into Vercel, configure the environment variables for the target environment, and deploy. Remote repository settings are required for Vercel; the fallback exists for a convenient local first boot.
