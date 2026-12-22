# FunSmile SEO: how it is set up

Everything SEO for funsmilelab.com lives in four places, so the homepage design can be rebuilt without touching any of it:

| What | Where |
| --- | --- |
| Markets, URLs, hreflang | `lib/markets.ts`, `lib/routes.ts` |
| Titles, descriptions, canonicals, JSON-LD | `lib/seo.ts`, `lib/page-meta.ts`, `components/seo/` |
| All page copy, per market | `content/uk/index.ts`, `content/us/index.ts` |
| Blog posts and the topic queue | `content/blog/<market>/*.mdx`, `content/blog/plan.json` |

The shared layout is `components/layout/SiteShell.tsx`. Each market has its own root layout (`app/(uk)/layout.tsx`, `app/us/layout.tsx`) so `<html lang>` is right for each: `en-GB` and `en-US`.

## Markets

One domain, one subfolder per country. No IP redirects.

| Market | Folder | Language | Currency | Versions |
| --- | --- | --- | --- | --- |
| UK | `/` | en-GB | GBP | 1450ppm fluoride, and fluoride free with nano-hydroxyapatite |
| US | `/us/` | en-US | USD | Fluoride free with nano-hydroxyapatite only |

- Every page has a self canonical on `https://funsmilelab.com` (no www).
- hreflang (`en-GB`, `en-US`, `x-default` pointing at the UK page) is only added where a true matching page exists in both markets: home, the fluoride free hub, adults, non-mint, kids, FAQ and the three flavour pages. The UK fluoride page, lab tests and blog posts have none.
- A visitor on the wrong market sees a small banner they can close ("Looks like you are in the United States. Go to the US site"). It reads the country from Vercel's `x-vercel-ip-country` header through `/api/geo`, runs in the browser only, and never redirects. Search engines do not see it.
- The US pages have no link to the UK site in their HTML. The banner and hreflang are the only connection.

### Adding a market (for example Poland at /pl/)

1. Add the market in `lib/markets.ts` (base path, language, currency, countries, versions).
2. Add its URLs in `lib/routes.ts`.
3. Create `content/pl/index.ts` in the shape of `content/us/index.ts`. Write new text for that market. Do not paste and translate.
4. Copy `app/us/` to `app/pl/` and change the market id in each file.
5. Add `content/blog/pl/`, a `pl` list in `content/blog/plan.json`, a market entry in `scripts/seo-engine/generate.mjs` and a cron line in `.github/workflows/seo-generate.yml`.
6. If the market does not sell the fluoride version, add it to `FLUORIDE_FREE_ONLY_MARKETS` in `scripts/claims-rules.mjs`.
7. Run `npm run build` and `npm run check:seo`.

## Claims rules

These are enforced by code (`scripts/claims-rules.mjs`) on the source, on the built HTML and on every post the content engine writes. A build that breaks them fails CI.

Allowed, and nothing else:

- "1450ppm fluoride" (UK only)
- "fluoride free with nano-hydroxyapatite" (3%)
- sugar free
- SLS free
- vegan

Never:

- whitening, anticavity or cavity wording, remineralising, enamel
- "best", "only", "guaranteed"
- "lab tested", "clinically proven", "dentist recommended" or similar, until real reports are published on the lab tests page
- invented reviews, ratings, prices, dates or statistics. Unknown facts are left off the page until confirmed, and the build check fails on any visible `[PLACEHOLDER]`.
- en dashes or em dashes

US only: `/us/` must never mention, show or link to the fluoride version. The word "fluoride" may appear on US pages only inside the phrase "fluoride free". "1450" and "ppm" are banned there outright. The pack photos that were in the repo all print "fluoride" on the tube, so US pages show a drawn pump instead until fluoride free renders exist.

Run the checks:

```
npm run check:claims   # source files and blog posts
npm run build && npm run check:seo   # built HTML
```

## Environment variables

Set these in Vercel (Project, Settings, Environment Variables). Nothing secret is in the repo. `.env.example` lists them.

| Variable | What it does | Needed |
| --- | --- | --- |
| `WAITLIST_WEBHOOK_URL` | Where launch list sign-ups are sent as JSON. Jakzwite HQ since 22 December 2026 (Funsmile > Launch list) | Set |
| `WAITLIST_WEBHOOK_SECRET` | Bearer token sent with each sign-up. Same value as `WAITLIST_SECRET` on the jakzwite-hq project | Set |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID. GA loads only after the visitor accepts analytics cookies. A sign-up sends `generate_lead` | Set |
| `GOOGLE_SITE_VERIFICATION` | Search Console meta tag value | Only for the /us/ URL-prefix property |
| `BING_SITE_VERIFICATION` | Bing Webmaster meta tag value | At launch |
| `INDEXNOW_KEY` | 32 hex characters. Served at `/<key>.txt` | At launch |

GitHub repository settings for the content engine:

| Name | Kind | Value |
| --- | --- | --- |
| `ANTHROPIC_API_KEY` | Secret | Anthropic API key with credit on the account |
| `INDEXNOW_KEY` | Secret, optional | Same key as in Vercel |
| `SEO_ENGINE` | Variable | `on` to run on schedule. Unset or `paused` means off |
| `PUBLISH_MODE` | Variable | `pr` (default) or `auto` |

Vercel Analytics is in the layout and needs no variable. Turn it on in the Vercel project's Analytics tab.

## What the audit found

