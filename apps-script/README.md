# Forms: Google Sheet + email + GitHub issues

1. Open the Google Sheet for website submissions. **Extensions › Apps Script**.
2. Replace the code with `Code.gs` from this folder. Save.
3. Run `setup` once (Run ▶). Allow the permissions it asks for. It creates the tabs **Contact**, **Contributions** and **Settings**. A **Feedback** tab appears with the first feedback.
4. In the **Settings** tab, set who receives emails (`notify_default`, per-topic rows, `notify_contributions`, `notify_feedback`). Assessment requests from the Data Maturity Assessment page arrive in **Contact** with the topic *Data Maturity Assessment*; add a row `notify_Data Maturity Assessment` to send those to someone else as well.
5. For contributions to become GitHub issues: **Project Settings › Script properties**, add
   - `GITHUB_REPO` = `bharatp-cmyk/web-revamp`
   - `GITHUB_TOKEN` = a fine-grained GitHub token with **Issues: read and write** on this repository only. Create it yourself in GitHub › Settings › Developer settings. Never put it in the website.
6. **Deploy › New deployment › Web app**: execute as *Me*, access *Anyone*. Copy the web app URL.
7. Paste the URL into `formEndpoint` in `src/data/site.json` and commit.

Moving to the organisation account later: copy the sheet, paste the same code, redeploy, update `formEndpoint`.
