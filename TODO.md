# TODO

Task IDs `LAND-n` follow the TODO rules in the workspace CLAUDE.md. Next free: LAND-132 (121 to 129 are on other branches).

- [x] LAND-131 On-prem guide, Windows steps, after a first try in WSL failed (RUN-109; user, 2027-01-02; docs/land-131-windows-docker, cut
      from the live version): Docker must be the one inside Ubuntu, with a check; install under `~/sageion`, not on a `/mnt/` drive; what two
      error messages mean; copy `tls/ca.pem`, never `tls/ca.key`. what to do when Docker refuses the Ubuntu user. Published 2027-01-02,
      with installer 0.1.0-rc10.2. Still no full install on Windows (RUN-73), and the page says we haven't run the steps ourselves
- [x] LAND-130 On-prem guide: the installer's email question is named in step 2, with what to answer (user, 2027-01-02;
      docs/land-130-email-question, cut from the live version). Right for the published installer, where Enter means `later`, and for
      the next one, where Enter means `test` (RUN-108). Published 2027-01-02

## Legal details for /privacy, /dpa and /subprocessors
- [ ] LAND-117 Privacy page: a new report of the same Sageion Cloud account replaces the one before, which is then deleted (COMP-113, QRY-92;
      docs/land-117-averaged-reports). Text approved by the user 2027-01-01. Publish with or after the release of QRY-92, not before, and set the date on the page
- [x] LAND-120 (docs/land-120-licence-steps, published 2027-01-01, merge e8b430f2) Sign-up steps as a big "Do this first" block
      at the top of the on-prem guide and in the cloud guide's Prerequisite, for people who skim (user, 2027-01-01). "Usually within 24 hours" is
      gone from the site: company emails are approved at once since 2027-01-01 (AUTH-70 setting); put it back if review is switched on again
- [x] LAND-119 (docs/land-119-install-without-licence, published 2027-01-01 with LAND-120) On-prem guide: what to do when
      the installer says images could not be downloaded: it was started without a licence (RUN-104)
- [x] LAND-118 Privacy page: visitors of demo.sageion.com are counted per day, without a cookie (COMP-115, DEMO-9, CRMFE-14; asked by the user,
      2026-12-31; docs/land-118-demo-visit-counter). Published 2027-01-01 (merge cbdf77fc), before the demo site counts
