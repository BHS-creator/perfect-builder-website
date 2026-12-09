# Perfect Building Contractor LTD – Technical SEO & Performance Report
Prepared 8 December 2026. Original project backed up unchanged (your uploaded zip). Design, copy, logo, branding, URLs and functionality are preserved.

## 1. How it was tested (and the limits)
- Lighthouse 13 (mobile emulation, simulated slow 4G) on a local copy, original vs updated. **This is not Google PageSpeed Insights on the live site** – the build environment had no internet. Google Fonts could not load during tests, so real-world results will differ slightly. **Run PageSpeed Insights on https://perfectbuilders.uk after deploying and treat that as the true result.**
- Full-page screenshot diff, original vs updated, 9 pages × mobile and desktop: layout heights identical, ≤0.08% of pixels visibly different (image re-compression only).
- Functional test, original vs updated: hamburger menu open/close, FAQ accordion, reviews slider, form actions, JS errors (none).
- All 46 public pages checked at 390px width for horizontal scroll and JS errors (none). Broken internal links/assets: 7 before, 0 after.
- Not possible here: testing on physical iPhones/Android phones/tablets (Chromium emulation only), and Google Search Console submission.

## 2. Before / after (Lighthouse mobile, local)
| Page | Perf | LCP | Page weight (before→after) |
|---|---|---|---|
| Home | 74 → 96 | 22.0 s → 2.7 s | 5.6 MB → 1.7 MB |
| Contact | 75 → 97 | 14.8 s → 2.3 s | 2.8 MB → 0.45 MB |
| Services | 76 → 97 | 6.4 s → 2.5 s | 2.8 MB → 1.1 MB |
| Loft conversions (typical service page) | 74 → 98 | 15.3 s → 2.2 s | 3.0 MB → 0.30 MB |

Accessibility 96–100, Best Practices 96–100, SEO 100 on all four (unchanged where already at those levels). CLS 0 and TBT 0–140 ms. Home LCP (2.7 s) is just over the 2.5 s target in this simulation. Accessibility and Best Practices are not at 100 for the reasons in section 5.

## 3. Changes made
**Bugs fixed**
- contact.html form was posting enquiries to info@perfectbuilder.uk (missing "s"). Now info@perfectbuilders.uk. FormSubmit may email a one-time activation link to that address – submit a test enquiry and confirm it.
- quote.html had 7 broken links (../builders-*.html, ../contact.html).
- seo/*.html canonicals pointed at www.perfectbuilders.uk while the site is non-www; corrected.
- manifest.json referenced a missing icon-192.png; created, and manifest/apple-touch-icon now linked on every page.

**Performance**
- hero.jpg was 2.5 MB. Now hero.webp (125 KB) with a re-compressed JPG fallback; stats image likewise. Preloaded on pages with a hero.
- Added width/height, decoding=async and lazy loading to every image (no layout shift); logo served at 192 px (original logo.jpg untouched and still used in schema).
- 1024-px WebP copies for large card/section photos; original files kept.
- Service-card background photos on the homepage load as they near the viewport.
- CSS/JS minified (style 66→45 KB, master-layout 15→13 KB); originals kept as source. Google Fonts load without blocking first paint.

**SEO**
- Every page already had a unique title, description, canonical and one H1; heading order is clean (no skipped levels). Kept as is.
- Added missing Open Graph and Twitter Card tags (legal, quote, seo/ pages), og:image alt, geo.region/placename (Sheffield).
- JSON-LD added: BreadcrumbList on all public pages; Service schema on the 16 service pages; WebSite + Organization on the homepage. Existing GeneralContractor (LocalBusiness) data kept. All 100% valid JSON.
- sitemap.xml rebuilt: 43 indexable URLs with lastmod (now includes the seo/ pages); thank-you and invoice pages excluded. sitemap-seo.xml kept for compatibility.
- robots.txt: blocks /business-manager/, references sitemap. New 404.html (noindex, works at any URL depth on GitHub Pages).
- business-manager/ admin app set to noindex.
- Service-card aria-labels now contain their visible text (accessibility).
- External links given rel="noopener noreferrer"; referrer-policy meta added.

## 4. Files
All original files retained. New: 404.html, *.min.css, *.min.js, assets/hero.webp, stats.webp, logo-192.*, icons/icon-192.png, *-1024.webp, build/minify-css.js. **To edit CSS/JS later, edit the non-.min file and re-minify** (`node build/minify-css.js`, terser for JS), because pages load the .min versions. hero.jpg and stats.jpg were re-compressed in place (same pixels).

## 5. Remaining issues / your actions
1. **Run real PageSpeed Insights** after deploy; submit sitemap.xml in Search Console.
2. **Security headers and long browser caching are not possible on GitHub Pages** (no header control; its default cache is ~10 minutes). Putting Cloudflare (free) in front would add HSTS, CSP, X-Content-Type-Options and long-lived caching for images/CSS/JS. A CSP was not added in-page because it could break FormSubmit, Supabase and the map.
3. **Private files are publicly served**: business-manager/ (login-protected admin app with a Supabase publishable key), migration_v5_contract_balance.sql, README/notes .txt files. Confirm Supabase Row Level Security is on, and consider moving these out of the public repository.
4. Accessibility not at 100: some text/background colour combinations fail contrast, and the contact-form radio buttons are small touch targets. Fixing needs colour/size changes, which I did not make because you asked to keep the design identical.
5. Poppins is still loaded from Google Fonts; self-hosting the font files would be faster and avoid a third party (I couldn't download them from the build environment).
6. FAQPage schema (home, projects) is kept but Google now shows FAQ rich results only for government/health sites, so expect no visible benefit.
7. Not added because I would be inventing data: geo coordinates, opening hours, sameAs/social profile links, reviews. Add from your Google Business Profile if you want them in schema.
8. Existing claims on the site (30+ years, 300+ projects, 5-year guarantee, VAT number) were left as written – please confirm they are accurate. About 40 unused images remain in /assets (no effect on page speed).
9. Some titles are over 60 characters; left to preserve your wording.
