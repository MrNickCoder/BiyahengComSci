# Vercel deployment

## Project setup

1. Import this repository into Vercel and keep the standard Next.js build and output settings.
2. Set the environment variables for Preview and Production:

   | Variable | Required | Purpose |
   | --- | --- | --- |
   | `CONTENT_REPO_OWNER` | If loading posts | GitHub owner of the content repository |
   | `CONTENT_REPO_NAME` | If loading posts | Content repository name |
   | `CONTENT_REPO_BRANCH` | If loading posts | Branch to read |
   | `CONTENT_REPO_PATH` | If loading posts | Folder containing `.md` posts |
   | `GITHUB_TOKEN` | Private source only | Read-only token for the content repository |
   | `REVALIDATE_SECRET` | Yes for webhook | Long random secret used to authorize cache revalidation |
   | `NEXT_PUBLIC_CONTACT_EMAIL` | Optional | Contact email opened by the contact form |

3. Deploy. The runtime reads the Markdown tree and each post through GitHub's API. Configure a token with the least repository access required if the source is private.

## Automatic content refresh

GitHub-backed fetches are cached for 60 seconds. To refresh immediately after a content commit, configure a webhook or GitHub Actions workflow in the **content repository** to send:

```http
POST https://YOUR-DEPLOYMENT.vercel.app/api/revalidate
Authorization: Bearer YOUR_REVALIDATE_SECRET
```

For a native GitHub webhook, set its webhook secret to the same value and the endpoint verifies GitHub's `X-Hub-Signature-256` HMAC over the request body. For an Actions workflow, store the value in an encrypted secret and send the bearer header shown above. Keep the secret out of the repository. The endpoint returns `401` for missing or incorrect credentials and `500` if it is not configured. A successful request expires the shared content fetch tag and revalidates the home and post routes. The webhook does not redeploy the app.

## Validation and local boot

Run `npm run typecheck` and `npm run build` before deployment. For local setup, copy `.env.example` to `.env.local`. If all four repository settings are unset, the site loads with an empty journey; set all four to display GitHub-hosted posts. A partial configuration or a configured remote-source failure is reported as an error.