- **Launch list sign-ups were not being saved.** `app/api/waitlist/route.ts` only wrote each email to the server log. It now validates the email, records the market (`uk` or `us`), flavour and page, and posts the entry to `WAITLIST_WEBHOOK_URL`. On the live site a sign-up that cannot be saved shows an error instead of being lost.
- No sitemap, robots file, canonicals, structured data or per-page metadata existed. All added.
- The site was a single client-rendered page with no US version. Now 21 server-rendered pages across two markets.
- Flavour names were out of date ("Watermelon Fresh", "Cotton Candy"). Now Blue Raspberry, Strawberry Smile, Watermelon Wave. Old URLs redirect.
- Copy used claims that are not allowed (enamel, cavity protection, lab tested, certified). Removed.
- Two pack images showed the old names and a cavity claim. Removed from the repo. The Blue Raspberry render is used on UK fluoride pages only.
- The hero text started invisible and faded in with JavaScript. It now renders visible in the HTML, and the page reads fully with JavaScript off.

## Indexing

- Only the production deployment is indexable. Preview deployments and any `*.vercel.app` address send `noindex` (meta tag, `robots.txt` and an `X-Robots-Tag` header).
- Sitemaps: `/sitemap.xml` (UK) and `/us/sitemap.xml` (US). Both are listed in `/robots.txt`.
- The lab tests pages are `noindex` and left out of the sitemaps and footer until reports exist. Change `LAB_REPORTS_READY` to `true` in `lib/site.ts` when they do.
- IndexNow: `npm run indexnow -- <url> [<url>...]` or `npm run indexnow -- --all` (needs `INDEXNOW_KEY` in the environment).

## Structured data

- Every page: Organization and WebSite.
- Flavour pages: Product, with no offers and no ratings until there are real prices and reviews.
- FAQ pages and pages with questions: FAQPage, built from the same text that is visible on the page.
- Inner pages: BreadcrumbList.
- Blog posts: Article and BreadcrumbList.

## Blog and content engine

Posts are MDX files in `content/blog/uk/` and `content/blog/us/`. A post is live when the file is on `main`, `draft` is not `true` and its `date` is not in the future. The blog index pages are `noindex` while they are empty.

The engine (`scripts/seo-engine/generate.mjs`, run by `.github/workflows/seo-generate.yml`):

1. Takes the next topic for a market from `content/blog/plan.json`.
2. Refuses to write if that market published in the last 7 days.
3. Writes the post with Claude, with the market's facts and the claims rules in the prompt.
4. Runs the claims check on the draft, retries once, and fails the run if the second draft also breaks a rule.
5. Builds the site and checks the built pages.
6. Publishes: a pull request in `pr` mode, or a commit straight to `main` in `auto` mode (no manual merge, Vercel deploys it).

**It ships switched off.** Nothing runs on schedule until the repository variable `SEO_ENGINE` is set to `on`. Set it to `paused` to stop it. Pace is one post a week per market: UK on Tuesdays, US on Thursdays.

Pace rule (7 December 2026): at most one new post a week per site, and no new posts while Google shows fewer than 7 in 10 of the recent ones. When that happens, set `SEO_ENGINE` to `paused`.

To try it by hand: Actions, "SEO generate", Run workflow, pick a market. Or locally: `npm run seo:generate -- --market uk --dry-run`.

## Launch checklist

Site:

- [ ] Add the facts still to confirm (list below)
- [x] Set `WAITLIST_WEBHOOK_URL` and send a test sign-up from `/` and from `/us/`
- [ ] New pack renders in place
- [ ] `npm run build && npm run check:seo` passes

Search engines:

- [ ] Google Search Console: add the domain property `funsmilelab.com` (DNS record)
- [ ] Google Search Console: add the URL-prefix property `https://funsmilelab.com/us/` (uses `GOOGLE_SITE_VERIFICATION`)
- [ ] Submit `sitemap.xml` to the domain property and `us/sitemap.xml` to the /us/ property
- [ ] Bing Webmaster Tools: add the site (import from Search Console or use `BING_SITE_VERIFICATION`), submit both sitemaps
- [ ] Ahrefs Webmaster Tools: add and verify the site
- [ ] Set `INDEXNOW_KEY`, then run `npm run indexnow -- --all`

Tracking:

- [x] GA4: create the property under the "Jack Lindley Businesses" account, set `NEXT_PUBLIC_GA_ID`
- [x] Turn on Vercel Analytics for the project
- [x] Connect the site to Jakzwite HQ
- [ ] Add FunSmile to the SEO Command Centre weekly check

Content engine:

- [ ] Add `ANTHROPIC_API_KEY` as a repository secret and check the account has credit (the other sites' engines stopped in late November 2026 when credit ran out)
- [ ] Run "SEO generate" once by hand for each market and read the result
- [ ] Set `PUBLISH_MODE` (`pr` or `auto`), then set `SEO_ENGINE` to `on`

## Facts still to confirm (left off the site for now)

| Fact | Where it goes |
| --- | --- |
| Price (GBP and USD) | Flavour pages, fact tables |
| Full ingredients list, per version | Hub pages and the UK fluoride page |
| Age and usage guidance, per version | Kids pages |
| Lab reports (report, laboratory, date) | Lab tests pages, hidden from search until filled |
| Launch date and where to buy | Stated only as "2027" and "join the launch list" |
| Pack renders | Strawberry Smile, Watermelon Wave and every fluoride free pack show a drawn pump |

## Keyword and content files

- `keyword-map-uk.md`, `keyword-map-us.md`: keyword, intent, target URL, priority, estimated volume band, source. Volumes are estimates.
- `_research-notes.md`: the raw questions people ask, per market, behind the topic plan.
- `content-plan.md`: the 20 topics per market, in publishing order. The engine reads the same list from `content/blog/plan.json`.
