# Local SEO Expansion Report – Sheffield & Surrounding Areas
Prepared 8 December 2026. Covers Sheffield, Rotherham, Barnsley, Chesterfield, Dronfield, Doncaster and Worksop. Site design, branding, existing text and functionality preserved; additions only, apart from the small corrections listed.

## 1. Strategy
- **One hub-and-spoke structure, no doorway pages.** Seven location pages (one per area, no per-service-per-town pages), each with its own written content, linking to three main service pages plus supporting guides. Service pages link back to all seven locations.
- **Honesty rules applied:** no local offices claimed (pages state work is managed from Sheffield), no invented projects, reviews, awards or years of local experience. Facts used are general and hedged (planning authority names, coalfield/Coal Authority, flood zones, Green Belt, Peak District National Park, conservation areas).
- Keyword targets: *builders / building contractor Sheffield*, *house extensions Sheffield*, *loft conversions Sheffield*, *home renovations Sheffield*, plus "[service] / builders [town]" through the location pages.

## 2. What was done
**Location pages (7):** new pages for Barnsley, Chesterfield, Dronfield and Worksop; Sheffield, Rotherham and Doncaster kept with all existing text and extended. Each page has ~370–455 words of unique content: an area-specific introduction, three headed sections (housing and projects, ground/planning factors, planning authority), a services section with a one-sentence local angle for lofts/extensions/renovations, two local FAQs and links to neighbouring areas. Measured similarity between pages is about 5% (shared headings and link lists only). Titles and descriptions are unique and mention the actual area.
**Service pages:** the three target pages (loft conversions, house extensions, home renovations) got new titles/descriptions covering the surrounding areas, and a substantial unique section each: loft suitability, types, permitted development volume limits, building regulations, Party Wall Act and bats; extension types, permitted development limits, structure, build-over sewer agreements; renovation surveys, asbestos, Part P electrics and Gas Safe, sequencing, listed/conservation properties. All 16 service pages now have an "Areas" block linking to the seven location pages and related services.
**Internal links:** footer "Our Locations" on every page; homepage area pills and intro text; location ↔ service ↔ guide ↔ neighbouring-area links; seo/areas-we-cover.html and business-information updated. Site check: 0 broken links.
**Structured data:** one consistent GeneralContractor (LocalBusiness) entity with a single @id on every page, listing the seven areas (existing Leeds/Bradford/Halifax/South and West Yorkshire entries retained), the registered address, Companies House number, VAT ID, contact point and opening hours taken from the visible footer. Location pages add a WebPage linked to that entity; service pages' Service schema covers all areas; breadcrumbs on all pages. All JSON-LD validates as JSON.
**Images and project descriptions:** accurate, descriptive alt text on all ten gallery images (what is visibly shown, without claiming a location); each new location page has a different image with a truthful alt; all images lazy-loaded with dimensions.
**Fixes found:** the opening hours in the old homepage schema (Mo–Sa 9–5, Su 9–4) contradicted the footer (Fri 5pm, Sat 1pm, Sun closed); an unverified `priceRange` was removed; "Perfect Builders UK" on the renovation page changed to the company name; index and Sheffield page no longer share a title; sitemap now lists 47 URLs.
**Google Business Profile:** see GOOGLE-BUSINESS-PROFILE-GUIDE.md (cannot be applied from here – needs your login).

## 3. Test results (local Lighthouse, mobile)
Barnsley page 98/100/96/100 (Performance/Accessibility/Best Practices/SEO), loft page 98/100/96/100, homepage 96/96/96/100; layout shift 0; no horizontal scroll on any of 50 pages. These are local lab figures, not live PageSpeed Insights.

## 4. Things to check or do next
1. **Stock-looking images:** the restaurant, office, gym, new-build and several hero/section photos appear to be stock or rendered. The projects page says they are completed projects – replace them with real photos of your work, or reword the page. This is also a Google trust issue.
2. **Verify claims** (30+ years, 300+ projects, 5-year guarantee, "fully insured") before relying on them in local content.
3. **Leeds, Bradford, Halifax, West Yorkshire and South Yorkshire pages** are thin, near-identical templates outside your seven target areas. I left them untouched; consider rewriting, merging or noindexing them, because near-duplicate pages dilute local SEO.
4. **Leftover boilerplate:** the original Sheffield, Rotherham and Doncaster pages still contain the original generic paragraphs (kept per your instruction); trim them if you want even less repetition.
5. **Real local proof is the biggest remaining lever:** genuine project write-ups (what was done, which type of property, which town – only with the customer's permission and real photos), and genuine Google reviews that mention the work. Add these to the area pages as they become available.
6. Submit sitemap.xml in Search Console and request indexing for the four new pages. Run PageSpeed Insights on the live site.
7. Dronfield is a small market: the page is deliberately modest in size. If it gets little traffic, consider folding it into a "North East Derbyshire" section.
8. Postcodes/phone for GBP: choose one primary phone number and use it everywhere.