- [ ] LAND-116 (written on docs/land-116-privacy-first-emails, 2026-12-31; waits for the user's yes to publish, then set the date on the page)
      Privacy page: people at companies we write a first email to: name, role, work address, where it is from, 180 days, how to say no
      (COMP-112). Must be published before the first email of MKT-11, planned for 2027-01-11
- [x] LAND-115 The local models' row on /model-results and the language line on /deployment show the newest run (QRY-90, 2026-12-31) instead of the
      one of 2026-12-23: the better one overall, but with 15 instead of 3 wrongly started skills, which the table says (user: "keep the best one").
      Each row has its test date, and both pages say the on-prem result is from the small built-in model, for testing only,
      one run on one system, and can be totally different with other skills or another model (docs/land-115-newest-test, 2026-12-31). Published 2026-12-31
- [x] LAND-114 /model-results shows two of our own test runs, marked as ours and not as customer reports (user, 2026-12-31): GPT-6 Luna and the
      local models we ship, 240 questions. From AIAgentHF_Query eval/intent/results; the 21 questions without a result count as not handled.
      The language line on /deployment said "almost every time" and now gives the counts (docs/land-114-own-tests, 2026-12-31). Published 2026-12-31
- [x] LAND-113 Sageion Cloud customers can send a report too (ADM-224): `/model-results` says where, and shows "Sageion Cloud" for theirs; the
      sentence on /privacy covers it (docs/land-113-cloud-reports, 2026-12-31, on top of LAND-112). Publish only with or after the
      production release of QRY-91, ABS-104, LIC-7, PLAT-17 and ADM-224: until then nobody has the card
- [x] LAND-112 "Compare models before you switch" is gone from What's new and the pricing table (user, 2026-12-31): switching works on the existing
      setup, and that is what both say now. A comparison comes only from results customers shared: What's new links /model-results, which shows
      the reports we approved, or else asks people to try a model and tell us. The words "send a report" wait for a release with the key that
      seals reports (RUN-79; the card is hidden without it), and Sageion Cloud has no such card at all (docs/land-112-switch-models, 2026-12-31). Published 2026-12-31
- [x] LAND-111 The docs use the admin's new names: "All apps / This app" and "Allowed websites" (ADM-222; docs/land-111-clearer-names, 2026-12-31).
      Published 2026-12-31 with LAND-106 and LAND-108 to LAND-110
- [x] LAND-110 Languages at a glance: "Guests can write in 12 languages, always on" next to "The assistant replies in the languages you choose" on the
      home page, the same in What's new and the roadmap. The site said guests may write in a language "you turn on"; the ticks are about replies
      only (docs/land-110-languages, 2026-12-31; with ADM-221, PLAT-15). Published 2026-12-31
- [x] LAND-109 Docs for buttons on a card (API, chain, skill; ADM-215, ADM-216) and variables in an OpenAPI import (ADM-217), also in What's new
  (docs/land-109-card-buttons, 2026-12-31)
- [x] LAND-108 Pages for the CEO, the CTO and developers, in the sales deck's words: "What do you want to know?" and "The wall / With Sageion"
      (instead of the ten problem cards) on the home page, "Has your agent met these yet?" on /why-runtime, "Keep the winner" on /pricing,
      Sageion Allies on /partners, moving with a setup file corrected on /deployment (feat/land-108-reader-paths, 2026-12-31). Published 2026-12-31
- [x] LAND-107 The 14-Day Co-Build: a free POC on the visitor's own APIs, on the home page and /contact_us (`components/CoBuild.js`), and
      the hero's second button leads to it (feat/land-107-free-demo, 2026-12-31). Published 2026-12-31
- [x] LAND-105 On-prem guide: the install commands always fetch the newest installer (`--pull always`). A customer who tried 0.1.0-rc8 before
      still has that image, and Docker would have used it again (docs/land-105-newest-installer, 2026-12-30). Published 2026-12-31
- [x] LAND-106 Docs for lists that come a page at a time (ABS-102, CC-75, ADM-210): the API editor's setting and "Show more" / arrows in the chat, also in What's new
      (feat/land-108-reader-paths, 2026-12-31). Published 2026-12-31
- [x] LAND-104 (published 2026-12-30) Hotels next to restaurants (needs OPS-10 on production): page /hotel-operations, solution /solutions/hotel-software, home, roadmap, docs,
      pricing, footer (docs/land-104-hotels, 2026-12-30). Publish only once Hotels is open there
- [x] LAND-103 (published 2026-12-30) What batches 2 and 3 brought: What's new, docs (the chat's settings, chat history, copy an app, setup files, moving between
      cloud and own server), /platform, home, pricing, /deployment, roadmap (docs/land-103-setup-files, 2026-12-30). Publish only with or
      after the production release of batch 3; set the release's month in What's new then
- [x] LAND-101 (published 2026-12-30) Privacy notice: the second email address for notices (AUTH-81); on-prem guide: `SAGEION_LINK_PORT` (RUN-86). Written on
      docs/land-101-second-email (2026-12-29). Publish only with or after the production release of both, and an installer that has RUN-86
- [x] LAND-100 `npm audit` named 5 packages of the website's build (1 critical); now none: next 15.5.31, sharp 0.35.6, source-map-js, semver, and
      `overrides` in package.json for the postcss that next pins; drop it when next brings 8.5.23 or newer (fix/land-100-packages, 2026-12-29).
      All 112 pages have the same text and layout as before. The live site is plain files and never ran them
- [x] LAND-99 On-prem guide and /deployment: servers without internet get the offline package, in the installer since 0.1.0-rc9 (RUN-40, RUN-82;
      docs/land-99-offline-package, published 2026-12-29)
- [ ] LAND-98 Partners page without the form that threw every application away: types, steps, rules, no rates (feat/land-98-partners-page,
      published 2026-12-29). Once the partner programme is open (it starts closed, COMP-108) switch `APPLY` in `src/app/partners/page.js` to
      https://admin.sageion.com/partners/apply, then link the page in the footer.
- [x] LAND-97 Docs, Client Integration: one uid is one person in the whole account, apps with their own numbering need a prefix (UAUTH-18; docs/land-97-user-ids,
      published 2026-12-29)
- [ ] LAND-96 Model results customers share (QRY-32, QRY-51, COMP-103). Published 2026-12-29: the docs section, the sentence on /privacy
  (docs/land-96-*) and the page /model-results (feat/land-96-model-results-page), which reads the published list itself. Left, once results are published: take `robots: noindex` out of the page, add it to sitemap.js and the footer.
