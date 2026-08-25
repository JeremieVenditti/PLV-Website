# Partage la Vie — Full Site Outline for Review

Current implementation reviewed: **12 August 2026**  
Source of truth: the current Astro site in `src/` (not the older planning skeleton).

Use the **Comment** line under any numbered location to request a change. Refer to the location ID
(for example, `HOME-03` or `WASH-06`) so feedback can be matched to the site precisely.

## Status key

- ✅ **Ready** — implemented; no known blocker (still open to editorial/design feedback).
- 🟡 **Review** — implemented, but wording, facts, or presentation should be approved.
- 🔴 **Required** — missing or non-functional and should be completed before launch.
- ⚪ **Optional** — enhancement or decision that does not block the current build.

## 1. Global site structure

### GLOBAL-01 — Header and navigation — 🟡 Review / 🔴 Required

- Brand: temporary circular `PLV` monogram + “Partage la Vie,” linked to `/`.
- `Nos Projets`
  - `Eau & Santé` → `/projets/wash-project/`
    - `Accès à l'eau potable`
    - `Toilettes & assainissement`
    - `Hygiène`
    - `Agriculture durable`
  - `Éducation`
  - `Entrepreunariat`
- `S’impliquer`
  - `Comment aider`
  - `Blog`
- `À propos`
- Primary CTA: `Faire un don`.
- Mobile menu and skip-to-content link are implemented.
- 🔴 Replace the temporary PLV monogram with the official logo.

**Comment:**

> 

### GLOBAL-02 — Shared hero pattern — ✅ Ready

Most pages open with a photographic hero, page title, short positioning statement, and usually a
`Faire un don` CTA. Blog/category/donation pages use a compact version.

**Comment:**

> 

### GLOBAL-03 — Shared calls to action — 🟡 Review

- Hero donation buttons lead to `/faire-un-don/`.
- `DonationBanner` appears on the homepage and Eau & Santé page.
- `Faites une différence` closing banner appears on several project/support pages.
- Donation copy says donations are tax-deductible in Switzerland and that 100% reaches field work.
  These claims should receive final association approval.

**Comment:**

> 

### GLOBAL-04 — Forms and data handling — 🔴 Required

- Shared support/donation form asks for identity, email, phone, support type, amount, contact
  preference, and message.
- The form currently validates and shows a local confirmation only; **it sends no data**.
- The homepage newsletter behaves the same way; **no subscription is created**.
- 🔴 Choose and connect secure form/newsletter services.
- 🔴 Define consent, retention, notification, spam protection, and recipient rules.

**Comment:**

> 

### GLOBAL-05 — Footer — 🟡 Review / 🔴 Required

- Four columns: `Agir`, `Nos projets`, `Nous connaître`, and `Contact`.
- Contact: Pully address, two Cambodia phone numbers, and `info@partagelavie.org`.
- Legal line: public-benefit recognition, Swiss Civil Code reference, data-protection summary,
  and `©2025 Partage la Vie`.
- 🔴 Facebook, Instagram, YouTube, and LinkedIn currently point to `#`.
- 🔴 Telegram uses a dummy number.
- 🟡 Have the data-protection wording reviewed; decide whether a full privacy page is needed.
- 🟡 Update/confirm the copyright year.

**Comment:**

> 

### GLOBAL-06 — Brand, metadata, and technical shell — 🟡 Review / 🔴 Required

- French-language pages, canonical URLs, Open Graph metadata, social sharing image, sitemap, and
  robots file are implemented.
- Production canonical domain is assumed to be `https://partagelavie.org`.
- 🔴 Replace the temporary typographic favicon and supply the official brand assets.
- 🟡 Confirm page titles, descriptions, social images, and the production domain.

**Comment:**

> 

## 2. Sitemap at a glance

```text
/
├── /projets/wash-project/                 Eau & Santé / WASH
│   ├── /water/                            Accès à l'eau potable
│   ├── /assainissement/                   Toilettes & assainissement
│   ├── /hygiene/                          Hygiène
│   └── /agriculture/                      Agriculture durable
├── /projets/education/                    Éducation / Centre Roubroum
├── /projets/entrepreunariat/              Entrepreunariat
├── /comment-aider/                        Ways to help
├── /faire-un-don/                         Donation / contact form
├── /a-propos/                             About, history, team
├── /blog/                                 Blog index
│   └── /de-nouvelles-perspectives/        Published article
├── /category/opinions/                    Opinions archive
└── /category/humour/                      Empty category
```

Note: the Centre Roubroum is now part of the Éducation page; there is no separate
`/projets/education/roubroum-center/` route in the implementation.

