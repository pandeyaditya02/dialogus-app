# Moving dialogus.co.in from Vercel to Netlify

The Vercel Hobby team was paused on Dec 15, 2026 because it used more than its 4 hours a month of Fluid Active CPU. Commit `f61c8c3` fixed the main cause: `/videos`, `/shorts` and `/insights` were rendered on the server for every visit. They are now cached and refreshed hourly. This guide moves the live site to Netlify.

The code is already on GitHub (`pandeyaditya02/dialogus-app`, branch `main`), with Netlify settings in [dialogus-next/netlify.toml](dialogus-next/netlify.toml).

Plan on about an hour of hands-on work, plus up to a few hours for DNS to update.

---

## Step 1: Copy the environment variables from Vercel

1. Open the Vercel dashboard → project **dialogus** → **Settings → Environment Variables**.
2. Copy each value into a private note. Don't commit them or paste them into chat.

| Variable | Needed for | Required? |
|---|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | All Sanity content | Yes |
| `NEXT_PUBLIC_SANITY_DATASET` | All Sanity content (usually `production`) | Yes |
| `NEXT_PUBLIC_SANITY_API_VERSION` | All Sanity content (a date, e.g. `2025-09-17`) | Yes |
| `YOUTUBE_API_KEY` | Homepage hero and video sliders, `/videos`, `/shorts` | Yes |
| `SESSION_SECRET` | Admin login cookie | Yes, for the admin panel |
| `SANITY_WRITE_TOKEN` | Publishing and saving drafts from the admin panel | Yes, for the admin panel |
| `GOOGLE_AI_API_KEY` | AI blog and image generation | Yes, for the admin panel |
| `SERPER_API_KEY` | News and research search during generation | Yes, for the admin panel |
| `NEXT_PUBLIC_GA_ID` | Google Analytics | If you use it |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | AdSense ads | If you use it |
| `NEXT_PUBLIC_SANITY_STUDIO_URL` | "Open in Studio" links in the admin panel | Optional, defaults to `https://<projectId>.sanity.studio` |
| `YOUTUBE_PLAYLIST_ID` | Main videos playlist | Optional, a default is built in |
| `YOUTUBE_SHORTS_PLAYLIST_ID` | Shorts playlist | Optional, a default is built in |

> **Important:** `NEXT_PUBLIC_*` values are built into the site when it is built. If you add or change one later, you have to redeploy (Step 4) before the change shows up.

---

## Step 2: Create the Netlify project

