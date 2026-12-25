// src/app/compare/data.js
//
// Facts about other products, checked against their own sites and docs in
// December 2026 (CHECKED below). Rules for editing this file:
//   - Say what each product is good at, in their own terms. A CTO will check.
//   - Only "yes" when their official docs say so; "partly" when it needs a
//     paid plan, a special licence or code you write; "no" when it is not
//     what the product does. Link the source.
//   - "claimed" when only a marketing page says so: no manual, and no user or
//     reviewer we could find confirms it. `evidence` lists what we could check
//     outside their own site (LAND-83).
//   - No prices or numbers we can't link to. Re-check before each big launch:
//     these products change fast (see LAND-11 in TODO.md).

export const CHECKED = "December 2026";

// The jobs a buyer needs done to put AI agents inside their own product.
// The home page's jobs, plus whose access an action runs with and where it runs.
export const JOBS = [
  { key: "agent", label: "Agent logic" },
  { key: "apis", label: "Your own APIs as actions" },
  { key: "identity", label: "Runs with the signed-in user's own access" },
  { key: "steps", label: "Multi-step work that waits for approval" },
  { key: "widget", label: "Chat widget your users see" },
  { key: "ui", label: "Forms and tables from your data" },
  { key: "tenants", label: "Made for software companies serving many customers" },
  { key: "onprem", label: "Runs on your own servers" },
];

// Matrix rows. Each cell: [level, short note]. level: yes | claimed | partly | no | build
export const MATRIX = [
  {
    name: "Sageion",
    slug: null,
    cells: {
      agent: ["yes", "Picks from the actions you set up"],
      apis: ["yes", "Import from cURL or OpenAPI"],
      identity: ["yes", "Your API sees the real user, each with their own token"],
      steps: ["yes", "Pauses, then resumes on your webhook"],
      widget: ["yes", "Ready-made, knows the signed-in user"],
      ui: ["yes", "Built from your API responses"],
      tenants: ["yes", "App, keys and usage per brand"],
      onprem: ["yes", "Cloud, or your servers with an on-prem licence"],
    },
  },
  {
    name: "Build it yourself",
    slug: "build-it-yourself",
    cells: {
      agent: ["build", "LLM function calling"],
      apis: ["build", "Write and maintain each tool"],
      identity: ["build", "Pass each user's token yourself"],
      steps: ["build", "State, retries, resume"],
      widget: ["build", "Design and build the UI"],
      ui: ["build", "Per screen"],
      tenants: ["build", "Isolation, keys, metering"],
      onprem: ["build", "Your own packaging"],
    },
  },
  {
    name: "n8n",
    slug: "n8n",
    cells: {
      agent: ["yes", "AI Agent node with tools"],
      apis: ["yes", "HTTP Request node"],
      identity: ["partly", "One saved account for everyone by default; per-user is Enterprise preview, not in embedded chat"],
      steps: ["yes", "Wait node; approval buttons not in embedded chat"],
      widget: ["partly", "Embedded chat; a user ID your page adds isn't checked by n8n"],
      ui: ["partly", "Forms open as separate hosted pages"],
      tenants: ["partly", "Per-user credentials: Enterprise, in preview"],
      onprem: ["yes", "Self-host (Sustainable Use License)"],
    },
  },
  {
    name: "LangGraph and agent frameworks",
    slug: "langgraph",
    cells: {
      agent: ["yes", "Their core strength"],
      apis: ["partly", "You write each tool in code"],
      identity: ["build", "Auth and access handlers you write"],
      steps: ["yes", "Interrupts; resuming from your back end is code you write"],
      widget: ["partly", "Agent Chat UI: a Next.js app you adapt and secure"],
      ui: ["partly", "Generative UI: React, on LangSmith"],
      tenants: ["build", "Auth and access handlers you write"],
      onprem: ["yes", "Library: yes. Hosted server: Enterprise licence"],
    },
  },
  {
    name: "CopilotKit and OpenAI ChatKit",
    slug: "copilotkit",
    cells: {
      agent: ["partly", "Built-in agent, or bring your own; you host the runtime"],
      apis: ["partly", "Tools defined in code"],
      identity: ["build", "You verify and pass the token"],
      steps: ["partly", "Approval UI; long waits depend on your agent back end"],
      widget: ["yes", "Their core strength (React, Vue, Angular)"],
      ui: ["partly", "Components you write in code"],
      tenants: ["build", "Auth and tenant routing you write"],
      onprem: ["yes", "MIT framework; Intelligence offline on Annual plan"],
    },
  },
  {
    name: "Yedric",
    slug: "yedric",
    cells: {
      agent: ["yes", "Picks from the actions you allow"],
      apis: ["yes", "OpenAPI, MCP server or API docs"],
      identity: ["partly", "Shopify apps pass the user's session; elsewhere, a signed name for chats or actions run in the page"],
      steps: ["partly", "The user confirms in the chat; waiting for someone else isn't described"],
      widget: ["yes", "Ready-made, with signed users"],
      ui: ["partly", "Tables and choice buttons; forms through MESA on Shopify"],
      tenants: ["partly", "Made for app makers; separate setup per customer isn't described"],
      onprem: ["no", "Not mentioned in their docs"],
    },
  },
  {
    name: "Gigacatalyst",
    slug: "gigacatalyst",
    cells: {
      agent: ["partly", "Builds a small app from a request, rather than doing the task in a chat"],
      apis: ["claimed", "Learns your product's APIs"],
      identity: ["claimed", "Permissions follow the signed-in customer"],
      steps: ["partly", "Apps can have approve buttons; a run that waits isn't described"],
      widget: ["partly", "The app builder is embedded; it isn't an operations chat"],
      ui: ["claimed", "Their core strength: dashboards, reports, small apps"],
      tenants: ["claimed", "Tenant isolation; five businesses live in May 2026, says the founder"],
      onprem: ["no", "Not mentioned on their pages"],
    },
  },
  {
    name: "Albato Embedded",
    slug: "albato",
    cells: {
      agent: ["claimed", "White-label agents over their connectors"],
      apis: ["partly", "Your product needs a connector, built by you or by them"],
      identity: ["partly", "Each user's own login for connected apps"],
      steps: ["partly", "Workflows: yes. Approval by a person: \"Coming soon\""],
      widget: ["partly", "iFrame for integrations; a chat for the agents isn't described"],
      ui: ["no", "Not described"],
      tenants: ["yes", "Their core strength: SaaS companies embed it"],
      onprem: ["claimed", "On the Enterprise plan"],
    },
  },
  {
    name: "Microsoft Copilot Studio and Google Dialogflow CX",
    slug: "copilot-studio",
    cells: {
      agent: ["yes", "Generative agents and classic flows"],
      apis: ["partly", "REST API tool in preview; Dialogflow webhooks up to 30 s"],
      identity: ["partly", "Copilot Studio: manual Entra ID or OAuth setup"],
      steps: ["partly", "Late replies fully supported in Teams only"],
      widget: ["partly", "Web chat; token server and sign-in are extra setup"],
      ui: ["partly", "Adaptive Cards; custom payloads you render"],
      tenants: ["build", "Per end customer not documented"],
      onprem: ["no", "Cloud only (no documented self-host)"],
    },
  },
  {
    name: "Intercom Fin, Zendesk AI agents and Ada",
    slug: "intercom-fin",
    cells: {
      agent: ["yes", "Support-focused AI agents"],
      apis: ["partly", "API calls with short timeouts (Zendesk 9–10 s, Fin 30 s)"],
      identity: ["partly", "Ada: per-user tokens; Fin signs users into the chat"],
      steps: ["partly", "Fin waits for webhooks inside Procedures; others not documented"],
      widget: ["yes", "Their own messenger, with user sign-in"],
      ui: ["partly", "Limited cards and carousels"],
      tenants: ["no", "Built for one company's own support"],
      onprem: ["no", "No self-hosted option documented"],
    },
  },
  {
    name: "Voiceflow and Botpress",
    slug: "voiceflow",
    cells: {
      agent: ["yes", "Visual builders with LLM steps"],
      apis: ["partly", "Voiceflow API steps (20 s default); Botpress API calls in code"],
      identity: ["partly", "Botpress: signed user keys; Voiceflow's user ID is not proof"],
      steps: ["partly", "No documented resume of the same chat on your callback"],
      widget: ["yes", "Web chat widgets"],
      ui: ["partly", "Custom forms and cards need JavaScript"],
      tenants: ["partly", "Agency workspaces; per-customer keys and usage not documented"],
      onprem: ["partly", "Voiceflow private cloud on Enterprise; Botpress self-host ended"],
    },
  },
  {
    name: "Vercel AI SDK",
    slug: "vercel-ai-sdk",
    cells: {
      agent: ["build", "Agent loop in TypeScript code"],
      apis: ["build", "Tools written in code"],
      identity: ["build", "Yours to build"],
      steps: ["partly", "Durable waits through a separate Workflow product"],
      widget: ["build", "Framework hooks; no script-tag widget"],
      ui: ["build", "Components you write; RSC generative UI experimental"],
      tenants: ["build", "Yours to build"],
      onprem: ["yes", "Open-source library, runs anywhere"],
    },
  },
  {
    name: "Rasa",
    slug: "rasa",
    cells: {
      agent: ["yes", "CALM: LLM understanding plus set flows"],
      apis: ["build", "Custom actions in Python"],
      identity: ["build", "Identity is something you pass in"],
      steps: ["partly", "External events API; wiring is code"],
      widget: ["partly", "Chat widget on a channel you host"],
      ui: ["build", "Rich components not documented"],
      tenants: ["build", "One bot per company on the free tier; multi-tenancy not documented"],
      onprem: ["yes", "Self-managed on your Kubernetes"],
    },
  },
  {
    name: "Salesforce Agentforce",
    slug: "agentforce",
    cells: {
      agent: ["yes", "Agents with topics and actions"],
      apis: ["partly", "Apex, Flow, External Services or MuleSoft"],
      identity: ["partly", "Service agents run as the agent; your code checks access"],
      steps: ["partly", "Callouts capped at 120 s; resume on callback not documented"],
      widget: ["partly", "Enhanced Chat on Service Cloud messaging; JWT setup"],
      ui: ["partly", "Custom Lightning Types: Apex and LWC code"],
      tenants: ["partly", "Built around Salesforce orgs and AppExchange"],
      onprem: ["no", "Hyperforce public cloud"],
    },
  },
  {
    name: "Kore.ai and Cognigy",
    slug: "kore-ai",
    cells: {
      agent: ["yes", "Enterprise conversational AI platforms"],
      apis: ["partly", "Service and HTTP nodes; 15–60 s timeouts"],
      identity: ["partly", "Shared API credentials documented; Kore.ai signs users into the chat"],
      steps: ["yes", "Callback and inject APIs"],
      widget: ["yes", "Web SDKs; Kore.ai signs users with JWT"],
      ui: ["yes", "Message templates and gallery outputs"],
      tenants: ["partly", "Organisations; per-brand packaging not documented"],
      onprem: ["partly", "Kore.ai Enterprise only; Cognigy closed to new customers"],
    },
  },
];

