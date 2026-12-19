// Company details used by /privacy, /dpa and /subprocessors.
// Values in [brackets] are not known yet: fill them in before deploying these pages.
// Every placeholder shows highlighted on the page so it cannot ship unnoticed.
export const LEGAL = {
  company: "[Legal entity name]",
  address: "[Registered address]",
  registration: "[Company registration number]",
  privacyEmail: "support@sageion.com",
  grievanceOfficer: "[Name and email of the grievance officer (India DPDP)]",
  euRepresentative: "[EU/UK representative, if appointed]",
  governingLaw: "[Governing law and courts]",
  effectiveDate: "[Effective date]",
  lastUpdated: "19 December 2026",
  // Promises the code does not enforce yet: confirm, then replace with plain text.
  contactRetention: "[24 months after our last exchange: confirm]",
  closedAccountDeletion: "[within 90 days of closure: confirm, no deletion job exists yet]",
  breachNotice: "[48 hours: confirm]",
};

// Retention, as the code sets it today (see each service's retention settings).
export const RETENTION = {
  conversations: "30 days",          // Query CONVERSATION_RETENTION_DAYS
  skillInputs: "30 days",            // ABsHandler LEAD_RETENTION_DAYS
  historySuccess: "7 days",          // executionHistoryHandler TTL
  historyFailure: "30 days",
  guestApiTokens: "24 hours",        // ABsHandler USER_TOKEN_TTL_HOURS
  logs: "14 days",                   // LOG_RETENTION_DAYS; CloudWatch must be set to match
};