## 3. Homepage — `/`

### HOME-01 — Hero — 🟡 Review

- Title: `Partage la vie`
- Tagline: `Des actions concrètes.`
- Intro covering water, sanitation, hygiene, education, entrepreneurship, and community development.
- CTA: `Faites une différence` → `/comment-aider/`.

**Comment:**

> 

### HOME-02 — “Des actions concrètes pour un impact durable” — 🟡 Review

Three linked project cards:

1. Access to drinking water and health → Eau & Santé.
2. Education and hope for disadvantaged children → Éducation.
3. Autonomy through entrepreneurship → Entrepreunariat.

- 🔴 The requested new well photo has not been supplied as a usable original; confirm the current
  card photo or provide the final image.

**Comment:**

> 

### HOME-03 — Impact statistics — ✅ Ready

- 212 drinking-water wells completed.
- 671 sanitation facilities built.
- 49,685 people supported.
- 20 years alongside communities.

Values are marked in source as confirmed in July 2026.

**Comment:**

> 

### HOME-04 — Sokha testimonial — 🟡 Review

Portrait and story about seasonal rice-field work, silk-weaving training, income, and schooling her
two daughters. Confirm consent, wording, name, age, location, and image rights.

**Comment:**

> 

### HOME-05 — Donation appeal — 🟡 Review

- `Ensemble, construisons un impact durable.`
- Swiss tax-deduction note.
- Shared donation banner and CTA.

**Comment:**

> 

### HOME-06 — News/blog prompt — ⚪ Optional

Currently contains introductory copy and one `Lisez plus d’articles` button. No articles are shown
on the homepage because the existing article was deliberately removed from homepage promotion.
Consider restoring a story card once new content exists.

**Comment:**

> 

### HOME-07 — Newsletter and social links — 🔴 Required

- Newsletter signup presentation + supporting photo.
- Social text links for Facebook, Instagram, YouTube, and LinkedIn.
- 🔴 Connect the newsletter service.
- 🔴 Replace all placeholder social URLs.

**Comment:**

> 

## 4. Eau & Santé / WASH — `/projets/wash-project/`

### WASH-01 — Hero — 🟡 Review

- Eyebrow: `Depuis plus de 10 ans • Notre programme WASH au Cambodge`.
- Title/tagline: `Eau & Santé` / `L'eau, source de vie, de santé et d'avenir.`
- Intro to the four connected program areas.
- CTA: `Faire un don`.

**Comment:**

> 

### WASH-02 — Objectives 2026–2028 — ✅ Ready

- 60+ deep-well drillings.
- 150+ family toilets.
- 30+ schools, health centres, and prisons supported.
- 45+ families in sustainable agriculture.
- 25,000+ lives impacted.

Values are marked in source as confirmed in July 2026.

**Comment:**

> 

### WASH-03 — “Pourquoi l'eau change tout” — 🟡 Review

Explains health, education, household autonomy, and generational impact. Links to the WHO French
homepage as a source. Consider linking the exact WHO publication supporting the stated claim.

**Comment:**

> 

### WASH-04 — Four program tabs — ✅ Ready

- Eau potable.
- Assainissement.
- Hygiène.
- Agriculture familiale.

Each contains a summary and link to its detailed page.

**Comment:**

> 

### WASH-05 — “Financez un Spot WASH” — 🟡 Review

- Positioning for businesses, classes, clubs, and groups.
- Equation: `$1,500 = 5 families`.
- Includes one well with manual/electric pump, five filters, five toilets/showers, hygiene kits and
  training, and local follow-up.
- Claims 100% direct allocation and partner matching.
- CTAs: sponsor a Spot WASH / become a partner.
- 🟡 The replacement text was not supplied; the current expanded version is a proposed draft.
- 🟡 Confirm currency, price, inclusions, matching arrangement, and claims.
- ⚪ A dedicated page naming past corporate/group funders was suggested but lacks source data.

**Comment:**

> 

### WASH-06 — Program timeline — 🟡 Review

- Three summary phases: launch/works (6–9 months), finishing/training (to 12 months), and follow-up/
  final report (12–15 months).
- Separate interactive `24-step journey` loaded from structured data.
- 🟡 Check that the summary timings and all 24 detailed steps match current operations.

**Comment:**

> 

### WASH-07 — Donation banner — 🟡 Review

Shared direct donation appeal.

**Comment:**

> 

### WASH-08 — “Notre approche” / ODD — 🟡 Review / 🔴 Required