- [x] LAND-95 The six missing /platform screens, drawn from the admin code (branch feat/land-95-missing-screens, 2026-12-27)
- [x] LAND-94 15 admin screens on /platform redrawn clean (`AdminFeatures/AdminUi.js`; keep them like the real admin) (branch feat/land-94-clean-admin-ui, 2026-12-27)
- [x] LAND-93 Hero polish: the run is shown inside the CRM, Lexend headlines, smaller section headings (branch feat/land-92-calm-hero, 2026-12-27)
- [x] LAND-92 Calmer hero on the home page: one message and one real clip, four short facts below it (branch feat/land-92-calm-hero, 2026-12-27)
- [x] LAND-89 Real product on the home page and /platform: seven clips in the demo row, "How it works" step by step with clips, 24 new pictures (branch feat/land-89-product-clips, 2026-12-27)
- [ ] LAND-90 Fill the "Still needed" slots. Only `npm run dev` shows them, the live site never does (`shared/ProofSlot.js`)
      - Home: one customer quote with their written OK, 3 to 6 logos, one measured number, one short customer story
- [x] LAND-91 What else kickdemo.com does better: try the demo right in the hero; one idea per section with more space
      Done (feat/land-91-questions, published 2026-12-29): common questions per reader (CTO, product owner, support lead) and a
      picture of a run (`ReaderQuestions.js`, drawn after the admin's Trace lookup)
      Then (feat/land-91-try-in-hero, 2026-12-29, not published): pick one of three requests in the hero and watch that real run, with a link to
      the live demo's page for it (the live demo needs a sign-in, so it isn't embedded); more space between the home page's sections
- [x] LAND-87 Docs: "Any Language: the Core APIs", what @sageion/node does as plain HTTP and encryption, so anyone can write a package for their language and send it to us (branch docs/land-87-backend-recipe, 2026-12-27)
- [ ] LAND-88 Packages for other languages, from the community or our own (user, 2026-12-27: later). List each one in that docs section once we have read and tested it.
      Drafts for Python, PHP, Java, C#, Go and Ruby, never run: `sdk-drafts/` in the workspace root on .23
- [x] LAND-86 How each chain step runs (normal, async, manual): docs table with three rules, home page, what's new (needs ADM-139 in prod before publishing) (branch docs/land-86-chain-choices, 2026-12-26)
- [x] LAND-85 Docs: how to send a file to an API in each upload style, and what is not supported yet (ABS-71 and ABS-72 are in prod since 2026-12-26) (branch docs/land-85-file-uploads, 2026-12-26)
- [x] LAND-84 Docs: "Auth Key" is now Client Secret, sent to the login server without a popup (needs ADM-132 in prod before publishing) (branch docs/land-84-client-secret, 2026-12-26)
- [x] LAND-1 Filled in `src/app/legal/entity.js` (2026-12-20): Powermetica Softwares Private Limited,
      CIN U62099UP2025PTC219254, registered office in Ghaziabad (from public MCA-derived records:
      check against the MCA portal), grievance officer via support@sageion.com, no EU/UK
      representative, Indian law and Ghaziabad courts, contact retention 24 months, closed accounts
      deleted within 90 days, breach notice 48 hours.
- [ ] LAND-2 `src/app/subprocessors/page.js`: Hugging Face region, and the execution-history database host
      and region (still highlighted on the page). Prod email is listed as Gmail (EmailHandler's
      default SMTP server): change it if prod uses ZeptoMail.
      2026-12-22: the execution-history host is MongoDB Atlas (executionHistoryHandler site_config), now named on
      the page. Still to confirm: the Atlas cluster region, the Hugging Face Spaces region, prod SMTP (Gmail or ZeptoMail).
- [ ] LAND-3 Before promising "within 90 days", switch on AuthHandler's account purge in prod
      (`ACCOUNT_PURGE_APPLY=true` after a dry run).
- [ ] LAND-4 Decide whether to name a person as grievance officer (DPDP Rules ask for contact details of
      a person able to answer); a role mailbox is used for now.
- [ ] LAND-5 Have a lawyer read /privacy and /dpa once.

## Security contact (security.txt, /security#disclosure)
- LAND-6 `public/.well-known/security.txt` and the disclosure section use support@sageion.com: create
  security@sageion.com if you want a separate inbox, and update both.
