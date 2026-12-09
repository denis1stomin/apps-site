# Apps site

Static Astro site for `apps.denis1stomin.com`. It contains the app index, support pages, and privacy policies for Skelefilm and RexGrab.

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
3. Check that the Skelefilm support page links to `skelefilm@denis1stomin.com`.
4. In **Settings → Pages**, add the custom domain `apps.denis1stomin.com` to this repository. Check current DNS records for `apps` before editing. In REG.RU, set `apps` to a `CNAME` pointing to `denis1stomin.github.io.`. Then enable **Enforce HTTPS** once GitHub has issued the certificate.
5. Check each app’s support and privacy links in a signed-out browser and on a phone. Keep existing in-app policy links reachable from submitted builds.

| App | Marketing URL | Support URL | Privacy Policy URL |
| --- | --- | --- | --- |
| Skelefilm | `https://apps.denis1stomin.com/skelefilm/` | `https://apps.denis1stomin.com/skelefilm/#support` | `https://apps.denis1stomin.com/skelefilm/privacy/` |
| RexGrab | `https://apps.denis1stomin.com/rexgrab/` | `https://apps.denis1stomin.com/rexgrab/#support` | `https://apps.denis1stomin.com/rexgrab/privacy/` |

See [GitHub's custom-domain instructions](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site#configuring-a-subdomain).