- Alignment with Cambodian government goals and SDG 6.
- Displays SDG logos 1–6.
- 🔴 Exact UNICEF PDF URL is still missing.
- 🟡 Review whether all six displayed SDGs are explained adequately in the copy.

**Comment:**

> 

### WASH-09 — “Nos Réalisations” — 🔴 Required

Three cards: manual drilling to 30 m, hydraulic drilling to 150 m, and rainwater collection.
The final real photos and explanations are still needed.

**Comment:**

> 

### WASH-10 — “Sur le terrain” gallery — 🔴 Required

Eight intended locations: well construction, manual pump, families filling containers, completed
latrine, handwashing session, family garden, poultry raising, and local-team follow-up. All eight
referenced gallery files are currently missing and display the photo fallback.

**Comment:**

> 

## 5. Drinking water — `/projets/wash-project/water/`

### WATER-01 — Hero and situation — 🟡 Review

Positions safe water as the first step out of extreme poverty and describes contamination in rural
Cambodian water sources.

**Comment:**

> 

### WATER-02 — Four impact statistics — 🟡 Review

- One child dies every 60 seconds from preventable unsafe-water diseases.
- 2.6 million deaths per year.
- 43% concern children under five.
- 16,000 lives per week could be saved.

These are consequential public-health claims: verify each value, date, scope, and exact primary
source before launch.

**Comment:**

> 

### WATER-03 — “Nos solutions” — 🔴 Required

Four benefits: public health, economic growth, women’s empowerment, and safety/dignity. Several of
the referenced final photos are absent.

**Comment:**

> 

### WATER-04 — “Nos actions” — 🟡 Review

Explains SDG alignment, work in underserved villages, local collaboration, installation,
maintenance, and long-term sustainability.

**Comment:**

> 

## 6. Sanitation — `/projets/wash-project/assainissement/`

### SAN-01 — Hero and situation — 🟡 Review

Introduces the health and dignity effects of inadequate rural sanitation, including the stated
`65%` figure. Verify the statistic and source.

**Comment:**

> 

### SAN-02 — “Nos solutions” — 🔴 Required

Four cards: safe latrines, disability access, gender equity, and dignity/self-esteem. Two referenced
photos are currently missing.

**Comment:**

> 

### SAN-03 — “Nos actions” — 🟡 Review

The source site had accidentally merged text. The current section is a logical reconstruction and
must be approved or rewritten by the association.

**Comment:**

> 

## 7. Hygiene — `/projets/wash-project/hygiene/`

### HYG-01 — Hero and situation — 🟡 Review

Explains the gap between access to facilities and knowledge/practice of good hygiene.

**Comment:**

> 

### HYG-02 — “Nos solutions” — 🔴 Required

Four cards: handwashing, food hygiene, body/menstrual hygiene, and household hygiene/recycling.
All four referenced photos are currently missing.

**Comment:**

> 

### HYG-03 — “Nos actions” — 🟡 Review

Community training, clean water storage, healthy surroundings, sun-drying dishes, and latrine
maintenance.

**Comment:**

> 

## 8. Sustainable agriculture — `/projets/wash-project/agriculture/`

### AGRI-01 — Hero and situation — 🟡 Review

Four challenges: outdated techniques, dry-season water access, low crop diversity, and lack of
training.

**Comment:**

> 

### AGRI-02 — “Nos solutions” — ✅ Ready

Sustainable methods, water management, crop diversification, and autonomy/training.

**Comment:**

> 

### AGRI-03 — “Nos actions” — 🟡 Review

Family gardens, basic livestock raising, field training, and local mutual-support groups.

**Comment:**

> 

## 9. Education / Centre Roubroum — `/projets/education/`

### EDU-01 — Hero and “Un avenir pour chaque enfant” — 🟡 Review

Introduces the education program and Centre Roubroum’s role in providing a safe place, learning,
nutrition, values, and personal development.

**Comment:**

> 

### EDU-02 — Core action cards — 🔴 Required

Three cards: personalised school support, nutritious snack, and values education. All three final
photo files referenced by these cards are currently missing.

**Comment:**

> 

### EDU-03 — Centre Roubroum presentation video — 🔴 Required

The video slot is implemented but displays `Vidéo à venir`. Supply the approved YouTube link/video.

**Comment:**

> 

### EDU-04 — “Une solution holistique” — 🟡 Review

Explains how education, nutrition, emotional development, creativity, and values work together.

**Comment:**

> 

### EDU-05 — “Le centre Roubroum en chiffres” — 🔴 Required

- `15+` average pupils per class — placeholder.
- `30%` of children living with one parent — placeholder.
- `8+` teachers and supervisors — placeholder.

