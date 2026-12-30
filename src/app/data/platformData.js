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
      text: "Your brand and your list of allowed website domains per app. Every agent run is recorded with its app and signed-in user, so you can see who ran what.",
    },
    {
      icon: "fa-solid fa-server",
      subHeading: "Cloud, On-Prem or a Mix",
      href: "/deployment",
      text: "Run Sageion as a managed cloud service, or install the full platform on your own servers with Docker Compose. On your own servers, each AI job can use a local model, your own key or our hosted AI.",
    },
    {
      icon: "fa-solid fa-clone",
      subHeading: "Set Up Like Another App",
      href: "/whats-new",
      text: "A guided checklist for a new app: it shows the auth, API configs, chains, connectors and skills another app has, and ticks off what you have added.",
    },
    {
      icon: "fa-solid fa-download",
      subHeading: "Take Your Setup With You",
      href: "/documentation#v2_setup_files",
      text: "Download an app or the whole account as one encrypted file, and load it again later, in a new account or on your own server. Keys, users and chats are not in it.",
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
      text: "Run multiple APIs in sequence and choose the next step by the status code each API returns. Check inventory → place order → approve, set up in the dashboard.",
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