1. Sign up or log in at [netlify.com](https://www.netlify.com/) with your GitHub account.
2. Click **Add new project → Import an existing project**. In older versions of the Netlify UI this is **Add new site**.
3. Choose **GitHub**, authorize Netlify if it asks, and select **`pandeyaditya02/dialogus-app`**.
4. Fill in the build settings:

   | Setting | Value |
   |---|---|
   | Branch to deploy | `main` |
   | **Base directory** | **`dialogus-next`** (the build fails without this) |
   | Build command | leave as is; it comes from `netlify.toml` |
   | Publish directory | leave as is; it comes from `netlify.toml` |

   Netlify reads these from `dialogus-next/netlify.toml`:
   - Build command `npx next build --no-lint`, a standard build without Turbopack
   - Node.js 22
   - The `@netlify/plugin-nextjs` runtime, which handles caching, middleware and API routes

5. Before you click Deploy, open **Environment variables** (on the same screen, or later under **Project configuration → Environment variables**) and add every variable from Step 1.
6. Click **Deploy**.

The first build takes a few minutes, because it pre-builds about 1,800 blog post pages.

> The `sanity-studio/` folder is not part of this deployment. Only `dialogus-next/` is deployed.

---

## Step 3: Test on the temporary Netlify address

Netlify gives the project an address such as `https://<project-name>.netlify.app`. Check everything there before touching DNS.

**Public pages**
- [ ] `/`: insights, the hero video and the video sliders all load
- [ ] `/videos`: 12 videos and pagination at the bottom
- [ ] `/videos/page/2`: different videos from page 1
- [ ] `/shorts` and `/shorts/page/2`
- [ ] `/insights`, `/insights/page/2` and one blog post
- [ ] `/about`, `/hosts`, `/shows`, `/privacy`, `/terms`, `/disclaimer`
- [ ] `/sitemap.xml` and `/robots.txt`

**Old links redirect to the new URLs**
- [ ] `/videos?page=3` goes to `/videos/page/3`
- [ ] `/insights?page=2` goes to `/insights/page/2`

**Admin panel**
- [ ] `/admin/generate` redirects to `/admin/login` when you're logged out
- [ ] Log in with your Sanity token
- [ ] Generate a post and save it as a draft
- [ ] Publish a post, then check that it shows on `/` and `/insights` within a few seconds

If anything fails, open **Deploys → (latest deploy) → Deploy log**, and **Logs → Functions** for errors at runtime.

---

## Step 4: Redeploying after a change

- **Code changes:** push to `main`. Netlify builds and deploys automatically.
- **Env var changes:** go to **Deploys → Trigger deploy → Deploy project** (or **Clear cache and deploy project** if something seems stuck).

---

## Step 5: Point dialogus.co.in at Netlify

1. In Netlify, go to **Domain management → Add a domain**, enter `dialogus.co.in`, and confirm. Netlify also adds `www.dialogus.co.in`.
2. Make **`www.dialogus.co.in`** the **primary domain**. The sitemap and canonical links use `www`, and the bare domain will redirect to it.
3. Log in to your domain registrar's DNS settings and **delete the Vercel records**:
   - an `A` record for `@` pointing to `76.76.21.21`
   - a `CNAME` for `www` pointing to `cname.vercel-dns.com`
4. Add the Netlify records. **Use the exact values Netlify shows** in Domain management; they normally are:

   | Type | Name | Value |
   |---|---|---|
   | `A` | `@` | `75.2.60.5` |
   | `CNAME` | `www` | `<project-name>.netlify.app` |

   Instead of steps 3 and 4, you can switch the domain's nameservers to Netlify DNS. Netlify then manages all records for you, so you'd have to recreate any other records you have, such as email (`MX`) or verification `TXT` records, in Netlify.

5. Wait for DNS to update. It usually takes from a few minutes to a few hours. You can check progress at [dnschecker.org](https://dnschecker.org/).
6. Once the domain works, Netlify issues the HTTPS certificate on its own. Check **Domain management → HTTPS** until it shows active. If it's still pending after an hour, click **Verify DNS configuration**.
7. Open `https://www.dialogus.co.in` and `https://dialogus.co.in` and confirm both load from Netlify.

---

## Step 6: Clean up Vercel

1. Vercel → project **dialogus** → **Settings → Domains**: remove `dialogus.co.in` and `www.dialogus.co.in`.
2. **Settings → Git**: disconnect the repository, so pushes stop starting Vercel builds.
3. You can keep the Vercel project as a backup, or delete it.

---

## After the move

- **Google Search Console:** optionally resubmit `https://www.dialogus.co.in/sitemap.xml`. The pagination URLs changed (`/videos?page=2` is now `/videos/page/2`), and the old ones redirect permanently.
- **Restrict the YouTube API key:** in Google Cloud Console → **APIs & Services → Credentials**, limit the key to the **YouTube Data API v3**. If the key was ever shared, regenerate it and update it in Netlify.
- **Watch usage:** Netlify's free plan has its own monthly limits. Check **Usage** in the Netlify dashboard after the first week or two.

### How often content updates

| Content | Shows up on the site within |
|---|---|
| New YouTube video (homepage, `/videos`, `/shorts`) | about 1 to 2 hours |
| Blog post published from the admin panel | a few seconds, because publishing refreshes the pages |
| Blog post published or edited in Sanity Studio | up to about 1 hour |

Pages are fresh for 1 hour. After that, the first visitor still gets the cached copy, and that visit starts a refresh in the background. A cached copy is never served for more than 1 day.

---

## Troubleshooting

| Problem | Likely cause and fix |
|---|---|
| Build fails with "Could not find a Next.js app" or "package.json not found" | **Base directory** is not set to `dialogus-next` (Step 2). |
| Build fails with `Dataset not found` or a Sanity error | `NEXT_PUBLIC_SANITY_*` variables are missing or wrong. Fix them, then redeploy. |
| `/videos` or `/shorts` show "Error Loading Videos" | `YOUTUBE_API_KEY` is missing or invalid, or the daily YouTube quota ran out. Check the Functions log. |
| Admin login always fails | `SESSION_SECRET` is missing, or the Sanity token belongs to someone who isn't a member of the Sanity project. |
| Publishing fails | `SANITY_WRITE_TOKEN` is missing or doesn't have write access. |
| Domain shows a Netlify "Site not found" page | The domain was added to a different Netlify project, or DNS still points at an old address. Recheck Step 5. |
| HTTPS certificate stays pending | The old Vercel DNS records weren't removed, or DNS hasn't finished updating. Wait, then click **Verify DNS configuration**. |

## Going back to Vercel

If you need to go back to Vercel, change the DNS records back to the Vercel values from Step 5.3. Vercel can serve the site again only after the pause ends (Jan 14, 2027) or after upgrading to Pro.
