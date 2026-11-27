# The Tronics Lab

*We search. You build.* An Astro static site with four content collections (Components, Projects, Resources, Learning Packs), managed through Pages CMS and hosted on Cloudflare Pages. Payments happen on Gumroad through external links.

## 1. Install Node.js
Download the **LTS** version (20 or newer) from https://nodejs.org and install it. Check with `node -v` in a terminal.

## 2. Install dependencies
Open a terminal in this folder and run `npm install`.

## 3. Run locally
`npm run dev`, then open http://localhost:4321. To test the real build: `npm run build` then `npm run preview`.
(`npm run build` also runs `astro check`. If it blocks you on a type warning you do not understand, `npm run build:fast` skips the check.)

## 4. Create a GitHub repository
1. Create a free account at https://github.com and click **New repository** (name it `the-tronics-lab`, keep it empty).
2. In this folder run:
   ```
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/SuryaveerSingh29/the-tronics-lab.git
   git push -u origin main
   ```
   

## 5. Connect Pages CMS
1. Go to https://pagescms.org and sign in with GitHub.
2. Install the Pages CMS GitHub app on your `the-tronics-lab` repository when asked, then open the repo in the dashboard.
3. Pages CMS reads `.pages.yml` from the repo root and shows four collections: Components, Projects, Resources, Learning Packs.

## 6. How `.pages.yml` works
- `media` says where uploads go: images to `public/images`, PDFs to `public/downloads`. They are committed to your GitHub repo.
- Each collection points at a folder in `src/content/` and lists its form fields.
- **Field names must match `src/content.config.ts` exactly.** If you add a field, add it in both files.
- New entries start as **Draft**. Untick Draft to publish.

## 7. Deploy on Cloudflare Pages
1. In Cloudflare go to **Workers & Pages > Create > Pages > Connect to Git** and pick the repo.
2. Framework preset: **Astro**. Build command: `npm run build`. Output directory: `dist`.
3. Add the environment variable `NODE_VERSION` = `20`.
4. Deploy. After this, every commit to `main` (including every CMS publish) triggers a new deployment automatically.

## 8. Custom domain
1. In your Pages project open **Custom domains > Set up a custom domain**.
2. Follow Cloudflare's DNS steps.
3. Change `site` in `astro.config.mjs`, `url` in `src/config.ts`, and the Sitemap line in `public/robots.txt` to your real domain, then commit.

## 9. Add a Gumroad product URL
1. Create the product in Gumroad and copy its link (it must start with `https://`).
2. In Pages CMS open the learning pack and paste it into **Gumroad URL**, then save.
3. The **Buy now on Gumroad** button appears on the pack page. With no URL, the page says the link has not been added.

## 10. Add and publish content
1. Open Pages CMS, choose a collection, click **Add an entry**.
2. Fill the form, upload images or PDFs with the upload fields, write the main text in the body box.
3. Untick **Draft** and save. The commit triggers a Cloudflare build; the page appears in about a minute or two.
4. To hide something later, tick **Draft** again.
- Related projects, required components and related components are lists of **slugs**, meaning the file name without `.md` (for example `hc-sr04-ultrasonic-sensor`).
- Download links look like `/downloads/your-file.pdf` once uploaded.

## Project layout
- `src/config.ts`: site name, nav, social links (replace the `#` placeholders).
- `src/content.config.ts`: schemas and validation. A bad value fails the build with a clear message.
- `src/content/*`: the Markdown entries.
- `src/pages/`: home, list pages, detail pages, 404.
- `src/lib/content.ts`: draft filter, price formatting, file checks.

## Sample content
All sample entries are marked **needs verification**. The Arduino distance sketch and wiring are untested examples. Verify against datasheets and real hardware, then untick the flag. `draft-example-do-not-publish.md` exists only to prove drafts stay hidden; delete it when you like.
