// Company details used by /privacy, /dpa and /subprocessors.
// Values in [brackets] are not known yet: fill them in before deploying these pages.
// Every placeholder shows highlighted on the page so it cannot ship unnoticed.
export const LEGAL = {
  company: "Powermetica Softwares Private Limited",
  address: "H No 98, Sarvodaya Colony, Biharipura, Vijai Nagar, Ghaziabad, Uttar Pradesh 201009, India",
  registration: "CIN U62099UP2025PTC219254 (Registrar of Companies, Uttar Pradesh)",
  privacyEmail: "support@sageion.com",
  grievanceOfficer: "the Grievance Officer, Powermetica Softwares Private Limited, at support@sageion.com",
  euRepresentative: "none appointed; residents of the EU and UK can write to support@sageion.com",
  governingLaw: "the laws of India, with the courts at Ghaziabad, Uttar Pradesh",
  effectiveDate: "20 December 2026",
  lastUpdated: "20 December 2026",
  // Promises: contact retention is a mailbox policy; closed accounts are purged by AuthHandler's
  // account purge (ACCOUNT_DELETION_DAYS, default 30) once ACCOUNT_PURGE_APPLY is on in prod.
  contactRetention: "24 months after our last exchange",
  closedAccountDeletion: "within 90 days of closure",
  breachNotice: "48 hours",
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
