// documentation/payload/versions/V2/platform/index.js

import integrationsApisWorkflows from "./integrationsApisWorkflows.js";
import apiConfigs from "./apiConfigs.js";
import authAndConnections from "./authAndConnections.js";
import chatAndSetup from "./chatAndSetup.js";

const platformPayload = [
  // ============================================================
  // FIRST SKILL, START TO LIVE (order checked against the admin app)
  // ============================================================
  {
    tag_type: "h2",
    text: "Your First Skill, Start to Live",
    summary: "The whole path in the admin panel, in the order that works.",
    selector_uid: "v2_first_skill",
  },
  {
    tag_type: "p",
    text:
      "A **skill** is one thing a user can ask for, such as \"Check stock\". It uses one of " +
      "your APIs. Start with an API that only reads data.",
  },
  {
    tag_type: "steps",
    items: [
      {
        title: "Connect your login",
        content: [
          {
            tag_type: "p",
            text:
              "Open your app, then **App Agents & Servers → Auth Integration**, and choose the **App Level** tab. Click **+ Generate Encryption " +
              "Keypair**, give the public key to your login endpoint, then save the endpoint as " +
              "Primary Authentication. See Auth Servers.",
            link_parts: [{ text: "Auth Servers", link: "/documentation/#v2_authentication_configure" }],
          },
        ],
      },
      {
        title: "Add your API",
        content: [
          {
            tag_type: "p",
            text:
              "Open **API Config**, choose the **App Level** tab, click **+ Create New API**, paste a cURL and a sample " +
              "response, and save. Click **Run API** to check it. See API Configs.",
            link_parts: [{ text: "API Configs", link: "/documentation/#v2_api_configurations" }],
          },
        ],
      },
      {
        title: "Create the skill",
        content: [
          {
            tag_type: "p",
            text:
              "Open **App Skills** and click **Add custom skill**. Tick your API and click " +
              "**Generate draft**: the AI writes the skill's description, examples and rules. " +
              "Click **Refresh** until it's done. On the draft's card, click **Modify**, choose its " +
              "API, check the fields and click **Update** at the bottom of the card. The skill is " +
              "saved when its card says **On**.",
          },
        ],
      },
      {
        title: "Switch the agent on",
        content: [
          {
            tag_type: "p",
            text:
              "At the top of **App Skills**, tick **Enable AI Agent Bot** and click **AI Bot Update**.",
          },
        ],
      },
      {
        title: "Go live and try it",
        content: [
          {
            tag_type: "p",
            text:
              "On **Credentials**, click **Go Live**. Then click **Show Preview Panel** and ask for " +
              "your skill in your own words. Nobody else sees the chat until its code is on your site.",
          },
        ],
      },
      {
        title: "Put it on your site",
        content: [
          {
            tag_type: "p",
            text:
              "Copy the code from **Credentials** into your page. See Client Integration.",
            link_parts: [{ text: "Client Integration", link: "/documentation/#v2_client_integration" }],
          },
        ],
      },
    ],
  },
  {
    tag_type: "callout",
    type: "warning",
    title: "Choose all your APIs in the first batch",
    children: [
      {
        tag_type: "p",
        text:
          "Each run drafts up to 10 APIs or chains. In 24 hours you have 2 runs on Pilot, 5 on Runtime and 10 on Dedicated, " +
          "one at a time; a run that drafts nothing is not counted. " +
          "On your own server, if no AI model there can write drafts, the same window lets you " +
          "write a skill yourself.",
      },
    ],
  },

  // ============================================================
  // PLATFORM (AI Agent)
  // ============================================================
  {
    tag_type: "h2",
    text: "AI Agent Overview",
    summary: "What an agent is, and what the AI does and doesn't decide.",
    selector_uid: "v2_ai_chat",
  },
  {
    tag_type: "p",
    text:
      "The Sageion AI Agent turns your existing backend APIs into deterministic, " +
      "multi-step workflows with auto-generated UI screens. It runs on top of " +
      "any restaurant CRM or POS that has HTTP APIs, including a custom stack, and " +
      "is designed from the ground up for software that serves many restaurants " +
      "and franchise groups from one install.",
  },
  {
    tag_type: "h3",
    text: "What is an agent",
    selector_uid: "v2_ai_chat_what",
  },
  {
    tag_type: "p",
    text:
      "An AI Agent is a named skill your app exposes to end users — for example " +
      "\"Check order status\" or \"Book a table\". Each agent is wired to " +
      "either a single API config or a full API chain. When a user triggers the agent " +
      "in chat, the runtime classifies the intent, picks the matching API or chain, " +
      "pulls the field values it can from the message and asks for the rest on a UI " +
      "screen, executes the API deterministically, " +
      "and renders the response using the template you designed.",
  },
  {
    tag_type: "h3",
    text: "How the pieces fit",
    selector_uid: "v2_ai_chat_layers",
  },
  {
    tag_type: "table",
    headers: ["Piece", "What it does", "Where you configure it"],
    rows: [
      [
        "Presentation",
        "Renders cards, tables, lists and text answers from the API's actual response, one design per status code.",
        "Preview Tester (Visual Response Designer), opened from an API Config",
      ],
      [
        "Orchestration",
        "Maps intent → API/Chain, runs branch logic on status codes, async pauses and manual (human) steps. The LLM only detects the intent and extracts field values.",
        "App Skills and ChainApis (API Chains in Global Level Settings)",
      ],
      [
        "Integration",
        "Calls your APIs with the signed-in user's token, third-party accounts through Connectors, webhook callbacks, and outbound URL checks.",
        "API Config, Auth Integration and Connectors",
      ],
    ],
  },
  {
    tag_type: "h3",
    text: "Ask before it acts",
    selector_uid: "v2_ai_chat_confirm",
  },
  {
    tag_type: "p",
    text:
      "A skill that changes data can ask first: the user sees the values, can change them, " +
      "and submits before anything is sent. \"Ask the guest to confirm before running\" is on by " +
      "default for new skills of this kind. You can add " +
      "your own warning and show the steps the skill will run.",
  },
  {
    tag_type: "h3",
    text: "When the AI isn't sure",
    selector_uid: "v2_ai_chat_unsure",
  },
  {
    tag_type: "p",
    text:
      "Questions where the AI could not tell which skill to start are listed under " +
      "Failed AI Intents. Say what was right, and an example or a rule teaches it for " +
      "next time. You can also let visitors give a thumbs up or down when a skill starts.",
  },
  {
    tag_type: "h3",
    text: "Built for enterprise scale",
    selector_uid: "v2_ai_chat_scale",
  },
  {
    tag_type: "p",
    text:
      "One tenant can serve two very different groups of users. For example, a " +
      "restaurant CRM might have:",
  },
  {
    tag_type: "table",
    headers: ["User tier", "Example size", "What they do"],
    rows: [
      [
        "Base users",
        "~60,000",
        "Restaurant staff accessing pre-built agents — check order, view menu, update inventory.",
      ],
      [
        "Power users",
        "~10,000",
        "Franchise managers and developers designing workflows, customizing UI, and wiring new APIs.",
      ],
    ],
  },

  // ============================================================
  // TENANT VS APP SCOPE
  // ============================================================
  {
    tag_type: "h2",
    text: "Tenant vs App Scope",
    summary: "Build once, share it, and change it for a single customer.",
    selector_uid: "v2_global_tenant_settings",
  },
  {
    tag_type: "p",
    text:
      "Sageion is built around a two-tier resource model. Understanding it is " +
      "the key to understanding why the platform is designed to scale to large restaurant customer bases " +
      "and why multi-admin works without chaos.",
  },
  {
    tag_type: "h3",
    text: "The two tiers",
    selector_uid: "v2_global_tenant_tiers",
  },
  {
    tag_type: "table",
    headers: ["Tier", "Lives at", "Shared by", "Editable by"],
    rows: [
      [
        "Tenant",
        "The root account (e.g. your Restaurant CRM)",
        "Every app that attaches it",
        "The account owner, and support users with the Manager or Developer role",
      ],
      [
        "App",
        "A single app (e.g. one restaurant or franchise)",
        "That app only",
        "Developers on that app (Connectors: Managers too)",
      ],
    ],
  },
  {
    tag_type: "h3",
    text: "The opt-in attachment model",
    selector_uid: "v2_attachment_model",
  },
  {
    tag_type: "p",
    text:
      "Tenant-scoped resources are NOT visible to apps by default. An app must " +
      "explicitly attach each resource it wants to use. This is the single most " +
      "important design decision in the platform, because it makes tenant-wide " +
      "infrastructure safe to share without giving every app blanket access.",
  },
  {
    tag_type: "callout",
    type: "warning",
    title: "Fail-hard guards",
    children: [
      {
        tag_type: "p",
        text:
          "A shared API config, chain or connector action can't be deleted while an app " +
          "still has it attached, and Sageion names those apps. A change can be forced, " +
          "and the admin is told which apps it affects. Shared skills and connected " +
          "accounts have no such guard: detach them from every app before you remove them.",
      },
    ],
  },
  {
    tag_type: "h3",
    text: "App overrides",
    selector_uid: "v2_app_overrides",
  },
  {
    tag_type: "p",
    text:
      "An app can keep its own app-scoped API configs, chains and skills alongside " +
      "the shared ones it attaches. For auth, an app can attach the tenant's login " +
      "server, which gets that app's Client Secret, or define its own app-level auth config, " +
      "which takes precedence for that app.",
  },
  {
    tag_type: "h3",
    text: "Worked example: a CRM with 70,000 restaurants",
    selector_uid: "v2_scale_rationale",
  },
  {
    tag_type: "p",
    text:
      "Most of the work happens at the tenant tier. The tenant admin defines the " +
      "shared API configs, auth server, chains and skills once in Global Level " +
      "Settings. Each restaurant is one app on that tenant and attaches the shared " +
      "resources it needs, without duplicating them.",
  },

  // ============================================================
  // MULTI-ADMIN & RBAC
  // ============================================================
  {
    tag_type: "h2",
    text: "Multi-Admin & RBAC",
    summary: "Give your team the right access.",
    selector_uid: "v2_invite_support",
  },
  {
    tag_type: "p",
    text:
      "Sageion supports multiple administrative users per tenant with role-based " +
      "access control, so a CRM serving many restaurants can delegate work safely. " +
      "Turn on Multi Admin first (this can't be undone), then invite support users.",
  },
  {
    tag_type: "h3",
    text: "Roles",
    selector_uid: "v2_roles",
  },
  {
    tag_type: "table",
    headers: ["Role", "Scope", "Can do"],
    rows: [
      [
        "Account owner",
        "Tenant-wide",
        "Manage tenant settings, turn on Multi Admin, invite support users",
      ],
      [
        "Manager",
        "The apps chosen in the invite",
        "App users, privacy requests, app settings, branding, connectors",
      ],
      [
        "Developer",
        "The apps chosen in the invite, plus shared resources",
        "Auth integration, API configs, chains, capture rules and skills; attach shared resources",
      ],
    ],
  },
  {
    tag_type: "h3",
    text: "Inviting a support user",
    selector_uid: "v2_invite_flow",
  },
  {
    tag_type: "p",
    text:
      "From Global Level Settings → Invite Support User, the account owner enters " +
      "the email, picks one or more roles, and selects the apps (or All Apps) with " +
      "Read, Delete or Manage permission for each. The invitee receives a sign-up " +
      "link that works once and ends after 7 days.",
  },
  {
    tag_type: "h3",
    text: "App-scoped admins",
    selector_uid: "v2_app_scoped_admins",
  },
  {
    tag_type: "p",
    text:
      "Support users can open only the apps you gave them, and Read permission lets " +
      "them look but not change. Managers and Developers who may change an app can also " +
      "change shared settings, which every app uses, so invite people you trust. Add or " +
      "remove apps later under Manage Permissions: a removed app closes within a minute. A support user belongs to one account, so an " +
      "email that already has a support account can't be invited again.",
  },

  // ============================================================
  // ⭐ APIS & WORKFLOWS (Sourced from integrationsApisWorkflows.js)
  // ============================================================
  ...apiConfigs,
  ...integrationsApisWorkflows,
  ...authAndConnections,

  // ============================================================
  // VISUAL RESPONSE DESIGNER
  // ============================================================
  {
    tag_type: "h2",
    text: "Visual Response Designer",
    summary: "Turn an API answer into a table, a card or a form.",
    selector_uid: "v2_visual_response_designer",
  },
  {
    tag_type: "p",
    text:
      "The Visual Response Designer is where you tell the AI Agent what to " +
      "render after an API call. Instead of returning raw JSON or a chat message, " +
      "you design a structured screen — cards, a table or a list — from the API's " +
      "actual response, for each status code. In the admin app it is called the " +
      "Preview Tester.",
  },
  {
    tag_type: "h3",
    text: "What is it?",
    selector_uid: "v2_what_is_visual_designer",
  },
  {
    tag_type: "p",
    text:
      "It is a no-code editor that takes the sample response from an API Config " +
      "and lets you map each field into a UI component. The result is rendered by " +
      "the same deterministic engine used across the platform — no LLM involvement.",
  },
  {
    tag_type: "h3",
    text: "Getting started",
    selector_uid: "v2_visual_designer_getting_started",
  },
  {
    tag_type: "p",
    text:
      "Open the Preview Tester from any API Config, paste a sample response, and " +
      "start designing the layout.",
  },
  {
    tag_type: "h3",
    text: "Long lists, a page at a time",
    selector_uid: "v2_paged_lists",
  },
  {
    tag_type: "p",
    text:
      "Many APIs return a long list in pages. Open the API Config and answer \"Does this API return its list a page at a time?\". " +
      "The chat then shows the first page, and the visitor goes on to the next one there. This works for an answer that is shown as " +
      "Multiple Screens, also when the list is the last step of a chain.",
  },
  {
    tag_type: "ul",
    items: [
      { tag_type: "li", text: "By page number, for example page=2. Your first page can be 1 or 0." },
      { tag_type: "li", text: "By offset, for example offset=20." },
      { tag_type: "li", text: "By cursor: your answer holds the value for the next page." },
      { tag_type: "li", text: "By next link: your answer, or its Link header, holds the next address. It has to be on the same host." },
    ],
  },
  {
    tag_type: "p",
    text:
      "Sageion fills in what it finds in your call and your sample answer; check it and correct it if needed. It sends the page values itself, " +
      "so visitors are never asked for them. If your answer holds the number of all entries, the chat shows \"20 of 134\". A list from top to " +
      "bottom gets a \"Show more\" button, a list from left to right gets arrows, and you can choose the other one. The next page is always " +
      "fetched as the same visitor. Without this setting, nothing changes.",
  },
  {
    tag_type: "h3",
    text: "Buttons on a card",
    selector_uid: "v2_card_buttons",
  },
  {
    tag_type: "p",
    text:
      "Every card of a list can have its own buttons, for example \"Reorder\" on each item. Add them in the designer with \"+ Add Button Group\", " +
      "then use \"+ Add Trigger\" in the Controls panel to say what a click does:",
  },
  {
    tag_type: "ul",
    items: [
      { tag_type: "li", text: "API: runs one of your API Configs right away." },
      { tag_type: "li", text: "Chain: starts an API chain, with an approval in between if the chain has one." },
      { tag_type: "li", text: "Skill: opens the skill's form, with the values the card knows already filled in." },
    ],
  },
  {
    tag_type: "p",
    text:
      "Sageion then lists the fields to fill. Take their values from the card: [[{{ item.material_id }}]] is the item whose button was clicked. " +
      "For a chain, these are the fields of its first step. What a button uses has to be attached to the app too.",
  },
  {
    tag_type: "h3",
    text: "Best practices",
    selector_uid: "v2_visual_designer_best_practices",
  },
  {
    tag_type: "ul",
    items: [
      { tag_type: "li", text: "Use a real sample response — not synthetic data." },
      { tag_type: "li", text: "Design the error states (400, 404, 409) before shipping the happy path." },
      { tag_type: "li", text: "Keep text templates short." },
    ],
  },

  ...chatAndSetup,

  // ============================================================
  // WHITELABEL & BILLING
  // ============================================================
  {
    tag_type: "h2",
    text: "Whitelabel & Billing",
    summary: "Your brand, your domain, and usage per customer.",
    selector_uid: "v2_whitelabel_domains",
  },
  {
    tag_type: "p",
    text:
      "The widget runs on your own domains under your brand, and every agent run is " +
      "recorded against the app and user it ran for.",
  },
  {
    tag_type: "h3",
    text: "Whitelabel domains",
    selector_uid: "v2_whitelabel_setup",
  },
  {
    tag_type: "p",
    text:
      "Each app has a Whitelabel Domains list (for example app.yourbrand.com). When " +
      "the list is set, the widget only runs on those domains and their subdomains; " +
      "anywhere else it shows a \"domain is not authorized\" error. That includes the " +
      "admin's Preview Panel, so add the admin panel's address too.",
  },
  {
    tag_type: "h3",
    text: "Billing Granularity",
    selector_uid: "v2_billing_granularity",
  },
  {
    tag_type: "p",
    text:
      "Every skill run is recorded in execution history with its app_id and user_id, " +
      "so activity can be traced to each restaurant and each user. Plan usage (AI " +
      "messages) is metered per tenant.",
  },
];

export default platformPayload;