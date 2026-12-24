// src/app/data/platformData.js

export const platformList = {
  features: [
    {
      icon: "fa-solid fa-robot",
      subHeading: "AI Agent",
      href: "/documentation#v2_ai_chat",
      text: "Deterministic multi-step workflows with auto-generated UI screens. The LLM classifies intent; your APIs do the work.",
    },
    {
      icon: "fa-solid fa-layer-group",
      subHeading: "Tenant vs App Scope",
      href: "/documentation#v2_global_tenant_settings",
      text: "The opt-in attachment model. Tenant-scoped resources stay invisible until an app explicitly attaches them — fail-hard guards prevent cross-tenant damage.",
    },
    {
      icon: "fa-solid fa-user-shield",
      subHeading: "Multi-Admin & RBAC",
      href: "/documentation#v2_invite_support",
      text: "Delegate safely across every restaurant and franchise. An owner, managers and developers, each limited to the apps you choose.",
    },
    {
      icon: "fa-solid fa-paint-brush",
      subHeading: "Visual Response Designer",
      href: "/documentation#v2_visual_response_designer",
      text: "Design forms, tables, and approval cards from your API's response shape. No LLM, no hallucination — just deterministic rendering.",
    },
    {
      icon: "fa-solid fa-tags",
      subHeading: "Whitelabel & Billing",
      href: "/documentation#v2_whitelabel_domains",
      text: "Custom domains per app. Every agent run is recorded with its app and signed-in user, so you can see who ran what.",
    },
    {
      icon: "fa-solid fa-server",
      subHeading: "Cloud, On-Prem & Hybrid",
      href: "/deployment",
      text: "Run Sageion as a managed cloud service, or install the full platform on your own servers with Docker Compose. Hybrid is coming soon.",
    },
    {
      icon: "fa-solid fa-clone",
      subHeading: "Set Up Like Another App",
      href: "/whats-new",
      text: "Start a new app from an existing one. A guided walk-through copies auth, API configs, chains, connectors and skills — re-pointed at the new app.",
    },
  ],
  integration: [
    {
      icon: "fa-solid fa-plug",
      subHeading: "API Configs",
      href: "/documentation#v2_api_configurations",
      text: "Define HTTP endpoints once. URL, method, headers, payload template, and sample responses for each status code.",
    },
    {
      icon: "fa-solid fa-link",
      subHeading: "API Chains",
      href: "/documentation#v2_chain_apis",
      text: "Run multiple APIs in sequence with branching logic. Check inventory → place order → approve — all without a single line of code.",
    },
    {
      icon: "fa-solid fa-key",
      subHeading: "Auth Servers",
      href: "/documentation#v2_authentication_configure",
      text: "Bring your own login server. Tokens are encrypted with an RSA keypair whose private half never leaves Sageion.",
    },
    {
      icon: "fa-solid fa-cloud",
      subHeading: "Connectors",
      href: "/platform/connectors",
      text: "OAuth grants for Google Sheets, Gmail, Calendar, Drive, Slack and Teams, plus WhatsApp, Telegram, Twilio and Stripe. Attach connector actions to any chain node as parallel triggers.",
    },
    {
      icon: "fa-solid fa-file-import",
      subHeading: "Bulk Import: cURL & OpenAPI",
      href: "/whats-new",
      text: "Paste a batch of cURLs or upload an OpenAPI / Swagger spec and turn every operation into an API config, with sample responses per status code.",
    },
    {
      icon: "fa-solid fa-play",
      subHeading: "Run & Test",
      href: "/whats-new",
      text: "Run any API config or chain straight from the dashboard and see the response — chains show a step-by-step trace.",
    },
  ],
};