# Security

## Content rendering

Remote Markdown is parsed and sanitized before display. `rehype-raw` enables normal HTML content; `rehype-sanitize` removes unsafe elements, attributes, and protocols. Images are limited to HTTP(S) and repository-relative sources by the image resolver.

## Revalidation secrets

`REVALIDATE_SECRET` protects `/api/revalidate`. Store it as an encrypted Vercel environment variable and in the GitHub webhook or Actions workflow, never in content or source code.

For a GitHub webhook, send the secret in the webhook payload configuration and use the endpoint's HMAC verification. Bearer secrets are also supported for GitHub Actions workflows.

## GitHub access

Use no token for the public content repository. For a private repository, create a fine-grained token limited to read-only Contents access for that repository. Never expose `GITHUB_TOKEN` to client components or `NEXT_PUBLIC_*` variables.