- LAND-7 `Expires:` in security.txt is 2027-12-18: renew it before then (RFC 9116 wants under a year).
- LAND-8 Decide whether to promise an acknowledgement time for reports (for example 3 working days).
- [ ] LAND-9 GDPR, DPDP and EU AI Act now show "Aligned" (2026-12-20), because the checks behind them
      (retention, AI disclosure, COMP-12/55/56) are not live in production yet. Switch them back to
      "Compliant" once they are. CSA STAR Level 1 shows "In progress" until the registry submission
      (COMP-24/49) is accepted.

## Positioning and comparisons
- [x] LAND-10 Home page names the buyer (companies building restaurant and hospitality software), shows
      "one setup instead of five projects", and moves technical detail to /platform and /why-runtime;
      new /compare hub and six comparison pages; every claim on the site checked against the code
      and reworded where it could not be backed (feat/positioning-compare, 2026-12-20).
- [ ] LAND-11 Re-check /compare facts (src/app/compare/data.js) every quarter and before big launches:
      these products change fast (renames, shutdowns, acquisitions). Next check: March 2027.
- [x] LAND-13 /compare: build-it-yourself page rewritten from model-provider docs; new pages for Intercom Fin/Zendesk/Ada,
  Voiceflow/Botpress, Copilot Studio/Dialogflow CX, Vercel AI SDK and Sierra (2026-12-20)
- [x] LAND-14 /compare round 3: pages for Salesforce Agentforce, Rasa, Kore.ai/Cognigy; Temporal and Composio folded
  into build-it-yourself; Sierra retired (old URLs refresh and are noindex) (2026-12-20)
- [x] LAND-15 sitemap.xml and robots.txt (none before), listing public pages and every compare page (2026-12-20)
- [x] LAND-16 SEO pass: titles 30-70 and descriptions under 160 characters on every page, canonical URLs,
  Open Graph, Organization/SoftwareApplication JSON-LD, IndexNow ping after each deploy (2026-12-20)
- [ ] LAND-17 List Sageion on G2 (free vendor profile)   (after prod is tested end to end)
      Claude drafts the copy from the site and fills the forms in the browser; the user signs in with an
      @sageion.com email, enters codes, accepts terms and approves the final submit. G2 reviews it (days to weeks).
- [ ] LAND-18 List Sageion on Capterra (Gartner Digital Markets, free listing)   (after prod is tested end to end)
      Same split as LAND-17. One listing also feeds GetApp and Software Advice.
- [ ] LAND-19 Plan a Product Hunt launch   (after prod is tested end to end)
      A launch day, not a listing: pick a weekday, prepare tagline, gallery, maker's first comment, and a few
      people ready to try it and comment on the day. Claude prepares assets; the user posts from their account.
- [ ] LAND-20 Ask pilot customers and partners for honest G2/Capterra reviews   (needs LAND-17, LAND-18)
      Claude drafts the request email only; never writes or posts reviews.
- [x] LAND-21 Lighthouse pass: accessibility 100 on 35 of 36 pages (docs 98: heading order in doc content),
  self-hosted Lexend and Font Awesome (no CDN stylesheets), hero videos 14 MB -> 1.8 MB with a poster,
  Platform screenshots PNG -> WebP (2.7 MB -> 0.7 MB), contrast, heading order, nav list, labels (2026-12-20)
- [x] LAND-22 IndexNow: Bing refused the first key (pinged before Pages served the file); new key, and the
  deploy now waits until the key file is live before pinging (2026-12-21)
- [x] LAND-23 Documentation heading order: no skipped levels, callout titles no longer headings, empty
  sidebar headings removed; accessibility 100 on all 36 pages, looks unchanged (2026-12-21)
- [x] LAND-24 Docs performance: docs prerendered into the HTML (was client-only behind useSearchParams),
  no Suspense swap, sidebars and navbar pills chosen by CSS not JS (layout shift 0.8 -> 0 on phones,
  site-wide), numbered list overlap on phones fixed (2026-12-21)
- [x] LAND-25 Docs accessibility now that the sidebar is in the HTML: collapse button no longer crowds the
  first link button, placeholder text contrast (2026-12-21)
- [x] LAND-26 Docs rendered on the server: static content as HTML, only the frame and small widgets
  (copy, accordion, tabs, list toggles, scroll links) run in the browser; content identical to before
  (text and structure hashes match live) (2026-12-21)
