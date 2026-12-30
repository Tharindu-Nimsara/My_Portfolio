# Tharindu Nimsara Waidyathilake: portfolio

Built with Next.js, TypeScript and Tailwind CSS. Every page is static, so there is no database or server to look after.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Update the content

You do not need to touch the design to change the text.

| To change | Edit |
|---|---|
| Email, phone, WhatsApp number and message, LinkedIn, SEO title | `src/content/site.ts` |
| Projects | `src/content/projects.ts` |
| Skills, roles, education, certificates | `src/content/profile.ts` |
| CV | Edit `cv/cv.html`, open it in Chrome or Edge, press Ctrl+P, and save as PDF (A4, background graphics on) over `public/Tharindu-Waidyathilake-CV.pdf` |
| Images | `public/images/` |

You can edit these files on github.com from your phone or laptop. Vercel publishes each change on its own, usually within a minute or two.

Before pushing larger changes, run:

```bash
npm run lint && npm run typecheck && npm run build
```

## Publish on Vercel

1. Push this folder to a GitHub repository.
2. On vercel.com, sign in with GitHub, choose **Add New > Project**, and import the repository. The default settings are correct.
3. In **Settings > Domains**, add your domain and copy the DNS records it shows to your domain provider.
4. In **Settings > Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your full address, for example `https://yourname.com`. Then redeploy.
5. Add the site in Google Search Console and submit `https://yourname.com/sitemap.xml`.
