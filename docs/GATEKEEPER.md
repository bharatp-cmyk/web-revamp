# Gatekeeper guide

You curate; everyone contributes. Nothing goes live without your approval.

## Daily flow

1. Someone submits a post on the website (`/contribute/`) or through **Issues › New issue** on GitHub.
2. You get an email (from the Google Sheet script) and a new issue appears with the label **pending**.
3. Open the issue. Read it. Edit the text in the issue if needed (click `…` › Edit).
4. Happy? Add the label **approved**. The site publishes it, comments on the issue and closes it. Live in about two minutes.
5. Not suitable? Comment why and close the issue. Nothing is published.

## Undo a published post

Open the file under `src/content/…`, click the bin icon, commit. Or in **Commits**, open the publish commit and click **Revert**. The site republishes without it.

## Feature a case study on the homepage

Open its file in `src/content/case-studies/` and set `featured: true`.

## First-time setup (once)

1. **Settings › Pages › Build and deployment › Source: GitHub Actions.**
2. **Actions › Set up labels › Run workflow** (creates approved, pending, corner, insight, case-study, testimonial).
3. Forms: follow `apps-script/README.md`, then paste the web app address into `formEndpoint` in `src/data/site.json`.

## Rules of thumb

- Client names and numbers only if the client has agreed.
- No personal data of others in posts.
- Videos go on YouTube (unlisted) and are linked, not uploaded.
