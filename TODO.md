# TODO

Task IDs `LAND-n` follow the TODO rules in the workspace CLAUDE.md. Next free: LAND-17.

## Legal details for /privacy, /dpa and /subprocessors
- [x] LAND-1 Filled in `src/app/legal/entity.js` (2026-12-20): Powermetica Softwares Private Limited,
      CIN U62099UP2025PTC219254, registered office in Ghaziabad (from public MCA-derived records:
      check against the MCA portal), grievance officer via support@sageion.com, no EU/UK
      representative, Indian law and Ghaziabad courts, contact retention 24 months, closed accounts
      deleted within 90 days, breach notice 48 hours.
- [ ] LAND-2 `src/app/subprocessors/page.js`: Hugging Face region, and the execution-history database host
      and region (still highlighted on the page). Prod email is listed as Gmail (EmailHandler's
      default SMTP server): change it if prod uses ZeptoMail.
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
- [ ] LAND-12 Replace the illustrative numbers with real ones from the first production customer
      (setup time, operations run, approval turnaround) and add a case study with their permission.
