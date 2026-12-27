# Trader Bulbul — Netlify-ready website

Static multi-page website with a Decap CMS admin area, favicon and Formspree contact intake.

## Pages
- Home, About, Approach, Research, Mentorship, Contact, Legal
- `/admin/` — private content editor for research articles and uploaded images

## Deploy
1. Create a GitHub repository and push the complete contents of this folder to its `main` branch.
2. In Netlify, import that GitHub repository. This is a static site: leave the build command empty and set the publish directory to `.` (repository root).
3. In `admin/config.yml`, replace:
   - `YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME` with the actual GitHub owner/repository.
   - `YOUR-NETLIFY-SITE` with the actual Netlify site hostname.
4. Commit and push the edited config file.
5. Configure GitHub OAuth for Decap CMS using Netlify:
   - In GitHub, open **Settings → Developer settings → OAuth Apps → New OAuth App**.
   - Set the Authorization callback URL to `https://api.netlify.com/auth/done`.
   - Save the GitHub Client ID and generate a Client Secret.
   - In Netlify, open your site **Project configuration → Security → OAuth → Install provider**, choose GitHub, and enter the Client ID and Client Secret.
   - Keep the GitHub repository private if desired, and grant your own GitHub account write access to it.
6. Open `https://YOUR-NETLIFY-SITE.netlify.app/admin/` and sign in with the GitHub account that has write access to the repository.

The GitHub backend is used instead of Netlify Git Gateway because Netlify currently marks Git Gateway deprecated for new configurations. The GitHub backend requires editors to have repository push access.

## Use the admin
1. Open `/admin/` and authenticate with GitHub.
2. Choose **Research Journal → Research Posts**.
3. Add a title, publication date, category, status, short summary, research details, optional image, tags, methodology and limitations.
4. Save/publish. Published posts appear on the public Research page; Draft posts remain hidden.
5. Images uploaded through the CMS are committed under `assets/uploads/` in the Git repository.
6. Publishing commits changes to GitHub and triggers a Netlify deploy.

The CMS edits `content/research.json`; the public Research page reads this file.

## Contact form
The contact form submits directly to `https://formspree.io/f/xdezyjrv`. Confirm the form is active in Formspree and test a real submission after deployment.

## Before launch
- Replace social profile placeholders in `contact.html`.
- Confirm mentorship format, prerequisites, duration, availability and pricing.
- Publish only genuine research with clear methodology and limitations.
- Complete and legally review `legal.html`.
- Test the CMS login and Formspree form after deployment.
- Protect your GitHub account with strong authentication; never put OAuth secrets in website files.
- Back up the GitHub repository.

## Branding
Black and white only, no accent colour. Uses Space Grotesk, Inter and DM Mono. Your supplied TB logo is used for the site mark and favicon.
