# minus31_blog

This repository contains the Gatsby source for https://minus31.github.io/.

## Push and publish

- Commit site updates and push them to `origin/main` unless the owner specifies another branch.
- The workflow at `.github/workflows/pages.yml` runs on pushes to `main` and can be started manually from the Actions tab. It builds the site, checks the homepage, CV, and blog archive, then deploys `public/` to GitHub Pages.
- Set the repository's **Settings → Pages → Source** to **GitHub Actions** to use the workflow.
- Until the workflow is active, the existing publishing process is `npm run deploy`. It builds the site and pushes `public/` to the `deploy` branch. During this transition, GitHub Pages should use the root of `deploy` as its publishing source.
- After publishing, check the deployment result in GitHub Actions and verify the changed page on the live site. Confirm the source push and the live deployment separately.