Confirm or replace all three statistics.

**Comment:**

> 

### EDU-06 — “Notre Programme” — 🟡 Review

Four cards: English, art/creativity, Khmer/mathematics, and Sunday school. Review the phrase
`école du dimanche` and the explanation of Christian-inspired values for audience clarity.

**Comment:**

> 

### EDU-07 — “L'histoire de Soan” — 🔴 Required

Story section exists, but the requested testimonial video is still a placeholder. Supply the
approved video/link and confirm consent and story text.

**Comment:**

> 

### EDU-08 — “La vie à Roubroum” gallery — 🔴 Required

Eight intended images (classroom, English, painting, shared meal, homework, recreation, Sunday
school, centre exterior) are currently missing.

**Comment:**

> 

## 10. Entrepreunariat — `/projets/entrepreunariat/`

> Editorial note: the site consistently uses `Entrepreunariat`, but standard French spelling is
> `Entrepreneuriat`. Decide whether to correct the visible text and route.

### ENT-01 — Hero and development situation — 🟡 Review

Introduces skills training, project viability, governance, financing, and sustainable autonomy.

**Comment:**

> 

### ENT-02 — “Le social business” — 🟡 Review

Social-purpose enterprises, ongoing vocational training/employment, and local economic autonomy.

**Comment:**

> 

### ENT-03 — “Entreprise familiale” — 🟡 Review

Income-generating activities, training adapted to family constraints, and women’s participation.
The `Formation adaptée au contexte familial` paragraph is a proposed reconstruction and requires
association approval.

**Comment:**

> 

### ENT-04 — “Projets & initiatives” — 🟡 Review

Sector mapping, feasibility studies for social enterprises, and governance workshops.

**Comment:**

> 

### ENT-05 — Testimonials — 🟡 Review / 🔴 Required

Confirm all testimonial identities, wording, consent, and portraits. One referenced testimonial
portrait is currently missing.

**Comment:**

> 

### ENT-06 — “Sur le terrain” gallery — 🔴 Required

Eight intended images (weaving, market, family commerce, governance, restaurant training,
livestock, textile sales, field support) are currently missing.

**Comment:**

> 

## 11. About — `/a-propos/`

### ABOUT-01 — Hero and “À notre sujet” — 🟡 Review

Legal status, 2006 founding, Swiss public-benefit recognition, annual accounts, and human-centred
mission. Verify legal phrasing and punctuation.

**Comment:**

> 

### ABOUT-02 — Mission & Vision — 🟡 Review

Four mission cards plus an overview of sustainable, inclusive, equitable development.

**Comment:**

> 

### ABOUT-03 — Values — 🟡 Review

Four values cards including solidarity, dignity, mutual respect, and active hope/faith-inspired
engagement. Confirm final wording.

**Comment:**

> 

### ABOUT-04 — History — 🔴 Required

Timeline from Sarah Venditti Maye’s 1997 Cambodia experience through the 2006 founding and the
family’s move in 2013. The archive image is currently missing. Review personal/historical details
and spelling of every named team member.

**Comment:**

> 

### ABOUT-05 — Team — 🔴 Required

Four profiles: Sarah Venditti, Béatrice Hirt, Laurent Lavigne, and Damaris Waroux. All portraits are
currently missing, and the short biographies are explicitly placeholders awaiting approved full
bios. Also decide whether the page should show the Cambodia team and/or board structure.

**Comment:**

> 

### ABOUT-06 — Impact & results — 🔴 Required

Four cards: women’s inclusion, access to training, local economic development, and international
mobilisation. Two referenced final images are currently missing. Consider adding measurable results
or linking each claim to a project.

**Comment:**

> 

### ABOUT-07 — Partner and donor testimonials — 🔴 Required

Three draft profiles: Céline D., Maria, and Jean-Luc R. Their portraits are currently missing. The
handoff also identifies these testimonials as placeholders; replace/approve text and secure consent.

**Comment:**

> 

## 12. Comment aider — `/comment-aider/`

### HELP-01 — Hero and introduction — 🟡 Review

Positions giving and volunteering as concrete support for vulnerable communities in Cambodia.

**Comment:**

> 

### HELP-02 — Four ways to help — 🟡 Review / 🔴 Required

1. Donate.
2. Volunteer.
3. Organise a fundraiser/event.
4. Share the mission.

- 🔴 `Media Sociaux` currently links to a nonexistent `#reseaux-sociaux` target; replace it with
  real profiles or a valid section.
- 🟡 Consider changing the volunteer CTA `Appliquer` to natural French such as `Postuler` or
  `Proposer mon aide`.