// One page per competitor group.
export const COMPARISONS = [
  {
    slug: "build-it-yourself",
    name: "Building it yourself",
    title: "Sageion vs building it yourself with LLM function calling",
    metaDescription:
      "Should you wire your POS and CRM APIs to OpenAI, Claude or Gemini yourself? What the providers' own docs say you must build, and when Sageion saves the work.",
    intro:
      "The most common alternative is not another product: it is your own team connecting your APIs to OpenAI, Claude or Gemini with function calling. It is a real option, and for some teams the right one. Here is what the model providers' own documentation says you will build and own on the way from a demo to something every one of your customers uses.",
    strengths: [
      "Full control: you choose the model, the prompts, the data path and the retention terms, with one vendor fewer in your data-processing chain.",
      "Lower unit cost at very large scale: you pay only the model provider, and can tune caching and model routing yourself.",
      "New provider features on day one, and any interface or flow you can imagine.",
    ],
    difference: [
      "The model only suggests the call. All three providers say the model picks a function and writes its arguments, and your code runs it, returns the result, handles errors and loops until it is done. They recommend strict schemas, a limit on retries and calls, and keeping the tool list short (OpenAI suggests under 20 functions; Google says accuracy drops as tools grow), so a product with many endpoints needs routing on top. Sageion is that layer: your APIs become actions in a dashboard, and the AI picks one and fills only the fields you defined.",
      "Waiting is yours to run. Providers now offer approval hooks and, at Anthropic, async tool results, but your application still holds the conversation state, enforces the waits and approvals, and makes repeated calls safe. In Sageion, any step can wait for your back end and resume in the same chat, without repeating the call that started the wait.",
      "Security controls are yours to build. OWASP's LLM Top 10 asks for least privilege, actions run as the signed-in user, authorisation enforced in your systems rather than by the model, and a person approving high-impact actions, and says there may be no fool-proof defence against prompt injection. Sageion runs every action as your signed-in user against your own APIs, and any step can pause until someone approves it in your system. Your APIs stay the final check.",
      "The platform keeps moving. OpenAI shut down its Assistants API on 26 August 2026 and Agent Builder on 30 November 2026, and all three providers retire models on a regular cycle (Anthropic gives at least 60 days' notice). Each change is work for your team; on Sageion, keeping up with models and APIs is our job.",
      "And the pieces you would assemble. A durable workflow engine such as Temporal or Inngest makes waiting reliable, but every workflow is deterministic code, approvals are signal handlers you write, multi-tenancy is a pattern you build, and self-hosting means running the server, its database and your workers. A tool platform such as Composio, Pipedream or Paragon connects agents to other companies' apps, but adding your own API is code (Composio labels custom tools experimental) and it brings no agent, chat or multi-step flow. Composio switched off its v1 and v2 APIs in December 2025, Pipedream is retiring its Workflows product, and Zapier Chatbots stops on 15 March 2027. Sageion is the agent, the workflow, your APIs and the chat, in one.",
      "Then the product around it. Your customers need a widget inside your app that knows who is signed in, forms and tables built from your data and replies in the guest's language, and you need an app, keys and usage records for every brand you serve, in the cloud or on their servers. That is Sageion out of the box.",
    ],
    together:
      "Sageion calls your existing APIs as they are, so nothing you have built is wasted. Teams often keep their own AI work for internal tools and use Sageion for the assistant their customers see.",
    pickThem:
      "AI is your core product, you have a team to own the full stack for years, and you need control over every layer.",
    pickUs:
      "AI agents are a feature of your product, not the product, and you want them in your customers' hands this quarter, not after a platform project. Analysts at Gartner predict that over 40% of agentic AI projects will be cancelled by the end of 2027, mostly over cost and unclear value: buying the platform lets your team spend its time on the part only you can build.",
    sources: [
      { label: "OpenAI function calling", href: "https://developers.openai.com/api/docs/guides/function-calling" },
      { label: "Anthropic: handling tool calls", href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls" },
      { label: "Anthropic: async tool calls", href: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async" },
      { label: "Google Gemini function calling", href: "https://ai.google.dev/gemini-api/docs/function-calling" },
      { label: "OWASP LLM06:2025 Excessive Agency", href: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/" },
      { label: "OWASP LLM01:2025 Prompt Injection", href: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/" },
      { label: "OpenAI deprecations", href: "https://developers.openai.com/api/docs/deprecations" },
      { label: "Anthropic model deprecations", href: "https://platform.claude.com/docs/en/about-claude/model-deprecations" },
      { label: "Temporal: workflow determinism", href: "https://docs.temporal.io/workflow-definition" },
      { label: "Temporal: message passing (signals and updates)", href: "https://docs.temporal.io/encyclopedia/workflow-message-passing" },
      { label: "Composio: custom tools", href: "https://docs.composio.dev/docs/extending-sessions/custom-tools-and-toolkits.md" },
      { label: "Pipedream Workflows retirement", href: "https://pipedream.com/docs/workflows" },
      { label: "Temporal: multi-tenant patterns", href: "https://docs.temporal.io/production-deployment/multi-tenant-patterns" },
      { label: "Composio: new SDK migration (v1/v2 off)", href: "https://docs.composio.dev/docs/migration-guide/new-sdk" },
      { label: "Zapier Chatbots shutdown", href: "https://help.zapier.com/hc/en-us/articles/50639840256013" },
      { label: "Gartner: over 40% of agentic AI projects cancelled by 2027 (prediction)", href: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027" },
    ],
  },
  {
    slug: "n8n",
    name: "n8n",
    title: "Sageion vs n8n",
    metaDescription:
      "n8n vs Sageion for AI agents inside restaurant software: the embedded chat, approvals, operations that wait, in-chat forms and per-customer setup.",
    intro:
      "n8n is an excellent workflow automation tool, with AI agents, hundreds of integrations and a strong self-hosting story. It was built for automating work. Sageion was built for one job: an AI assistant inside the product you sell, used by all of your customers. Here is where that difference shows, using n8n's own documentation.",
    strengths: [
      "A mature visual workflow editor with a large library of integrations.",
      "An AI Agent node with tools, and review of AI tool calls by a person through Slack, Teams, email and other channels.",
      "A Wait node that pauses a workflow and resumes it on a webhook, a form or a timer.",
      "Hosted or embedded chat with streaming and memory, hosted form pages, and self-hosting with a big community.",
    ],
    difference: [
      "Who is asking. n8n's embedded chat can be open, behind one shared login, or behind n8n accounts; your page can attach a user ID, but n8n documents no check that it is genuine, so your workflow has to do that. Sageion's widget runs as your signed-in user, so every answer and action is about their restaurant, their orders and their permissions.",
      "Whose access an action uses. In n8n, a saved credential is one account shared by everyone who runs the workflow, by default. If that account can see every customer's orders, the workflow must filter them correctly each time. In Sageion each user has their own token, so your API sees the real person and applies the permissions you already have.",
      "Approvals in the conversation. n8n's Chat node, which provides approval buttons and \"send and wait\", is not supported when the chat is embedded. In Sageion, the step waits and the user sees the result in the same chat, inside your app.",
      "Results that arrive later. n8n documents no way to push a delayed result into an open chat. On n8n Cloud, a webhook that does not answer within 100 seconds fails, and n8n's advice is to poll. In Sageion, any API step can be marked async: the chat shows progress, your backend calls back with resumeChain (or finishChain to end early down a chosen branch), and the conversation carries on. You set how long each step may wait.",
      "Screens inside the chat. n8n forms open as separate hosted pages and can only be pre-filled through the URL. Sageion shows forms, tables, cards and buttons inside the conversation, built and pre-filled from your API responses.",
      "Predictable actions. n8n's AI Agent chooses its tools at run time and the model can fill in tool inputs. In Sageion the AI picks one of the actions you set up and fills only the fields you defined; the API call itself (address, method, authentication) and the next step come from your configuration and your APIs' answers.",
      "Every customer set up. Sageion gives each brand, outlet group or franchise its own app, keys and usage records, and replies in each guest's language. In n8n, per-user credentials are Enterprise only, in preview and not recommended for production, and the embedded chat widget's interface is English only.",
    ],
    // The same job in both, step by step. n8n column: only what its docs say.
    sameJob: {
      title: "The same job, two ways",
      intro: "\"Raise a purchase order, wait for the manager, show the result\", offered to every customer of your product.",
      rows: [
        ["Bring in your APIs", "One HTTP Request node per call, filled in by hand or from one cURL command at a time", "Import many cURLs at once, or a whole OpenAPI file"],
        ["Call them as the right person", "The credential saved in the workflow, shared by everyone, unless you build your own way around it", "The signed-in user's own token, on every call"],
        ["Handle 200, 404 and 422 differently", "Any other answer than 2xx is an error by default; switch on the status code and branch on it yourself", "One branch and one screen per status code"],
        ["Wait for the manager", "A Wait node pauses the workflow behind the scenes. Approval buttons don't work in the embedded chat, and no way to push the late result into it is documented, so that part is yours to build", "Your back end calls resumeChain() and the same chat carries on"],
        ["Give it to 100 customers", "n8n's guide for vendors: duplicate the workflow for each customer, or send each customer's credentials in with every call", "Build it once, attach it to each customer's app, override only what differs"],
        ["Let customers adjust it themselves", "Showing them n8n's editor inside your product needs a separate commercial agreement with n8n", "Each customer has its own app with its own settings; you decide who in your team or theirs may change them"],
      ],
    },
    together:
      "Many teams use n8n for internal automations (reports, back-office syncs) and Sageion for the assistant their customers see. n8n can even sit behind one of your APIs, and Sageion calls it like any other action.",
    pickThem:
      "You want to automate your own team's work across many SaaS tools, and a visual workflow editor is what your team wants to work in.",
    pickUs:
      "You want AI agents inside the software you sell to restaurants or hotels: one assistant that knows each signed-in user, runs your operations, waits for approvals in the chat and shows real screens, for every customer.",
    sources: [
      { label: "n8n for vendors: licence for embedding the editor", href: "https://docs.n8n.io/deploy/host-n8n/deploy-as-an-oem-integration/" },
      { label: "n8n for vendors: managing workflows per customer", href: "https://docs.n8n.io/deploy/host-n8n/deploy-as-an-oem-integration/manage-workflows/" },
      { label: "n8n HTTP Request node (cURL import, status codes)", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest/" },
      { label: "n8n community: identifying the signed-in user in chat", href: "https://community.n8n.io/t/user-identification-via-chat-ui/276836" },
      { label: "n8n Chat Trigger (embedded chat, authentication)", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.chattrigger/" },
      { label: "n8n Chat node (not supported in embedded mode)", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-langchain.chat/" },
      { label: "n8n webhook 100-second limit on Cloud", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/common-issues/" },
      { label: "n8n Form Trigger", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.formtrigger/" },
      { label: "n8n end-user credentials (Enterprise, preview)", href: "https://docs.n8n.io/administer/manage-credentials/end-user-credentials/" },
      { label: "n8n AI Agent and $fromAI", href: "https://docs.n8n.io/advanced-ai/examples/using-the-fromai-function/" },
      { label: "@n8n/chat widget", href: "https://github.com/n8n-io/n8n/tree/master/packages/frontend/%40n8n/chat" },
      { label: "n8n Wait node", href: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/" },
    ],
  },
  {
    slug: "langgraph",
    name: "LangGraph and agent frameworks",
    title: "Sageion vs LangGraph, CrewAI, OpenAI Agents SDK and Google ADK",
    metaDescription:
      "LangGraph and agent frameworks vs Sageion for AI agents inside restaurant and hospitality software: what you still write, host and secure with a framework.",
    intro:
      "LangGraph is the most capable open-source framework for writing agents as code, and CrewAI, the OpenAI Agents SDK and Google's ADK are strong too. A framework gives your engineers building blocks. Sageion starts where they stop: from the APIs you already have to a working assistant in your customers' hands. Here is the difference, using LangChain's own documentation.",
    strengths: [
      "Fine-grained control over state, branching, loops and multi-agent graphs, in Python and JavaScript.",
      "Durable execution with checkpoints, rewinding to earlier states, and pausing for a person with interrupts.",
      "Excellent tooling to trace, test and debug agents (LangSmith, Studio).",
      "An open-source core (MIT), any model provider, and a large ecosystem. LangChain also offers LangSmith Fleet, a no-code agent builder for agents used in chat tools like Slack.",
    ],
    difference: [
      "Code versus configuration. With LangGraph your team writes the graph, the state, the prompts and a tool for every API, and maintains them through framework upgrades (version 1.0 moved and deprecated core APIs). In Sageion you import your APIs from cURL or OpenAPI and set up actions in a dashboard.",
      "Waiting for your back end. A LangGraph interrupt resumes when your code calls the graph again with the right thread, and resuming re-runs the whole paused node, so anything it wrote before pausing must be safe to run twice. In Sageion, any API step can be marked async: your back end calls back with resumeChain or finishChain, the operation continues from the next step without repeating the call that started the wait, and the user sees the result in the same chat.",
      "The assistant your users see. LangChain's Agent Chat UI is a Next.js app you clone, adapt and secure (its default setup does not authenticate callers), and generative UI needs React components deployed through LangSmith. Sageion's widget drops into any web app with a script tag, already shows forms, tables and buttons built from your data, and replies in the guest's language.",
      "Who is signed in. In LangGraph you write authentication and access handlers so each end user sees only their own data, and they work only on the hosted Agent Server. Sageion runs as your signed-in user from the start, with an app, keys and usage records for each brand or franchise.",
      "Predictable actions. In a framework the model picks tools and fills in their arguments, and the docs describe catching invalid arguments and letting the model retry. In Sageion the AI picks one of the actions you set up and fills only the fields you defined; the API call itself (address, method, authentication) and the next step come from your configuration and your APIs' answers.",
      "Hosting. Self-hosting LangSmith's Agent Server needs an Enterprise plan and licence key, Postgres and Redis. Sageion runs in our cloud, or on your servers with an on-prem licence, as one Docker Compose stack.",
    ],
    together:
      "If you already have agent logic in a framework, put it behind your own API and Sageion can call it as one action, giving it a user-facing widget, approvals and per-customer setup.",
    pickThem:
      "The agent's reasoning is your product, and you have engineers to write, host, secure and upgrade it for years.",
    pickUs:
      "Your operations already exist as APIs and you need them working for your customers, reliably and with real screens, without becoming an AI platform team.",
    sources: [
      { label: "LangGraph interrupts (resume re-runs the node)", href: "https://docs.langchain.com/oss/python/langgraph/interrupts" },
      { label: "LangGraph persistence and checkpoints", href: "https://docs.langchain.com/oss/python/langgraph/persistence" },
      { label: "Agent Chat UI", href: "https://github.com/langchain-ai/agent-chat-ui" },
      { label: "Generative UI (React, LangSmith)", href: "https://docs.langchain.com/langsmith/generative-ui-react" },
      { label: "Custom auth on Agent Server", href: "https://docs.langchain.com/langsmith/custom-auth" },
      { label: "Self-hosted Agent Server requirements", href: "https://docs.langchain.com/langsmith/deploy-standalone-server" },
      { label: "LangChain pricing", href: "https://www.langchain.com/pricing" },
      { label: "LangGraph v1 migration guide", href: "https://docs.langchain.com/oss/python/migrate/langgraph-v1" },
      { label: "ToolNode error handling", href: "https://reference.langchain.com/python/langgraph.prebuilt/tool_node/ToolNode" },
      { label: "Google ADK web UI (not for production)", href: "https://adk.dev/runtime/web-interface/" },
      { label: "OpenAI ChatKit (Agent Builder shut down)", href: "https://developers.openai.com/api/docs/guides/chatkit" },
    ],
  },
  {
    slug: "copilotkit",
    name: "CopilotKit and OpenAI ChatKit",
    title: "Sageion vs CopilotKit and OpenAI ChatKit",
    metaDescription:
      "CopilotKit and OpenAI ChatKit vs Sageion for AI agents inside restaurant software: toolkits you build with, or a finished assistant on your APIs.",
    intro:
      "CopilotKit and OpenAI's ChatKit are the closest in shape to Sageion: both put an AI assistant inside your app, and both are very good developer toolkits. With a toolkit your team still writes the agent, the tools, the screens, the sign-in and the per-customer setup. Sageion is that finished, from your APIs to your users' screens. Here is the difference, using their own documentation.",
    strengths: [
      "CopilotKit: an open-source (MIT) framework with a large ecosystem, working with almost any agent framework through the open AG-UI protocol, in React, Vue, Angular and React Native.",
      "CopilotKit: shared state, front-end tools, approval UI, several generative UI patterns, and Slack and Teams through CopilotKit Intelligence, which can also run offline on its Annual plan.",
      "OpenAI ChatKit: a polished chat UI maintained by OpenAI, with attachments, widgets and tool-call display, and Apache-2.0 SDKs.",
    ],
    difference: [
      "What you build and host. CopilotKit's client connects to a CopilotRuntime endpoint that you run in your own server, with either its built-in agent or one you bring from LangGraph, Mastra or CrewAI. ChatKit needs your own server too: OpenAI's hosted Agent Builder shut down on 30 November 2026, and its Python server ships with an in-memory store you must replace with a database. With Sageion there is no agent server to write: it runs in our cloud, or on your servers as one packaged stack.",
      "Your APIs as actions. In CopilotKit, tools are defined in code (useFrontendTool, with Zod schemas). In Sageion you import your APIs from cURL or OpenAPI and set up actions in a dashboard, keeping your own authentication.",
      "Screens without a release. CopilotKit's generative UI is components your developers write and register in code, and its declarative option draws from a catalogue also built in code. ChatKit widgets use a fixed set of components. In Sageion, forms, tables, cards and buttons come from templates set up in the dashboard and filled from your API responses, so a new screen does not need a front-end release.",
      "Waiting for your back end. CopilotKit's pause-for-approval relies on your agent framework (LangGraph interrupts or Mastra suspend), is unavailable on its built-in agent, and its docs do not cover waiting for a callback from your back end or pushing a late result into the chat. In Sageion, any step can be marked async: your back end calls back with resumeChain or finishChain, and the user sees the result in the same chat.",
      "Who is signed in, for every customer. In CopilotKit you pass a token, verify it in the runtime and route tenants yourself; its docs say identifying the user is not an authentication gate. Sageion's widget runs as your signed-in user and gives each brand or franchise its own app, keys and usage records. It also replies in the guest's language, which we did not find built into either toolkit.",
      "Any web app, one script tag. CopilotKit's plain-JavaScript option is a headless client with no UI, and ChatKit's script loads from OpenAI's servers with a domain key per hostname. Sageion's widget has no framework dependency and drops into any web app with a script tag.",
    ],
    together:
      "If your product is built on React, Vue or Angular and you want a fully custom design for one part of it, a toolkit can be that front end while the operations run through your APIs. For most teams, Sageion's widget removes that work.",
    pickThem:
      "You have front-end and agent engineers and want to design every pixel and every agent step yourself, inside your own stack.",
    pickUs:
      "You want a working assistant inside your product from your existing APIs, for every customer, with your engineers on your product rather than on AI plumbing.",
    sources: [
      { label: "CopilotKit docs", href: "https://docs.copilotkit.ai/" },
      { label: "CopilotKit core (headless client, CopilotRuntime)", href: "https://docs.copilotkit.ai/reference/core" },
      { label: "CopilotKit v2 migration (useFrontendTool)", href: "https://docs.copilotkit.ai/migrate/v2" },
      { label: "CopilotKit generative UI", href: "https://docs.copilotkit.ai/mastra/generative-ui/tool-based" },
      { label: "CopilotKit human-in-the-loop", href: "https://docs.copilotkit.ai/mastra/human-in-the-loop" },
      { label: "CopilotKit auth", href: "https://docs.copilotkit.ai/mastra/auth" },
      { label: "CopilotKit pricing", href: "https://www.copilotkit.ai/pricing" },
      { label: "OpenAI ChatKit (Agent Builder shut down)", href: "https://developers.openai.com/api/docs/guides/chatkit" },
      { label: "ChatKit Python quickstart", href: "https://openai.github.io/chatkit-python/quickstart/" },
      { label: "ChatKit widgets", href: "https://openai.github.io/chatkit-python/concepts/widgets/" },
      { label: "ChatKit production setup", href: "https://openai.github.io/chatkit-python/guides/prepare-your-app-for-production" },
    ],
  },
  {
    slug: "yedric",
    name: "Yedric",
    title: "Sageion vs Yedric: AI agents inside SaaS products",
    metaDescription:
      "Yedric vs Sageion: two AI agents you embed in your own product. What each does, what we could check outside their site, and which one fits you.",
    intro:
      "Yedric is one of the closest products to Sageion: an assistant you add to your own app, which takes actions through your APIs. It comes from ShopPad, a maker of Shopify apps, and launched in October 2026. It is quick to add and free to start. The difference shows when an operation has several steps, needs somebody else's approval, or must run on your own servers.",
    strengths: [
      "Quick start: one embed tag, then your docs and your actions. The base product is free, and you can use your own OpenAI, Anthropic or Google key.",
      "Several ways to add actions: an OpenAPI file, an MCP server, your API's documentation, or by hand. Each one can be automatic, ask first, or off.",
      "Strong support tools: live chat with your team, a knowledge base, simulations, and reports on what users ask for.",
      "A good fit for Shopify apps, with Shopify sign-in and ready-made store actions.",
    ],
    difference: [
      "Who approves. In Yedric's docs, \"ask first\" means the person chatting presses Approve or Deny. In Sageion a step can wait for somebody else, such as a manager who approves in your own system, and the run continues when your back end calls resumeChain.",
      "Results that arrive later. Yedric's app events reach the assistant only while the chat panel is open. In Sageion the run is saved, so the result still reaches the chat after a page reload.",
      "Forms and tables from your data. Yedric shows tables and choice buttons, and its Shopify app can fill in MESA forms. In Sageion, forms, tables, cards and buttons are templates set up in the dashboard and filled from your API's answers.",
      "Acting as the user. Sageion calls your API with each signed-in user's own token. Yedric passes the user's session for Shopify apps; for other products its docs describe a signed name for chats and history, an account lookup, and actions that run in the user's own page.",
      "Many customers, and your servers. Sageion gives each customer its own app, keys and usage, and can run on your own servers. We found neither described in Yedric's docs.",
    ],
    evidence: [
      "Its documentation is detailed and public, and its changelog is updated often. That is the strongest evidence we found.",
      "Product Hunt had no user reviews yet when we looked, only launch-day questions and the makers' answers.",
      "Most of the apps named on its home page, and the customer quote, come from ShopPad itself. Smile is the one we could not link to ShopPad.",
      "We found no first-hand report from a company outside ShopPad running it in production.",
    ],
    together:
      "They do the same job in your product, so most teams will pick one. You could use Yedric for help and support questions, and Sageion for the operations that have several steps or need approval.",
    pickThem:
      "You make a Shopify app, or want a free assistant that answers from your docs and runs simple actions the user confirms.",
    pickUs:
      "Your users run operations with several steps or somebody else's approval, you serve many customers, or the data must stay on your servers.",
    sources: [
      { label: "Yedric: actions and approval", href: "https://docs.yedric.ai/going-further/actions" },
      { label: "Yedric: Secure Mode (signed users)", href: "https://docs.yedric.ai/developers/secure-mode" },
      { label: "Yedric: client events", href: "https://docs.yedric.ai/developers/client-events" },
      { label: "Yedric: changelog", href: "https://www.yedric.ai/changelog" },
      { label: "Product Hunt: Yedric", href: "https://www.producthunt.com/products/yedric-ai" },
      { label: "MakerStack: Yedric review", href: "https://makerstack.co/reviews/yedric-ai-review/" },
    ],
  },
  {
    slug: "gigacatalyst",
    name: "Gigacatalyst",
    title: "Sageion vs Gigacatalyst: AI inside SaaS products",
    metaDescription:
      "Gigacatalyst vs Sageion: one lets your customers build small apps inside your product, the other runs operations for them. What we could check, and which fits.",
    intro:
      "Gigacatalyst and Sageion both sit inside a software company's product and use its APIs, but they do different jobs. With Gigacatalyst, a customer describes a dashboard, report or workflow and gets a small app to use. With Sageion, a user asks for something to be done, and it is done through your APIs.",
    strengths: [
      "Customer-specific screens without your engineers: dashboards, reports and small apps described in plain language.",
      "Turns spreadsheets into apps connected to your product's data.",
      "Each app is kept apart from your main code and has its own versions, the founder explains.",
      "Backed by Y Combinator, with UpKeep's CEO quoted as a customer on its site.",
    ],
    difference: [
      "Doing the work, or building a screen for it. Gigacatalyst makes an app that people then use. Sageion runs the operation itself: it asks for what is missing, calls your APIs in order and shows the result in the chat.",
      "Reading, or changing. In May 2026 its founder said about 80% of use was read-only, with changes tightly limited. Sageion is built for the changes: orders, bookings, refunds and approvals.",
      "Waiting for a person. Its site shows approve buttons inside an app. We found no description of a run that pauses and continues later, which is a normal step in Sageion.",
      "Fixed steps, or generated code. Gigacatalyst's AI writes each app. In Sageion the steps are set up by your team and run the same way every time; the AI only picks the action and fills in the fields.",
      "Your servers. Sageion can run on your own servers. We found no such option on Gigacatalyst's pages.",
    ],
    evidence: [
      "We found no independent user reviews. What follows comes from the company or its founder.",
      "Its customer numbers (over 1,000 UpKeep customers a day, 900+ apps built) come only from the company, and we could not confirm them.",
      "In the Hacker News discussion of its launch, developers liked the idea. They asked about wrong numbers in generated dashboards, security and technical debt, and the founder answered in detail.",
      "We found no public product manual, so its row in our table says \"They say so\" where only its site makes the claim.",
    ],
    together:
      "These can sit side by side: Gigacatalyst for the reports and screens each customer wants, Sageion for the operations your users run every day.",
    pickThem:
      "Your customers keep asking for their own dashboards and reports, and your roadmap can't keep up.",
    pickUs:
      "Your users need work done: several steps, their own permissions, approvals, and the same result every time.",
    sources: [
      { label: "Gigacatalyst", href: "https://gigacatalyst.com/" },
      { label: "Gigacatalyst for product teams", href: "https://gigacatalyst.com/for-product-teams" },
      { label: "Gigacatalyst vs Lovable (their view)", href: "https://gigacatalyst.com/blog/gigacatalyst-vs-lovable" },
      { label: "Hacker News: launch discussion with the founder", href: "https://news.ycombinator.com/item?id=48110593" },
      { label: "Y Combinator: launch post", href: "https://www.ycombinator.com/companies/gigacatalyst" },
    ],
  },
  {
    slug: "albato",
    name: "Albato Embedded",
    title: "Sageion vs Albato Embedded for SaaS products",
    metaDescription:
      "Albato Embedded vs Sageion: connect your product to 1,000+ other apps, or let users run your own product by asking. What reviews say, and which fits.",
    intro:
      "Albato Embedded lets a software company offer integrations with other apps inside its own product, and now adds AI agents on top. Sageion starts from the other side: your own product's APIs, and the users signed in to it. If your customers mostly need your product to talk to Salesforce or Slack, look at Albato first.",
    strengths: [
      "More than 1,000 ready-made connectors that Albato maintains.",
      "Made for software companies: white-label, inside your product as an iFrame, through an API or MCP.",
      "People like the support. Reviewers on Product Hunt and Trustpilot praise it often.",
      "Several AI providers or your own model, and self-hosting on the Enterprise plan, according to its site.",
    ],
    difference: [
      "Your product first. Sageion imports your own APIs from cURL or OpenAPI and runs them as actions. With Albato, your product needs a connector, made with its no-code builder or by its team.",
      "Approval by a person. Albato's site marks this \"Coming soon\" for its agents. In Sageion a step can wait for a manager today, and continues when your back end says so.",
      "A finished chat. Sageion comes with the chat your users see, with forms, tables and buttons filled from your API's answers. Albato's pages describe an iFrame for integrations and a chat that builds automations (in beta).",
      "Whose access. Albato keeps each user's login for the other apps they connect. Sageion uses the user's sign-in to your own product, so your permissions decide.",
      "Starting small. Albato's pricing page lists Embedded from $3,000 a month. Sageion has a free plan for one app.",
    ],
    evidence: [
      "Product Hunt: 4.8 from six reviews of Albato Embedded. They praise support and time saved; one mentions a small app library and a learning curve. One reviewer built Albato's own AI, so is not independent.",
      "Trustpilot: 4.7 from 82 reviews, about Albato's general product rather than Embedded.",
      "One Trustpilot reviewer (September 2026) calls its AI agent promising, but slow and in need of a lot of direction.",
      "We found no reviews of the embedded agents or of self-hosting. G2 and Capterra did not let us read their reviews in full.",
    ],
    together:
      "They fit together: Albato for connecting your product to other apps, Sageion for what your users do inside your product. A Sageion step can call any API you add, including one that starts an automation.",
    pickThem:
      "Your customers mainly want your product connected to the other apps they use.",
    pickUs:
      "You want your users to run your own product by asking, with their own access, approvals and screens.",
    sources: [
      { label: "Albato Embedded: AI agents", href: "https://albato.com/embedded/ai-agents" },
      { label: "Albato Embedded: MCP", href: "https://albato.com/embedded/mcp" },
      { label: "Albato Embedded: pricing", href: "https://albato.com/embedded/pricing" },
      { label: "Product Hunt: reviews of Albato Embedded", href: "https://www.producthunt.com/products/albato-embedded/reviews" },
      { label: "Trustpilot: Albato", href: "https://www.trustpilot.com/review/albato.com" },
    ],
  },
  {
    slug: "copilot-studio",
    name: "Microsoft Copilot Studio and Google Dialogflow CX",
    title: "Sageion vs Microsoft Copilot Studio and Google Dialogflow CX",
    metaDescription:
      "Copilot Studio and Dialogflow CX vs Sageion for AI agents inside restaurant software: time limits, user sign-in, your APIs and embedding.",
    intro:
      "Microsoft Copilot Studio and Google's Conversational Agents (Dialogflow CX) are the big-cloud bot builders. They are strong for a company's own internal assistants and contact centres. Putting an agent inside the product you sell, for every one of your customers, is a different job. Here is where that shows, using Microsoft's and Google's own documentation.",
    strengths: [
      "Copilot Studio: deep fit with Microsoft 365, Teams and SharePoint, automatic sign-in inside Teams, mature governance, a huge connector catalogue and native Adaptive Cards.",
      "Dialogflow CX: voice and telephony at scale, and a mature visual flow builder, now joined by generative Playbooks.",
      "Both: large regulated clouds with regional data choices, multilingual agents, published entry prices and free trial credit.",
    ],
    difference: [
      "Time limits. A Copilot Studio agent flow fails if it runs longer than 100 seconds, and Dialogflow CX webhooks time out after 30 seconds. Google's advice for longer work is to reply at once and finish in the background, with no documented way to post the result back into the same conversation. In Sageion, any step can wait for your back end, as long as you allow per API, and the result appears in the same chat.",
      "Late replies on your website. Copilot Studio can now send a reply after a long-running flow, but Microsoft says this is fully supported only in Teams; other channels are not formally tested, and if the user types again first, the agent answers that instead. Sageion's late replies arrive in the widget inside your own app.",
      "Your users, signed in. To embed Copilot Studio securely on a website your server must exchange a secret for a token per conversation, and the token does not identify the user; signing users in on your own site needs manual Entra ID or OAuth setup. Dialogflow Messenger is either open to anyone or signed in with Google identities. Sageion's widget runs as the user already signed in to your product.",
      "Your APIs. Copilot Studio's REST API tool is in preview, which Microsoft says is not meant for production, and converts your spec to OpenAPI v2. In Sageion you import APIs from cURL or OpenAPI and keep your own authentication, in a dashboard.",
      "Every customer, your servers, a predictable bill. Neither documents a way to give each of your restaurant customers its own app, keys and usage, and neither offers a self-hosted option. Copilot Studio credits expire each month and generative answers have per-minute limits. Sageion gives each brand its own setup, runs in our cloud or on your servers, and uses flat monthly plans whose top-up packs are kept until used.",
    ],
    together:
      "If your own staff live in Teams, Copilot Studio is a fine internal assistant, and Dialogflow is strong for phone lines. Sageion is the assistant inside the product your restaurant customers use, and both can call the same APIs.",
    pickThem:
      "You are building assistants for your own organisation inside Microsoft 365, or a voice contact centre on Google Cloud.",
    pickUs:
      "You are putting an assistant inside the software you sell, for every restaurant on it, signed in as their users, with operations that can wait and real screens.",
    sources: [
      { label: "Copilot Studio agent flows (100-second limit)", href: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-modify-use-with-agent" },
      { label: "Copilot Studio asynchronous responses", href: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/flow-asynchronous-response" },
      { label: "Copilot Studio REST API tool (preview)", href: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-rest-api" },
      { label: "Copilot Studio web channel security", href: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/configure-web-security" },
      { label: "Copilot Studio end-user authentication", href: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/configuration-end-user-authentication" },
      { label: "Copilot Studio hand-off", href: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-hand-off" },
      { label: "Copilot Studio quotas", href: "https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas" },
      { label: "Copilot Studio licensing", href: "https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio" },
      { label: "Dialogflow quotas and limits", href: "https://docs.cloud.google.com/dialogflow/quotas" },
      { label: "Dialogflow CX webhooks", href: "https://docs.cloud.google.com/dialogflow/cx/docs/concept/webhook" },
      { label: "Dialogflow Messenger authentication", href: "https://docs.cloud.google.com/dialogflow/cx/docs/concept/integration/dialogflow-messenger" },
      { label: "Conversational Agents pricing", href: "https://cloud.google.com/dialogflow/pricing" },
    ],
  },
  {
    slug: "intercom-fin",
    name: "Intercom Fin, Zendesk AI agents and Ada",
    title: "Sageion vs Intercom Fin, Zendesk AI agents and Ada",
    metaDescription:
      "Intercom Fin, Zendesk and Ada vs Sageion: per-resolution pricing and support-desk focus, or AI agents that run operations inside the software you sell.",
    intro:
      "Intercom Fin, Zendesk's AI agents and Ada are mature customer-service AI: they answer questions, resolve tickets and hand over to human agents. Sageion is built for a different job: AI agents that run operations (checking stock, raising purchase orders, booking, approving) inside the software you sell to restaurants. Here is where that shows, using their own documentation.",
    strengths: [
      "Complete support products: helpdesk, ticketing, analytics and human agents, used by many companies.",
      "Fin: clear public pricing, works with several helpdesks (Intercom, Zendesk, Salesforce, HubSpot, Freshdesk), signed-in users through JWT, and, since July 2026, Procedures that can wait for a webhook.",
      "Zendesk: a no-code integration builder with many authentication options, and data-region choice on larger plans. Ada: OAuth sign-in for API calls and published customer results.",
    ],
    difference: [
      "Priced per resolution. Fin charges $0.99 per outcome, and Zendesk charges for each automated resolution beyond a small monthly allowance per agent ($2.00 pay-as-you-go). Ada publishes no prices. Cost rises with every conversation the AI handles. Sageion's plans are a flat monthly price with included AI messages and top-up packs, not a charge per resolved conversation.",
      "Short time limits on your APIs. Zendesk's AI agents fail an API call that takes more than 9 seconds (10 seconds for newer custom actions), Fin's data connectors time out at 30 seconds, and Ada sends each request once, with no retries. In Sageion, a slow operation becomes an async step: your back end calls back when it is done, and the result appears in the same chat.",
      "Waiting with options. Fin's wait-for-webhook works only inside Procedures, and if the wait runs out it always hands off to a person. In Sageion, your back end can resume the operation or end it down a chosen branch, and each step branches on the status code your API returns.",
      "Screens from your data. Fin moved to conversational replies and removed quick-reply buttons, and Zendesk carousels hold up to 10 cards. Sageion shows forms, tables, cards and buttons built and pre-filled from your API responses.",
      "Inside the product you sell. These tools are built around one company's own support desk. Sageion is built for a software company serving many restaurants: each brand, outlet group or franchise gets its own app, keys and usage records from one install.",
      "Where data lives. Intercom hosts in the US by default, with EU or Australian hosting only for contract customers on a new workspace, and none of the three documents a self-hosted option. Sageion runs in our cloud, or on your servers with an on-prem licence.",
    ],
    together:
      "Keep your support desk. Run Fin, Zendesk or Ada for support questions, and Sageion for the operations inside your product.",
    pickThem:
      "You need an AI layer for your own customer-support team and its helpdesk, priced by results.",
    pickUs:
      "You want AI agents that run real operations inside the software you sell to restaurants, for every customer, with a predictable monthly price.",
    sources: [
      { label: "Intercom pricing", href: "https://www.intercom.com/pricing" },
      { label: "Fin: wait for webhook in Procedures", href: "https://www.intercom.com/help/en/articles/15563289-using-the-wait-for-webhook-tool-in-fin-procedures" },
      { label: "Fin data connectors", href: "https://fin.ai/help/en/articles/13975866-designing-and-using-your-apis-with-data-connectors" },
      { label: "Intercom regional data hosting", href: "https://www.intercom.com/help/en/articles/6124430-regional-data-hosting" },
      { label: "Zendesk pricing", href: "https://www.zendesk.com/pricing/" },
      { label: "Zendesk AI agent API integrations (timeouts, carousels)", href: "https://support.zendesk.com/hc/en-us/articles/8560379152282" },
      { label: "Zendesk custom actions", href: "https://support.zendesk.com/hc/en-us/articles/8013439366810" },
      { label: "Ada pricing", href: "https://www.ada.cx/pricing" },
      { label: "Ada external API design", href: "https://docs.ada.cx/docs/automation/actions/action-control/external-api-design" },
    ],
  },
  {
    slug: "voiceflow",
    name: "Voiceflow and Botpress",
    title: "Sageion vs Voiceflow and Botpress",
    metaDescription:
      "Voiceflow and Botpress vs Sageion for AI agents inside restaurant software: resuming on your back end, signed-in users, in-chat forms, per-customer setup.",
    intro:
      "Voiceflow and Botpress are popular agent builders with visual editors, LLM steps and embeddable web chat. They are the closest no-code tools to Sageion. The difference shows when an agent has to run real operations inside the software you sell, for many customers. Here it is, using their own documentation.",
    strengths: [
      "Voiceflow: a mature visual builder with LLM playbooks, strong voice and telephony, a native Zendesk handoff, agency features for managing many client workspaces, and private cloud on Enterprise.",
      "Botpress: a large hub of integrations and channels, an autonomous node that can hand over to fixed sub-workflows, a React webchat with custom renderers, public prices, a free plan and signed user keys on its Chat API.",
      "Both: multilingual agents and human handover.",
    ],
    difference: [
      "Resuming when your back end is done. Voiceflow's own guide says an external completion event does not automatically resume a closed conversation, and suggests telling the user another way. Its async option carries on without the result rather than waiting for a callback. Botpress caps the handling of one message at 60 seconds, and resuming after a long job is a workaround its users report losing state with. In Sageion, any step can wait for your back end and resume in the same chat.",
      "Time limits. Voiceflow API and function steps time out after 20 seconds by default (up to 150 seconds on Pro and Business). Sageion turns slow operations into async steps instead.",
      "Who is signed in. Voiceflow's widget user ID is set by the browser, and Voiceflow says it is not proof of who the user is. Sageion verifies each user with an encrypted token from your own login server, so actions run as that user.",
      "Your APIs and your screens. In Botpress, outside API calls are JavaScript in code cards, and in Voiceflow, custom forms and cards in the chat are JavaScript extensions you register. In Sageion you import APIs from cURL or OpenAPI, and forms, tables and cards come from templates filled with your API responses, without code.",
      "Every customer, every server. Neither documents per-customer keys and usage for a software company's own customers. Botpress has ended self-hosting for new deployments, and Voiceflow's private cloud is Enterprise-only. Sageion gives each brand its own app, keys and usage records and runs on your servers with an on-prem licence.",
      "Predictable bills. Botpress prices by conversation, and its pricing page says auto-recharge of overage packs cannot be turned off. Sageion's top-up packs are bought when you choose and kept until used.",
    ],
    together:
      "If your team already builds voice bots in Voiceflow or Botpress, keep them for phone lines. Sageion can run the operations inside your product, and both can call the same APIs.",
    pickThem:
      "You want a general-purpose bot builder for your own customer conversations, especially across voice and messaging channels.",
    pickUs:
      "You want agents inside the software you sell to restaurants that run real, multi-step operations for every customer, signed in as their users.",
    sources: [
      { label: "Voiceflow: handling pending requests", href: "https://www.voiceflow.com/docs/guides/integrations/automation/handle-pending-requests.md" },
      { label: "Voiceflow API step (async execution)", href: "https://www.voiceflow.com/docs/documentation/build/steps/api.md" },
      { label: "Voiceflow changelog (tool timeouts)", href: "https://www.voiceflow.com/docs/changelog/changelog.md" },
      { label: "Voiceflow widget customization (user identity)", href: "https://www.voiceflow.com/agents/guides/voiceflow/skills/voiceflow-widget/references/customization" },
      { label: "Voiceflow web chat extensions", href: "https://www.voiceflow.com/docs/documentation/deploy/widget/web-chat-extensions" },
      { label: "Voiceflow hosting options", href: "https://www.voiceflow.com/docs/documentation/deploy/agent-hosting-options" },
      { label: "Botpress limits and quotas", href: "https://docs.botpress.com/studio/guides/advanced/additional-information/limits-and-quotas-of-botpress-cloud/" },
      { label: "Botpress Execute Code card", href: "https://botpress.com/docs/studio/concepts/cards/execute-code/" },
      { label: "Botpress v12 sunset", href: "https://docs.botpress.com/studio/guides/advanced/v12.md" },
      { label: "Botpress pricing", href: "https://botpress.com/pricing" },
    ],
  },
  {
    slug: "vercel-ai-sdk",
    name: "Vercel AI SDK",
    title: "Sageion vs Vercel AI SDK",
    metaDescription:
      "Vercel AI SDK vs Sageion: a TypeScript toolkit you build with, or a finished agent platform with a widget, waiting steps and per-customer setup.",
    intro:
      "The Vercel AI SDK is the most popular TypeScript toolkit for adding AI to an app: one API across model providers, streaming, typed tools and chat hooks. It is a toolkit, so everything around it is yours to build. Here is what that means for agents inside the software you sell, using Vercel's own documentation.",
    strengths: [
      "Free, open source and widely used, with one API across many model providers, streaming, structured output and typed tools.",
      "Chat hooks for React, Vue, Svelte and Angular, and a clear streaming protocol.",
      "A real path to durable agents through Vercel's Workflow SDK, and an AI Gateway with pass-through token pricing, fallbacks and budgets.",
    ],
    difference: [
      "Everything is code. Agents are TypeScript (a tool loop agent with tools defined in code), and we found no dashboard or no-code way to configure them. In Sageion your APIs become actions in a dashboard, imported from cURL or OpenAPI, so product and operations people can change what the agent does without a release.",
      "A widget, not hooks. The SDK gives your developers chat hooks for their front-end framework; Vercel's ready-made components (AI Elements) are React and shadcn based and are moving into shadcn/ui. Sageion is one script tag that works in any web app, whatever it is built with, and already knows the signed-in user.",
      "State and waiting are yours. You store chat history in your own database, resuming a dropped stream needs Redis plus your own tracking, and the SDK itself keeps no durable state: waiting on an outside event means adding the Workflow SDK, billed separately on Vercel. Tool approval gives you a signal; your app collects the decision and calls the model again. In Sageion, any step can wait for your back end and resume in the same chat, and your back end can end a waiting step down a chosen branch.",
      "Screens from your data. Generative UI through React Server Components is marked experimental, and everything else is components your team writes. Sageion builds forms, tables and cards from your API responses with templates, without a front-end release.",
      "Upgrades. Major versions have rewritten core pieces (version 5 redesigned streaming and the chat hook; version 7 is ESM-only and needs Node 22). Each one is work for your team. On Sageion, keeping up is our job.",
      "The product around it. Multilingual replies and an app, keys and usage records for each restaurant you serve are not in the SDK. In Sageion they are built in.",
    ],
    together:
      "If your team already uses the AI SDK for features in your own app, keep it. Sageion can run the customer-facing agents and operations, calling the same APIs.",
    pickThem:
      "You have a TypeScript team that wants to build and own a custom AI experience, line by line.",
    pickUs:
      "You want customer-facing agents in your restaurant software now, configured rather than coded, with waiting steps, screens and per-customer setup already built.",
    sources: [
      { label: "AI SDK agents", href: "https://ai-sdk.dev/docs/agents/overview" },
      { label: "AI SDK tools and tool calling", href: "https://ai-sdk.dev/docs/ai-sdk-core/tools-and-tool-calling" },
      { label: "AI SDK UI", href: "https://ai-sdk.dev/docs/ai-sdk-ui/overview" },
      { label: "AI Elements", href: "https://elements.ai-sdk.dev/" },
      { label: "AI SDK RSC (experimental)", href: "https://ai-sdk.dev/docs/ai-sdk-rsc/overview" },
      { label: "AI SDK message persistence", href: "https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-message-persistence" },
      { label: "AI SDK resumable streams", href: "https://ai-sdk.dev/docs/ai-sdk-ui/chatbot-resume-streams" },
      { label: "Vercel Workflows pricing", href: "https://vercel.com/docs/workflows/pricing" },
      { label: "AI SDK 5 migration guide", href: "https://ai-sdk.dev/docs/migration-guides/migration-guide-5-0" },
      { label: "AI SDK 7 migration guide", href: "https://ai-sdk.dev/docs/migration-guides/migration-guide-7-0" },
    ],
  },
  {
    slug: "rasa",
    name: "Rasa",
    title: "Sageion vs Rasa",
    metaDescription:
      "Rasa vs Sageion for AI agents inside restaurant software: a framework you code and host, or configured agents on your APIs with per-customer setup.",
    intro:
      "Rasa is a well-known conversational AI framework, now the Rasa Platform with CALM and a no-code flow builder, and it is a common choice when everything must run on your own servers. It is a framework you build a product with. Here is what that means for agents inside the software you sell, using Rasa's own documentation.",
    strengths: [
      "Full control over hosting: on-premises, private cloud or OpenShift, which suits strict data-residency rules, plus a managed service option.",
      "CALM combines LLM understanding with set business-logic flows, and Studio gives non-developers a visual flow builder.",
      "Mature and broad: many channels, voice, multilingual assistants, MCP tool calls from flows, a large community and free production use within the Developer Edition limits.",
    ],
    difference: [
      "Your APIs without code. In Rasa, calling your API is a custom action written in Python with the Rasa SDK, and even Studio's custom action step needs a connected action server. In Sageion you import your APIs from cURL or OpenAPI and chain them in a dashboard, branching on each API's answer.",
      "Waiting for your back end. Rasa can inject an event into a live conversation through its HTTP API, but you wire it up in code, and its docs say external events do not reach request-response channels such as REST. In Sageion, any step can wait, your back end calls back with one SDK call, and the result appears in the same chat.",
      "What you run. Self-managing Rasa means Helm on Kubernetes, a Postgres tracker store, a Redis lock store when replicated, model storage, an action server and, for Rasa Pro Services, Kafka. Sageion runs in our cloud, or on your servers with an on-prem licence as one Docker Compose stack.",
      "Every customer. Rasa's free licence allows one bot per company, and we found no documented way to serve many brands from one install with their own keys and usage. Sageion gives each restaurant, outlet group or franchise its own app, keys and usage records.",
      "Screens and the signed-in user. Rasa's chat widget runs on a channel you host, and the user's identity is something you pass in; its docs do not describe forms or tables built from API data. Its default human-handoff pattern only tells the user the bot cannot help, and connecting a live agent is a custom action. Sageion's widget knows the signed-in user and shows forms and tables from your API responses.",
      "A price you can see. Rasa's paid plans are quote-only and Open Source is in maintenance mode. Sageion publishes its plans and offers a free trial.",
    ],
    together:
      "If you already run a Rasa assistant for one channel, keep it. Sageion can run the agents inside your product, calling the same APIs.",
    pickThem:
      "You have Python and platform engineers, want to build your own conversational AI on your own Kubernetes, and need full control of every part.",
    pickUs:
      "You want agents inside the software you sell to restaurants, configured rather than coded, for every customer, in our cloud or on your servers.",
    sources: [
      { label: "Rasa pricing", href: "https://rasa.com/pricing" },
      { label: "Rasa Developer Edition", href: "https://rasa.com/docs/rasa-pro/developer-edition" },
      { label: "Rasa on GitHub (Open Source maintenance mode)", href: "https://github.com/RasaHQ/rasa" },
      { label: "Rasa custom actions", href: "https://rasa.com/docs/reference/primitives/custom-actions.md" },
      { label: "Rasa action server", href: "https://rasa.com/docs/reference/integrations/action-server/" },
      { label: "Rasa: inject an intent into a conversation", href: "https://rasa.com/docs/reference/api/pro/http-api/tracker/inject-an-intent-into-a-conversation/" },
      { label: "Rasa: reaching out to the user (legacy docs)", href: "https://legacy-docs-oss.rasa.com/docs/rasa/reaching-out-to-user" },
      { label: "Rasa Pro architecture", href: "https://rasa.com/docs/reference/architecture/rasa-pro" },
      { label: "Rasa: deploy on Kubernetes", href: "https://rasa.com/docs/pro/deploy/deploy-kubernetes/" },
      { label: "Rasa: your own website channel", href: "https://rasa.com/docs/reference/channels/your-own-website/" },
      { label: "Rasa conversation patterns (human handoff)", href: "https://rasa.com/docs/reference/primitives/patterns/" },
    ],
  },
  {
    slug: "agentforce",
    name: "Salesforce Agentforce",
    title: "Sageion vs Salesforce Agentforce",
    metaDescription:
      "Salesforce Agentforce vs Sageion: a Salesforce org, Data 360 and metered credits, or agents on your own APIs with a flat monthly price.",
    intro:
      "Salesforce Agentforce puts AI agents on top of Salesforce: CRM data, Service Cloud and a mature contact-centre stack. If your business already runs on Salesforce, it is a natural choice. If you build restaurant software on your own stack, the agent has to live on your APIs and inside your product. Here is the difference, using Salesforce's own documentation.",
    strengths: [
      "Deep access to Salesforce CRM data, with the Einstein Trust Layer for data masking and zero data retention with model providers.",
      "A mature contact-centre stack: Omni-Channel routing, handover to human agents, and web, in-app and voice channels.",
      "Enterprise governance, permissions and audit, regional data residency on Hyperforce, many action types, and flexible ways to buy, including a route for software partners to resell credits.",
    ],
    difference: [
      "Salesforce first. Salesforce's setup guide asks for Data 360 (formerly Data Cloud) to be set up before turning on its generative AI, and a customer-facing chat agent runs on Service Cloud messaging and Omni-Channel. Sageion needs none of that: it runs on the APIs you already have.",
      "Your APIs. Agentforce actions are Apex methods, Flows, External Services or MuleSoft, and for service agents the action runs as the agent, so your Flow or Apex must check the end user is allowed. Apex callouts are capped at 120 seconds per transaction. In Sageion you import your APIs from cURL or OpenAPI, actions run as the signed-in user against your own APIs, and a slow operation becomes a step that waits for your back end and resumes in the same chat.",
      "Screens from your data. Rich output in Agentforce chat means Custom Lightning Types: an Apex class plus a Lightning Web Component. Sageion builds forms, tables and cards from your API responses with templates, without code.",
      "Inside your product, for every customer. Signing in your own users needs a JSON Web Key setup on the messaging channel, and software partners package agents as Salesforce components installed into Salesforce orgs. Sageion is one script tag in your web app, and each restaurant, outlet group or franchise gets its own app, keys and usage records from one install.",
      "A price you can plan. Agentforce is metered: Flex Credits ($500 per 100,000, with each action 20 credits), or $2 per conversation, plus per-user add-ons from $150 a month, and credits do not roll over. Sageion is a flat monthly price with included AI messages, and top-up packs are kept until used.",
      "Where it runs. Agentforce runs on Salesforce's Hyperforce public cloud, with no self-hosted option offered. Sageion runs in our cloud, or on your servers with an on-prem licence.",
    ],
    together:
      "If your own sales and support teams run on Salesforce, keep Agentforce there. Sageion can run the agents inside the software your restaurant customers use.",
    pickThem:
      "Your business runs on Salesforce, and you want agents on your CRM data and contact centre.",
    pickUs:
      "You build restaurant or hospitality software on your own stack and want agents inside it for every customer, on your APIs, with a predictable price and the option to run on your servers.",
    sources: [
      { label: "Agentforce pricing", href: "https://www.salesforce.com/agentforce/pricing/" },
      { label: "Agentforce org setup (Data 360)", href: "https://developer.salesforce.com/docs/ai/agentforce/guide/org-setup.html" },
      { label: "Agentforce in Enhanced Chat", href: "https://developer.salesforce.com/docs/ai/agentforce/guide/headless-examples-enhanced-chat-agent.html" },
      { label: "Agentforce custom actions (invocable methods)", href: "https://developer.salesforce.com/docs/ai/agentforce/guide/agent-invocablemethod.html" },
      { label: "Securing Agentforce actions", href: "https://developer.salesforce.com/docs/platform/isvforce/guide/secure-agentforce-actions.html" },
      { label: "Apex callout timeouts", href: "https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_callouts_timeouts.htm" },
      { label: "Messaging for web: user verification", href: "https://developer.salesforce.com/docs/service/messaging-web/guide/user-verification.html" },
      { label: "Agentforce custom Lightning types", href: "https://developer.salesforce.com/docs/ai/agentforce/guide/lightning-types.html" },
      { label: "What is Hyperforce", href: "https://www.salesforce.com/platform/what-is-hyperforce/" },
      { label: "Agentforce for ISV partners", href: "https://www.salesforce.com/blog/agentforce-for-isv-partners/" },
    ],
  },
  {
    slug: "kore-ai",
    name: "Kore.ai and Cognigy",
    title: "Sageion vs Kore.ai and Cognigy",
    metaDescription:
      "Kore.ai and Cognigy vs Sageion: enterprise contact-centre platforms, or AI agents inside the restaurant software you sell, with published plans.",
    intro:
      "Kore.ai and Cognigy (now part of NiCE) are capable enterprise conversational AI platforms, strongest in large contact centres and voice. They can wait for outside systems and show rich messages, so the difference is less about features and more about who they are built for. Here it is, using their own documentation.",
    strengths: [
      "Mature voice and contact-centre stacks (Cognigy Voice Gateway, Kore.ai Contact Center AI), with NiCE CXone's large installed base behind Cognigy.",
      "Documented ways to post results back into a live conversation (Cognigy's Inject API, Kore.ai's Webhook node), rich message templates, and signed user tokens in Kore.ai's web SDK.",
      "Deep governance and analytics, large partner networks, and self-hosting and private cloud on Kore.ai's Enterprise plans.",
    ],
    difference: [
      "Price you can see before a sales call. Kore.ai's plan list gives no prices, and Cognigy is quote-only, billed per conversation (its public AWS Marketplace listing starts at $43,080 a year for 60,000 conversations). Sageion publishes its plans and offers a free trial.",
      "Time limits on your APIs. Cognigy's HTTP Request node times out after 15 seconds on shared SaaS (8 seconds on dedicated and on-premises), and Kore.ai's Service node allows at most 60 seconds. In Sageion, a slow operation is a step that waits for your back end, as long as you allow per API.",
      "Your servers. Cognigy's docs say on-premises installations are no longer offered to new customers, and Kore.ai's self-hosted option is on Enterprise plans. Sageion runs on your servers with an on-prem licence as one Docker Compose stack.",
      "Built for the software you sell. Both platforms centre on a company's own contact centre, and neither documents packaging for a software company that serves many brands. Sageion gives each restaurant, outlet group or franchise its own app, keys and usage records from one install, and drops into your web app with one script tag.",
      "Time to first agent. Both run certification programmes for builders, and Kore.ai's trial lasts 14 days, after which apps stop responding. In Sageion your team imports its APIs from cURL or OpenAPI and sets up actions in a dashboard the same day.",
    ],
    together:
      "If your support team runs a Kore.ai or Cognigy contact centre, keep it. Sageion can run the agents inside your product and hand conversations over to people.",
    pickThem:
      "You run a large contact centre, especially with voice, and want an enterprise platform with a big partner network around it.",
    pickUs:
      "You build restaurant or hospitality software and want agents inside it for every customer, priced in the open, and running on your servers if you need.",
    sources: [
      { label: "NiCE closes acquisition of Cognigy", href: "https://www.cognigy.com/news/nice-closes-acquisition-of-cognigy" },
      { label: "Kore.ai Agent Platform FAQ (plans, self-hosting)", href: "https://docs.kore.ai/agent-platform/faq" },
      { label: "Kore.ai Service node", href: "https://docs.kore.ai/ai-for-service/automation/dialogs/node-types/service-node" },
      { label: "Kore.ai trial", href: "https://docs.kore.ai/xo/manage-assistant/plan-and-usage/trial-overview/" },
      { label: "Kore.ai Web SDK security", href: "https://docs.kore.ai/xo/sdk/sdk-security/" },
      { label: "Cognigy billing", href: "https://docs.cognigy.com/ai/administer/billing" },
      { label: "Cognigy on AWS Marketplace", href: "https://aws.amazon.com/marketplace/pp/prodview-6c25zypcl2fro" },
      { label: "Cognigy HTTP Request node", href: "https://docs.cognigy.com/ai/agents/develop/node-reference/service/http-request" },
      { label: "Cognigy installation (on-premises)", href: "https://docs.cognigy.com/ai/administer/installation/about" },
      { label: "Cognigy Inject and Notify", href: "https://docs.cognigy.com/ai/agents/deploy/endpoints/inject-and-notify" },
      { label: "Cognigy Mastery Program", href: "https://www.cognigy.com/product-updates/cognigy-mastery-program" },
    ],
  },
];

// Pages we retired, and where their old addresses now send visitors.
export const RETIRED = {
  temporal: "/compare/build-it-yourself/",
  composio: "/compare/build-it-yourself/",
  sierra: "/compare/",
};

export function getComparison(slug) {
  return COMPARISONS.find((c) => c.slug === slug);
}