- [x] LAND-27 Docs sidebar link icons open the section and scroll to it (all 28 tested; phone drawer closes),
  Code Example / Platform / APIs & Workflows point at real sections; icons hidden for API Configs,
  Auth Servers, Connections & Actions until those docs exist (2026-12-21)
- [x] LAND-28 Docs sections API Configs, Auth Servers, Connections & Actions under a new
  "APIs & Workflows" heading; every statement checked against qchat_fe AiAgentWorkFlow code;
  sidebar links shown again (2026-12-21)
- [x] LAND-29 Fact-check of all served docs against the code (client_p2a, @sageion/node 0.2.10,
  qchat_fe, autoBotHandler, AuthHandler, AIAgentHF_Query): ~40 wrong statements fixed (2026-12-21)
- [x] LAND-30 Docs "Inviting a support user": say the link expires after 7 days, once AUTH-54 is on prod
      (needs AUTH-54 on master/AWS prod; today the page only says the link works once)
      Closed 2026-12-28: AUTH-54 is on master and the page says 7 days.
- [x] LAND-31 Home speaks to vertical-SaaS / CRM CTOs and founders: not a chatbot, who it is (not) for, the
      maintenance trap, the same workflow built two ways, two pieces of code; person handover removed from
      home and /compare (live chat is off in the widget) (feat/home-vertical-saas, 2026-12-21)
- [x] LAND-33 Home trap told as a horror story in six chapters (identity and compliance, waiting work,
      per-customer forks, endless requests or settling for less, wrong-piece migrations) with Sageion as the
      rescue card; example tools named in the stitch cards with /compare links; "etc." on open lists
      (feat/home-trap-names, 2026-12-21)
- [x] LAND-56 Every other public page checked against dev: starting agents from a server shown as planned (the SDK on
      that page never existed), identity and DPA wording on tokens and signed ids, connectors list, languages no longer
      "rolling out", placeholder figures and dead buttons removed, nine dead links fixed, what's new and roadmap brought up to date, seven old
      chat-product pages forward to current ones (fix/land-56-outdated-pages, 2026-12-24)
- [x] LAND-59 Pricing comparison table redesigned: one icon set with a fitting icon per feature, check marks and dashes
      instead of emoji, Runtime highlighted, plan names stay in view, fits a phone (feat/land-59-comparison-table, 2026-12-24)
- [x] LAND-58 Pricing: on-prem Enterprise says "Apps by contract" (was no app limit) and Dedicated says 24/7 support is
      for urgent problems (was everything) and its limits are "sized to you", agreed in the contract (fix/land-58-enterprise-promises, 2026-12-24)
- [x] LAND-57 Blog: the two unwritten articles (attachment model, human in the loop) are off the list; their old links go
      to the blog (fix/land-57-blog-list, 2026-12-24)
- [x] LAND-54 Docs match dev, written as if dev is live (publish with or after the prod release): signed ids in every
      framework example and what is refused by default, PATCH / DELETE, file uploads, confirm before running, Failed AI
      Intents, Connectors name and account choice (feat/land-53-docs-redesign, 2026-12-24)
- [x] LAND-55 Docs: how a customer turns on "require signed ids" themselves (feat/land-55-signed-ids, 2026-12-24; publish
      only after the admin with ADM-112 is released)
- [x] LAND-53 Docs page redesigned: a welcome with two ways in (decision makers, developers), + / − on every
      section and menu row, a one-line description per section, whole menu rows clickable, calmer tables, code and
      notes; a shared #section link opens its section (feat/land-53-docs-redesign, 2026-12-24)
- [x] LAND-52 Strip under the menu: "Acts as your signed-in user" and "Our cloud or your servers" replace "Minimal data
      by design" and "No per-token AI bills" (cost before the reader knows the product, and untrue with own AI keys);
      the billing line stays on /pricing (fix/land-52-top-strip, 2026-12-24)
- [x] LAND-51 /compare/n8n: "The same job, two ways", six steps from n8n's own docs next to ours
      A page can attach a user ID to n8n's chat; the old "no way to know who is signed in" was too strong
      (docs/land-51-n8n-same-job, 2026-12-24)
- [x] LAND-50 Docs open with "How Sageion Works: One Order, Start to Finish": the architecture as one short story, a
      path diagram and a who-does-what table. Docs text now renders **bold** and `code` instead of showing the marks
      (docs/land-50-architecture-story, 2026-12-24)
