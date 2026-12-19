# TODO

Task IDs `LAND-n` follow the TODO rules in the workspace CLAUDE.md. Next free: LAND-10.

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
- [ ] LAND-9 The home page and /security show GDPR, DPDP, CCPA and EU AI Act as "Compliant": keep
      that true by deploying the backend and switching on the checks (see COMP-12, COMP-55, COMP-56).
