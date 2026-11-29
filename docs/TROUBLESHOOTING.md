# Troubleshooting

## Remote posts do not appear

Verify these values:

- `CONTENT_REPO_OWNER=MrNickCoder`
- `CONTENT_REPO_NAME=BiyahengComSciContents`
- `CONTENT_REPO_BRANCH=main`
- `CONTENT_REPO_PATH=contents`

Restart the Next.js development server after changing `.env.local`.

## Frontmatter errors

Check that every post contains a valid `title`, `slug`, `milestone`, `date`, `summary`, and tags array. Milestone values must be exactly `1st-year`, `2nd-year`, `3rd-year`, `4th-year`, `ojt`, or `reflection`. Slugs may contain lowercase letters, numbers, and hyphens only.

## Duplicate posts

Two Markdown files cannot use the same `slug`. Rename or remove the duplicate slug.

## Images do not load

Use an absolute HTTP(S) URL or a path relative to the Markdown file. For a repository image at `contents/images/photo.jpg`, use `![Photo](images/photo.jpg)` inside a post in `contents/`.

## Webhook does not refresh content

Confirm `REVALIDATE_SECRET` matches in Vercel and the webhook/workflow. Verify the webhook sends `POST` to `/api/revalidate`. A successful request should return `200`; `401` indicates a secret mismatch.
