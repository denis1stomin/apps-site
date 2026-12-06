# Apps site

Static Astro site for `apps.denis1stomin.com`. It contains the app index, Skelefilm support, and the Skelefilm privacy policy.

## Local development

Use Node.js 24 and run:

```sh
npm install
npm run dev
npm run build
```

The build produces `dist/`. Commit the generated `package-lock.json` after the first successful install.

## GitHub Pages

1. Create the public repository `denis1stomin/apps-site`. Commit and push the contents of this folder to `main`.
2. In that repository, select **Settings → Pages → Source → GitHub Actions**. Run **Deploy apps site** if the first push preceded Pages setup.
3. Confirm the public support contact. The draft uses the existing Skelefilm GitHub Issues link. To use a monitored public mailbox, set the repository Actions variable `SUPPORT_EMAIL` and run the workflow again. Send a test message before listing the mailbox.
4. In **Settings → Pages**, add the custom domain `apps.denis1stomin.com` to this repository. Check current DNS records for `apps` before editing. In REG.RU, set `apps` to a `CNAME` pointing to `denis1stomin.github.io.`. Then enable **Enforce HTTPS** once GitHub has issued the certificate.
5. Check both App Store links in a signed-out browser and on a phone. Keep the existing in-app policy link reachable if it is already in the submitted build.

- Support URL: `https://apps.denis1stomin.com/skelefilm/`
- Privacy Policy URL: `https://apps.denis1stomin.com/skelefilm/privacy/`

See [GitHub's custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-a-subdomain).