- [x] LAND-49 On-prem facts match the 0.1.0-rc2 install (local model, no-data-leaves setting, install.sh, ARM, IP
      address, honest AI speed); on-prem is a yearly licence, not part of Dedicated; /compare gains "runs with the
      signed-in user's own access" and drops the restaurants-only row (docs/land-49-onprem-compare, 2026-12-24)
- [x] LAND-48 /blog title and description speak to vertical SaaS, hospitality as the first example
      (fix/blog-vertical, 2026-12-21)
- [x] LAND-47 Docs (All Chats, Why Multi-Region): "users connect to the nearest server" was wrong; an app runs in
      the one region picked at creation (fix/docs-region, 2026-12-21)
- [x] LAND-46 Deleted unused leftovers: pricing/page copy.js, SolveSectioncopy.js, HowDiffrentMagicChat.js
      and its CSS (nothing imported them) (chore/dead-files, 2026-12-21)
- [ ] LAND-45 Remove Branding on /pricing (Runtime and Dedicated) matches prod   (needs appsHandler 65fe877 on prod,
      client_core 6cf1882 released)
      The page went live 2026-12-21 before the backend and widget, so until both are on prod a Runtime app
      that hides the badge still shows it (feat/pricing-remove-branding).
      Check after prod, then tick:
      - Runtime (or Dedicated) test app: Branding tab, switch "Powered by" off, save. The widget on a page
        listed in its whitelabel domains shows no "Powered by Sageion"; the settings gear is still there.
      - Pilot test account: saving with "Powered by" off is refused (403, "available on the Runtime and
        Dedicated plans").
      - Downgrade: move the Runtime test app's account to Pilot; within 5 minutes (plan cache) the widget shows
        the badge again without a re-save. Move it back afterwards.
      - If any of these fail: take Remove Branding off /pricing again until fixed.
      2026-12-28: both changes are on master, so the checks below can be done now.
- [x] LAND-44 /pricing feature tiers checked in code. Intent config, response designer, analytics and
      connectors are the same on every plan (no Basic/Full/Enterprise); RBAC is one system, plans differ only in
      seats (Pilot: owner only); "Set Up Like Another App" not on Pilot (1 app). Removed: Remove Branding (the
      widget always shows "Powered by"; see CC-15), Audit Logs (none; Run History on all plans instead), Custom
      Connectors (none), Multi-region as Dedicated-only (every plan picks US or India). On-prem is a separate
      licence. "Global edge" -> "Hosted in the US or India" (fix/pricing-tiers, 2026-12-21). Service promises
      (Priority/24/7 support, account manager, SLA, QBRs) left as they are: the user's call.
- [x] LAND-43 /pricing checked against PlanHandler constants.py, AuthHandler staff limits and LicenceIssuer tiers: all
      numbers and prices match. Fixed: knowledge base is account storage (not per agent, not monthly); top-up
      pack sizes spelled out; "Unlimited" -> "No cap"/"No app limit"; "Custom API Rate Limits" removed (roadmap
      only); header and plan blurbs for vertical SaaS (fix/pricing-limits, 2026-12-21). Not verified in code: the
      per-plan feature tiers (Basic/Full designer, RBAC, analytics, Remove Branding, own AI keys gating, Audit
      Logs on Dedicated only), "Global edge", and service promises (24/7 support, account manager, SLA).
- [x] LAND-42 /solutions speaks to vertical SaaS: "CRM-Controlled Agent Runtime for Vertical SaaS", patterns for any
      vertical, hospitality as worked examples. Removed unbacked claims (runtime-enforced menu flags, Swiggy/Zomato,
      golden workflows, white-labelled UI per brand). Solutions menu cards all led to 404s (URLs built from titles,
      /solutions/company/...): now link real pages. Footer labels follow (feat/solutions-vertical, 2026-12-21)
- [x] LAND-41 /crm-controlled-agent-runtime: definition page for the category (what the product controls, how it
      differs from chatbot builders / frameworks / workflow engines in general terms, what it is not, FAQ,
      DefinedTerm + FAQPage JSON-LD, canonical); linked from the hero badge, home definition line, footer, sitemap
      at 0.9 (feat/category-page, 2026-12-21)
- [x] LAND-40 Chapter 5 adds hand-coding a screen per API, per error, again on every API change; rescue adds
      "Reusable screen templates and form components" (Preview Tester generates the first template from a sample;
      saved templates can be picked and reused; per-app UI field component library) (feat/horror-dynamic-ui, 2026-12-21)
- [x] LAND-39 Hero CTAs: "Start free" (admin signup) and "Book a call" (admin /schedule_demo, public booking form);
      demo video kept as a small "or watch a short demo" link; "Break the Demo" dropped (feat/hero-ctas, 2026-12-21)
- [x] LAND-38 /billing promised a per-restaurant metering export, invoice-shaped billing, an "attribution fee" and
      zero retention: none exist. Rewritten as "Usage & Data Custody" from the code (run records per app and user,
      7/30-day TTL, tenant-wide admin analytics, flat plan allowances, opt-in body capture, 30-day messages), saying
      plainly that per-customer reports, exports and limits are not built. Same claim fixed on /why-runtime,
      /partners, /platform; blog post "billing-attribution-without-holding-data" withdrawn (URL forwards to /billing)
      (fix/billing-claims, 2026-12-21). When per-customer usage reports ship, update /billing and bring the post back.
- [x] LAND-37 Chapter 4 adds per-customer plans, allowances, limits and metering; rescue adds "Every run recorded
      per app and user" (execution history). Rescue headline "the hard chapters", not "every chapter": tenants
      cannot set plans/limits for their own customers yet (rate limits and usage caps only on the roadmap),
      so never claim it until that ships (feat/horror-billing, 2026-12-21)
- [x] LAND-36 "The CRM-Controlled Agent Runtime" leads the hero as a large gradient badge above the headline,
      and replaces "Runtime, not framework" in the site-wide pill bar (feat/category-prominent, 2026-12-21)
- [x] LAND-35 Horror story in ten chapters: screens, interactions, flows that start flows, the slow drain
      (XSS, core business on hold); rescue card names screens and row buttons that start another API,
      chain or skill (feat/horror-screens, merged b46f63dd, 2026-12-21; deploy by hand)
- [x] LAND-34 Category name "CRM-Controlled Agent Runtime": hero, home definition line, titles and
      descriptions, platform/solutions headings, footer (feat/category-name, 2026-12-21)
- [x] LAND-32 /live-chat-features and industry pages still advertise live chat, which is switched off
      (client_p2a GLOBAL_FEATURE_FLAGS.live_chat=false): retired /live-chat-features, /real-estate, the 17
      accidental /components/... routes and the old /instant-auth-chat, /no-auth-only-chat, etc. pages
      (noindex + forward to a current page, out of the sitemap); /ai-transparency says no handover
      (fix/live-chat-claims, 2026-12-21). When live chat ships, write a new page for it.
- [ ] LAND-12 Replace the illustrative numbers with real ones from the first production customer
      (setup time, operations run, approval turnaround) and add a case study with their permission.
- [x] LAND-60 The site moves and answers the visitor: each component arrives the way its subject works (approval waits
      and resumes, code types, badges are stamped, connectors plug in), a light follows the cursor over cards,
      buttons lean and ripple, lists follow the reader; docs, legal and articles only get a progress line and headings;
      off for reduced motion (`components/SiteMotion.js`, `siteMotion.css`) (2026-12-24)
- [x] LAND-61 Home "Two pieces of code" was one-time setup only: now "Set it up once, then code only what has to wait",
      with a short `resumeChain()` example (2026-12-24)
- [x] LAND-62 A shorter home page with the same content: long card lists are rows (`shared/SlideRow.js`: wheel, arrows, swipe,
      keys; the wheel is taken only after the visitor points at the row) and opening panels (`shared/OpenPanels.js`); the live
      demo and recordings moved up; two-column footer on phones. 14,732 to about 11,900 px on a desktop, 21,858 to 14,296 on
      a phone. Font Awesome's font is gone: icons are inline (`shared/Icon.js`, add new ones there) (2026-12-24)
- [x] LAND-63 Search: the 15 solution pages have their own titles, an example, what to bring and questions with FAQ data
      (`data/solutionDetails.js`); solution pages and published posts are in the sitemap; BlogPosting data on articles;
      one h1 on /roadmap and /contact_us; shorter descriptions; contrast and heading-order fixes (2026-12-24)
- [x] LAND-65 Docs: an on-prem guide (needs, install, first owner, licence, settings, backup, update, common problems), linked
      from the docs start cards and /deployment. When RUN-61 lands, replace the access token step (2026-12-25)
- [x] LAND-78 First workflow guide: chains are built step by step (Canvas View shows and edits the same steps, no dragging) (docs/land-74-email-command, 2026-12-25)
- [x] LAND-77 First skill: say Modify, then Update, to connect the API (docs/land-74-email-command, 2026-12-25)
- [x] LAND-76 First skill: choose the App Level tab; on-prem: skills are hand-written until Suggestions has a model (docs/land-74-email-command, 2026-12-25)
- [x] LAND-75 On-prem guide: a Windows section (WSL2 + Docker Desktop), marked as not tested by us (RUN-73 tests it) (docs/land-74-email-command, 2026-12-25)
- [x] LAND-74 On-prem guide: `./install.sh email` instead of editing .env (docs/land-74-email-command, 2026-12-25; publish only with the
      installer that has RUN-71)
- [x] LAND-73 On-prem guide: what SMTP is for, the port (587, STARTTLS) and how to apply a change (docs/land-73-smtp-details, 2026-12-25)
- [x] LAND-83 Compare: Yedric, Gigacatalyst and Albato Embedded, with a "They say so" mark for claims only their marketing makes, and
  what reviews and forums say (docs/land-83-compare-embedded-agents, 2026-12-25). Re-check with LAND-11: all three change fast
- [x] LAND-82 Every main page says what it takes from a developer (shared/DevEffort.js, facts per page). Fixed on the way: an emailed
  code lasts one page load, not "until the token expires"; chain steps are added, not drawn (same branch, 2026-12-25)
- [x] LAND-81 Cloud, on-prem and Windows made easier to follow: which one to pick, the cloud path in five steps, Windows preparation
  before the install steps instead of after (branch docs/land-81-cloud-onprem-windows, 2026-12-25)
- [x] LAND-80 Docs: approvals happen in the customer's own system (no Approve/Reject card in the chat), what the chat says when no
  answer comes in time, and emailed codes are for signed-out visitors (branch docs/land-80-approvals-and-codes, 2026-12-25)
- [x] LAND-79 Site claims checked against the code and corrected: retries, If/Else, "set up like another app" copying, hosted AI
      with an on-prem install (was "Hybrid, coming soon"), how long user tokens are kept, custom domains, languages, waiting time, the demo chat; home says what
      a customer needs and what the product doesn't do (docs/land-74-email-command, 2026-12-25)
- [x] LAND-72 On-prem guide: the licence is asked last, after the model download (docs/land-72-licence-asked-last, 2026-12-25)
- [x] LAND-71 On-prem guide says a cloud app can't be moved to your own server (docs/land-71-cloud-apps-dont-move, 2026-12-25)
- [x] LAND-70 A new cloud account is opened after we look at the request (usually within 24 hours): said in the docs, on the home page,
      /deployment and /crm-controlled-agent-runtime, which promised "live today"; home also says new apps are for hospitality (2026-12-25)
- [x] LAND-69 Docs: what an invited support user can open and change, one account per support user (goes with ABS-63)
- [x] LAND-68 Docs checked line by line against the code: first skill from start to live, code samples that start a signed-in user
      as that user, waiting-step timeout, correlation id, Go Live, who can delete shared things (2026-12-25)
- [x] LAND-67 Docs: Sageion Cloud and your own server are two pages with a switch on top, each with only its own steps and
      sidebar (`/documentation/`, `/documentation/on-prem/`); licence login, widget and callback address, trial facts on
      pricing, deployment and what's new (2026-12-25). Before it goes live: the public installer package named in
      `payload/onPrem/index.js` must exist (RUN-42)
- [x] LAND-66 Phones: the closed Navbar menu waits off screen to the right and makes /documentation 750 px wide at 375, so the
      page can slide sideways. Check the other pages too (found 2026-12-25)
      Done (fix/land-66-menu-off-screen, 2026-12-28): the closed menu is hidden in place; 375 px wide on every page tried
- [x] LAND-102 Partners page: one company can have several roles, who pays whom, the customer agrees first (docs/land-102-partner-roles, 2026-12-29;
      publish only with the release that has AUTH-83)
- [ ] LAND-64 Count visits and sign-up clicks. Needs the owner's choice of tool: a new vendor means a compliance check
      (sub-processor list, privacy policy) first.