**Comment:**

> 

### HELP-03 — “Devenir partenaire” — 🟡 Review

Promotes the Spot WASH as the primary corporate offer and provides a prefilled email CTA. Confirm
whether email is sufficient or a dedicated partnership form/page is needed.

**Comment:**

> 

### HELP-04 — Testimonials — 🔴 Required

Sokny, Maxime, and Anouk. All three referenced portraits are missing. Confirm authenticity, consent,
names/locations, and wording.

**Comment:**

> 

### HELP-05 — FAQ — 🟡 Review

Covers Swiss tax deductions, choosing a project, non-binding sponsorship, and remote support.
Confirm tax/legal answers and whether the undefined term `parrainage` should be explained.

**Comment:**

> 

### HELP-06 — Support form — 🔴 Required

The form is visually complete but does not send submissions. See `GLOBAL-04`.

**Comment:**

> 

## 13. Donation — `/faire-un-don/`

### DONATE-01 — Hero — 🟡 Review

Thank-you message and compact page heading.

**Comment:**

> 

### DONATE-02 — TWINT payment — 🔴 Required

Currently a visual placeholder only. Supply the merchant QR code/link, confirm suggested amounts,
currency, payment instructions, reference fields, and whether an automatic receipt is required.

**Comment:**

> 

### DONATE-03 — Donation/contact form — 🔴 Required

The form does not process donations or send contact data. Decide whether it should accompany an
external payment flow, collect a pledge, or be replaced with a proper donation provider.

**Comment:**

> 

### DONATE-04 — Payment information — 🔴 Required

No bank/IBAN, card payment, postal payment, recurring-gift option, currency guidance, or receipt
process is currently presented. Confirm which giving methods the association wants to support.

**Comment:**

> 

## 14. Blog and category pages

### BLOG-01 — Blog index `/blog/` — 🔴 Required

- `Articles à la une`: currently one article.
- `Articles récents`: empty.
- `Archives`: empty.
- Category links: Humour and Opinions.
- Add 2–3 new articles to make the blog feel active, or simplify the page until content exists.

**Comment:**

> 

### BLOG-02 — Article `/de-nouvelles-perspectives/` — 🟡 Review / 🔴 Required

The only published article, filed under Opinions. Its referenced lead image is currently missing.
Review article text, author/date/category metadata, and confirm whether a 2025 article should remain
the sole launch article.

**Comment:**

> 

### BLOG-03 — Opinions `/category/opinions/` — ✅ Ready

Lists the single published Opinions article.

**Comment:**

> 

### BLOG-04 — Humour `/category/humour/` — 🔴 Required

The page is intentionally empty after two articles were removed. Either publish replacement content,
remove the category from the blog, or remove the route before launch.

**Comment:**

> 

## 15. Consolidated launch priorities

### Priority 1 — Functional blockers

- Connect the contact/support/donation form to a secure endpoint.
- Connect the newsletter to a mailing service.
- Implement real donation methods, especially TWINT, and clarify what the donation form does.
- Replace all dummy social and Telegram links.

### Priority 2 — Missing assets

- Official logo and favicon.
- 57 referenced content images are currently absent, including all three galleries, team portraits,
  multiple testimonials, the blog lead image, and several project cards. Missing files gracefully
  show `Photo à venir`, but they are visible content gaps.
- Two Education videos: Centre Roubroum overview and Soan testimonial.
- Obtain usage rights and consent; blur children where required.

### Priority 3 — Content and factual approval

- Confirm the three Education statistics.
- Approve reconstructed sanitation and family-training text.
- Finalise the Spot WASH offer and verify its financial claims.
- Verify health statistics and link exact primary sources (WHO/UNICEF).
- Approve team bios, testimonials, identities, and consent.
- Resolve the empty Humour category and thin blog.

### Priority 4 — Legal, brand, and editorial polish

- Validate privacy/data-retention language and decide on a privacy policy page.
- Confirm donation/tax-deduction wording and legal organisation description.
- Decide whether to correct `Entrepreunariat` to `Entrepreneuriat`.
- Confirm canonical domain, copyright year, SEO descriptions, and social sharing images.
- Review French consistency, punctuation, capitalisation, and CTA labels site-wide.

## 16. Build status

- `npm run check`: passes with **0 errors, 0 warnings, 0 hints**.
- `npm run build`: passes; **15 static pages** are generated (including the sitemap route).
- This confirms technical compilation only; the red launch items above remain open.

## 17. General review notes

Use this space for feedback that applies across multiple pages.

**Comment:**

> 
