# TODO

## Legal details for /privacy, /dpa and /subprocessors (blocks deploying those pages)
Send the legal entity name, registered address and grievance officer for the pages.
The pages use placeholders until then: fill them in `src/app/legal/entity.js` (anything in
[brackets] shows highlighted on the page). Also in that file:
- company registration number, EU/UK representative (if any), governing law, effective date
- confirm or change: contact-form retention (24 months), closed-account deletion (90 days; no
  deletion job exists yet), breach notice to customers (48 hours)
- `src/app/subprocessors/page.js`: prod AWS regions, Hugging Face region, Mongo host and region,
  and whether prod email is Gmail or ZeptoMail
