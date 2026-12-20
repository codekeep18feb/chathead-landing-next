// src/app/compare/data.js
//
// Facts about other products, checked against their own sites and docs in
// December 2026 (CHECKED below). Rules for editing this file:
//   - Say what each product is good at, in their own terms. A CTO will check.
//   - Only "yes" when their official docs say so; "partly" when it needs a
//     paid plan, a special licence or code you write; "no" when it is not
//     what the product does. Link the source.
//   - No prices or numbers we can't link to. Re-check before each big launch:
//     these products change fast (see LAND-11 in TODO.md).

export const CHECKED = "December 2026";

// The jobs a buyer needs done to put AI agents inside their own product.
// Same five jobs as the home page, plus where it runs and industry focus.
export const JOBS = [
  { key: "agent", label: "Agent logic" },
  { key: "apis", label: "Your own APIs as actions" },
  { key: "steps", label: "Multi-step work that waits for approval" },
  { key: "widget", label: "Chat widget your users see" },
  { key: "ui", label: "Forms and tables from your data" },
  { key: "tenants", label: "Ready for all your customers" },
  { key: "onprem", label: "Runs on your own servers" },
  { key: "vertical", label: "Built for restaurants and hospitality" },
];

// Matrix rows. Each cell: [level, short note]. level: yes | partly | no | build
export const MATRIX = [
  {
    name: "Sageion",
    slug: null,
    cells: {
      agent: ["yes", "Picks from the actions you set up"],
      apis: ["yes", "Import from cURL or OpenAPI"],
      steps: ["yes", "Pauses, then resumes on your webhook"],
      widget: ["yes", "Ready-made, knows the signed-in user"],
      ui: ["yes", "Built from your API responses"],
      tenants: ["yes", "App, keys and usage per brand"],
      onprem: ["yes", "Cloud, or on-prem on the Dedicated plan"],
      vertical: ["yes", "Restaurants first, then hospitality"],
    },
  },
  {
    name: "Build it yourself",
    slug: "build-it-yourself",
    cells: {
      agent: ["build", "LLM function calling"],
      apis: ["build", "Write and maintain each tool"],
      steps: ["build", "State, retries, resume"],
      widget: ["build", "Design and build the UI"],
      ui: ["build", "Per screen"],
      tenants: ["build", "Isolation, keys, metering"],
      onprem: ["build", "Your own packaging"],
      vertical: ["build", "Your own know-how"],
    },
  },
  {
    name: "n8n",
    slug: "n8n",
    cells: {
      agent: ["yes", "AI Agent node with tools"],
      apis: ["yes", "HTTP Request node"],
      steps: ["yes", "Wait node; approval buttons not in embedded chat"],
      widget: ["partly", "Embedded chat can't tell which of your users is signed in"],
      ui: ["partly", "Forms open as separate hosted pages"],
      tenants: ["partly", "Per-user credentials: Enterprise, in preview"],
      onprem: ["yes", "Self-host (Sustainable Use License)"],
      vertical: ["no", "General automation"],
    },
  },
  {
    name: "LangGraph and agent frameworks",
    slug: "langgraph",
    cells: {
      agent: ["yes", "Their core strength"],
      apis: ["partly", "You write each tool in code"],
      steps: ["yes", "Interrupts; resuming from your back end is code you write"],
      widget: ["partly", "Agent Chat UI: a Next.js app you adapt and secure"],
      ui: ["partly", "Generative UI: React, on LangSmith"],
      tenants: ["build", "Auth and access handlers you write"],
      onprem: ["yes", "Library: yes. Hosted server: Enterprise licence"],
      vertical: ["no", "General purpose"],
    },
  },
  {
    name: "Temporal and Inngest",
    slug: "temporal",
    cells: {
      agent: ["partly", "Agent loop in code (OpenAI Agents SDK, AgentKit)"],
      apis: ["partly", "You write each call as an activity or step"],
      steps: ["yes", "Durable execution is their core; approvals are code you write"],
      widget: ["no", "Back-end only"],
      ui: ["no", "Back-end only"],
      tenants: ["build", "A pattern you build (task queues, fairness keys)"],
      onprem: ["yes", "Self-host: you run the server and databases"],
      vertical: ["no", "General purpose"],
    },
  },
  {
    name: "Composio, Pipedream, Paragon, Zapier",
    slug: "composio",
    cells: {
      agent: ["no", "You bring the agent"],
      apis: ["partly", "Your own API: code (experimental) or your own MCP server"],
      steps: ["no", "No wait, resume or approval steps"],
      widget: ["no", "Not their focus"],
      ui: ["no", "Not their focus"],
      tenants: ["yes", "Per-user connected accounts"],
      onprem: ["partly", "Enterprise plans only"],
      vertical: ["no", "Horizontal"],
    },
  },
  {
    name: "CopilotKit and OpenAI ChatKit",
    slug: "copilotkit",
    cells: {
      agent: ["partly", "Built-in agent, or bring your own; you host the runtime"],
      apis: ["partly", "Tools defined in code"],
      steps: ["partly", "Approval UI; long waits depend on your agent back end"],
      widget: ["yes", "Their core strength (React, Vue, Angular)"],
      ui: ["partly", "Components you write in code"],
      tenants: ["build", "Auth and tenant routing you write"],
      onprem: ["yes", "MIT framework; Intelligence offline on Annual plan"],
      vertical: ["no", "General purpose"],
    },
  },
  {
    name: "Microsoft Copilot Studio and Google Dialogflow CX",
    slug: "copilot-studio",
    cells: {
      agent: ["yes", "Generative agents and classic flows"],
      apis: ["partly", "REST API tool in preview; Dialogflow webhooks up to 30 s"],
      steps: ["partly", "Late replies fully supported in Teams only"],
      widget: ["partly", "Web chat; token server and sign-in are extra setup"],
      ui: ["partly", "Adaptive Cards; custom payloads you render"],
      tenants: ["build", "Per end customer not documented"],
      onprem: ["no", "Cloud only (no documented self-host)"],
      vertical: ["no", "General purpose"],
    },
  },
  {
    name: "Intercom Fin, Zendesk AI agents and Ada",
    slug: "intercom-fin",
    cells: {
      agent: ["yes", "Support-focused AI agents"],
      apis: ["partly", "API calls with short timeouts (Zendesk 9–10 s, Fin 30 s)"],
      steps: ["partly", "Fin waits for webhooks inside Procedures; others not documented"],
      widget: ["yes", "Their own messenger, with user sign-in"],
      ui: ["partly", "Limited cards and carousels"],
      tenants: ["no", "Built for one company's own support"],
      onprem: ["no", "No self-hosted option documented"],
      vertical: ["no", "Customer support, any industry"],
    },
  },
  {
    name: "Voiceflow and Botpress",
    slug: "voiceflow",
    cells: {
      agent: ["yes", "Visual builders with LLM steps"],
      apis: ["partly", "Voiceflow API steps (20 s default); Botpress API calls in code"],
      steps: ["partly", "No documented resume of the same chat on your callback"],
      widget: ["yes", "Web chat widgets"],
      ui: ["partly", "Custom forms and cards need JavaScript"],
      tenants: ["partly", "Agency workspaces; per-customer keys and usage not documented"],
      onprem: ["partly", "Voiceflow private cloud on Enterprise; Botpress self-host ended"],
      vertical: ["no", "General purpose"],
    },
  },
  {
    name: "Sierra",
    slug: "sierra",
    cells: {
      agent: ["yes", "Agent Studio and Agent SDK"],
      apis: ["yes", "Connects to your systems, often with Sierra's engineers"],
      steps: ["partly", "Not publicly documented"],
      widget: ["yes", "Chat, voice, SMS, WhatsApp, email"],
      ui: ["partly", "Not publicly documented"],
      tenants: ["no", "Each brand buys its own agent"],
      onprem: ["no", "Hosted on AWS; no self-host documented"],
      vertical: ["partly", "Consumer brands, including hospitality"],
    },
  },
  {
    name: "Vercel AI SDK",
    slug: "vercel-ai-sdk",
    cells: {
      agent: ["build", "Agent loop in TypeScript code"],
      apis: ["build", "Tools written in code"],
      steps: ["partly", "Durable waits through a separate Workflow product"],
      widget: ["build", "Framework hooks; no script-tag widget"],
      ui: ["build", "Components you write; RSC generative UI experimental"],
      tenants: ["build", "Yours to build"],
      onprem: ["yes", "Open-source library, runs anywhere"],
      vertical: ["no", "General purpose"],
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
      "Why not wire your POS and CRM APIs to OpenAI, Claude or Gemini with function calling yourself? What the providers' own docs say you must build, and when Sageion saves the work.",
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
      "Then the product around it. Your customers need a widget inside your app that knows who is signed in, forms and tables built from your data, replies in the guest's language and handover to a person, and you need an app, keys and usage records for every brand you serve, in the cloud or on their servers. That is Sageion out of the box.",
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
      { label: "Gartner: over 40% of agentic AI projects cancelled by 2027 (prediction)", href: "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027" },
    ],
  },
  {
    slug: "n8n",
    name: "n8n",
    title: "Sageion vs n8n",
    metaDescription:
      "n8n vs Sageion for AI agents inside a restaurant or hospitality software product: the embedded chat, approvals, waiting operations, forms and per-customer setup.",
    intro:
      "n8n is an excellent workflow automation tool, with AI agents, hundreds of integrations and a strong self-hosting story. It was built for automating work. Sageion was built for one job: an AI assistant inside the product you sell, used by all of your customers. Here is where that difference shows, using n8n's own documentation.",
    strengths: [
      "A mature visual workflow editor with a large library of integrations.",
      "An AI Agent node with tools, and review of AI tool calls by a person through Slack, Teams, email and other channels.",
      "A Wait node that pauses a workflow and resumes it on a webhook, a form or a timer.",
      "Hosted or embedded chat with streaming and memory, hosted form pages, and self-hosting with a big community.",
    ],
    difference: [
      "Who is asking. n8n's embedded chat can be open, behind one shared login, or behind n8n accounts; it has no way to know which of your users is signed in. Sageion's widget runs as your signed-in user, so every answer and action is about their restaurant, their orders and their permissions.",
      "Approvals in the conversation. n8n's Chat node, which provides approval buttons and \"send and wait\", is not supported when the chat is embedded. In Sageion, the step waits and the user sees the result in the same chat, inside your app.",
      "Results that arrive later. n8n documents no way to push a delayed result into an open chat. On n8n Cloud, a webhook that does not answer within 100 seconds fails, and n8n's advice is to poll. In Sageion, any API step can be marked async: the chat shows progress, your backend calls back with resumeChain (or finishChain to end early down a chosen branch), and the conversation carries on. You set how long each step may wait.",
      "Screens inside the chat. n8n forms open as separate hosted pages and can only be pre-filled through the URL. Sageion shows forms, tables, cards and buttons inside the conversation, built and pre-filled from your API responses.",
      "Predictable actions. n8n's AI Agent chooses its tools at run time and the model can fill in tool inputs. In Sageion the AI picks one of the actions you set up and fills only the fields you defined; the API call itself (address, method, authentication) and the next step come from your configuration and your APIs' answers.",
      "Every customer set up. Sageion gives each brand, outlet group or franchise its own app, keys and usage records, and replies in each guest's language. In n8n, per-user credentials are Enterprise only, in preview and not recommended for production, and the embedded chat widget's interface is English only.",
    ],
    together:
      "Many teams use n8n for internal automations (reports, back-office syncs) and Sageion for the assistant their customers see. n8n can even sit behind one of your APIs, and Sageion calls it like any other action.",
    pickThem:
      "You want to automate your own team's work across many SaaS tools, and a visual workflow editor is what your team wants to work in.",
    pickUs:
      "You want AI agents inside the software you sell to restaurants or hotels: one assistant that knows each signed-in user, runs your operations, waits for approvals in the chat and shows real screens, for every customer.",
    sources: [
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
      "The assistant your users see. LangChain's Agent Chat UI is a Next.js app you clone, adapt and secure (its default setup does not authenticate callers), and generative UI needs React components deployed through LangSmith. Sageion's widget drops into any web app with a script tag, already shows forms, tables and buttons built from your data, replies in the guest's language and hands over to a person.",
      "Who is signed in. In LangGraph you write authentication and access handlers so each end user sees only their own data, and they work only on the hosted Agent Server. Sageion runs as your signed-in user from the start, with an app, keys and usage records for each brand or franchise.",
      "Predictable actions. In a framework the model picks tools and fills in their arguments, and the docs describe catching invalid arguments and letting the model retry. In Sageion the AI picks one of the actions you set up and fills only the fields you defined; the API call itself (address, method, authentication) and the next step come from your configuration and your APIs' answers.",
      "Hosting. Self-hosting LangSmith's Agent Server needs an Enterprise plan and licence key, Postgres and Redis. Sageion runs in our cloud, or on your servers on the Dedicated plan, as one Docker Compose stack.",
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
    slug: "temporal",
    name: "Temporal and Inngest",
    title: "Sageion vs Temporal and Inngest",
    metaDescription:
      "Temporal and Inngest vs Sageion for AI agents inside restaurant and hospitality software: durable workflow engines you code and run, or a ready assistant on your APIs.",
    intro:
      "Temporal and Inngest make long-running code reliable: it survives crashes, retries and waits for events. If your question is how to run durable workflows in code, they are among the best answers. An AI assistant inside the product you sell needs durability and several layers on top of it. Here is the difference, using their own documentation.",
    strengths: [
      "Temporal: proven durable execution at very large scale, an MIT-licensed server, SDKs in many languages, timers that can wait for years, and Temporal Cloud with up to 24/7 support.",
      "Temporal: strong isolation with namespaces, plus fairness keys and per-key rate limits, and an OpenAI Agents SDK integration (generally available for Python).",
      "Inngest: fast for TypeScript and serverless teams, with steps, sleeps and waiting for events built in, AgentKit for agents, self-hosting and a generous free tier.",
    ],
    difference: [
      "Code versus configuration. In Temporal every workflow is code that must be deterministic so it can be replayed, every API call is an activity you write, and changing a workflow that is already running needs versioning or patching. In Sageion you import your APIs from cURL or OpenAPI and chain them in a dashboard, branching on each API's answer.",
      "Approvals and callbacks. Both can wait, but the approval is code you write: signal or update handlers in Temporal, an event you send for Inngest's waitForEvent, plus your own UI that sends it. In Sageion, any step can be marked async: your back end calls back with resumeChain or finishChain, and the user sees the result in the same chat.",
      "No user-facing layer. Temporal's agent integration runs the agent loop inside a workflow and calls the model as an activity; it provides no intent detection, chat widget or end-user screens. Sageion includes the language understanding and a widget that knows the signed-in user, shows forms and tables from your data, replies in the guest's language and hands over to a person.",
      "Every customer set up. Temporal's multi-tenant guide is a pattern you build (task queues or fairness keys, routing, onboarding, per-tenant limits and monitoring), and one namespace per tenant suits only a few dozen tenants. Sageion gives each brand, outlet group or franchise its own app, keys and usage records.",
      "What you run. Self-hosting Temporal means running the server, its database, separate visibility storage and your workers, with careful upgrades of server and schema. Inngest's server is under the SSPL, not an open-source licence, and self-hosted installs get no guaranteed support. Sageion runs in our cloud, or on your servers on the Dedicated plan as one Docker Compose stack.",
      "Cost and limits you design around. Temporal Cloud bills per action plus storage, and Inngest bills per execution, counting every step of a run. Both have fixed limits on history, payload size and messages that your workflow design has to respect.",
    ],
    together:
      "If parts of your back end already run on Temporal or Inngest, keep them: Sageion calls your APIs, and your workflows can report back with resumeChain when they finish, so the result appears in the guest's chat.",
    pickThem:
      "You need durable, code-first workflows across your whole back end, with or without AI, and engineers to write and run them.",
    pickUs:
      "You need an AI assistant in your product whose operations can wait and resume, without building the engine, the AI layer, the per-customer setup and the UI yourself.",
    sources: [
      { label: "Temporal workflow definition (determinism, versioning)", href: "https://docs.temporal.io/workflow-definition" },
      { label: "Temporal message passing (signals, updates)", href: "https://docs.temporal.io/encyclopedia/workflow-message-passing" },
      { label: "Temporal + OpenAI Agents SDK", href: "https://docs.temporal.io/develop/python/integrations/openai-agents" },
      { label: "Temporal multi-tenant patterns", href: "https://docs.temporal.io/production-deployment/multi-tenant-patterns" },
      { label: "Temporal self-hosted guide", href: "https://docs.temporal.io/self-hosted-guide" },
      { label: "Temporal Cloud limits", href: "https://docs.temporal.io/cloud/limits" },
      { label: "Temporal pricing", href: "https://temporal.io/pricing" },
      { label: "Inngest pricing", href: "https://www.inngest.com/pricing" },
      { label: "Inngest usage limits", href: "https://www.inngest.com/docs/usage-limits/inngest" },
      { label: "Inngest self-hosting", href: "https://www.inngest.com/docs/self-hosting" },
      { label: "AgentKit human-in-the-loop", href: "https://agentkit.inngest.com/advanced-patterns/human-in-the-loop" },
    ],
  },
  {
    slug: "composio",
    name: "Composio, Pipedream, Paragon and Zapier",
    title: "Sageion vs Composio, Pipedream, Paragon and Zapier",
    metaDescription:
      "Composio and other tool platforms vs Sageion: connecting agents to other companies' apps, or AI agents built on your own product's APIs with UI and approvals.",
    intro:
      "Composio, Pipedream Connect, Paragon and Zapier connect AI agents to other companies' apps, such as Slack, Gmail, Salesforce or HubSpot, and manage each user's sign-in to them. They do that well. Your restaurant customers mainly need your own features (orders, stock, reservations, purchase orders) to work through AI. That is a different job, and it is Sageion's. Here is the difference, using Composio's own documentation.",
    strengths: [
      "Composio: a very large catalogue of ready-made toolkits with managed OAuth and token storage, usable from any agent framework or MCP client.",
      "Composio: triggers with signed webhooks and retries, optional Zero Data Retention, and SOC 2 Type II and ISO 27001 (per its pricing page).",
      "Pipedream Connect and Paragon: managed sign-in to thousands of APIs, and embedded account-connection screens. Zapier: Zapier MCP and Agents across thousands of apps.",
    ],
    difference: [
      "Your own API. In Composio, adding your own API means writing a tool in code through a feature its docs label experimental, or hosting your own MCP server and registering it. Sageion is built around your APIs: import them from cURL or OpenAPI, keep your own authentication headers, and set them up in a dashboard.",
      "The agent and the screens. Composio supplies tools; its docs say to pass them to your agent or LLM framework, so you still build the agent, the prompts and the chat. Sageion includes the agent logic and the widget your users see, with forms, tables and buttons built from your data, languages and handover to a person.",
      "Operations that take more than one call. Composio documents no multi-step workflows, waits, resumes or approvals; triggers deliver an event to a public webhook and you write the handler. Sageion chains your API calls, branches on each answer, waits for approvals or your back end, and resumes in the same chat.",
      "Data. Unless Zero Data Retention is on (a paid option, per project, from the day it is switched on), Composio keeps each tool call's inputs and outputs in its logs for up to a year. Sageion does not store API request or response bodies unless you turn capture on for that API.",
      "Where it runs. Composio's bring-your-own-cloud, VPC and self-hosting are Enterprise-only; otherwise every call goes through Composio's cloud. Paragon's on-premise option is also Enterprise-only. Sageion runs in our cloud, or entirely on your servers on the Dedicated plan.",
      "Stability. Composio's v1 and v2 APIs were switched off in December 2025 after a rename of its core concepts. Pipedream's own docs say its Workflows product is being retired, and Zapier has announced that Zapier Chatbots stops working on 15 March 2027.",
    ],
    together:
      "They complement each other. If your assistant also needs to post to Slack or update a CRM your customers use, a connector platform can sit behind one of your APIs, and Sageion calls that API as an action.",
    pickThem:
      "Your agent mainly needs to act in many third-party apps on behalf of each user, and you are building the agent and its UI yourself.",
    pickUs:
      "Your agent mainly needs to run your own product's operations for your customers, with real screens, approvals and per-customer setup, ready-made.",
    sources: [
      { label: "Composio custom tools and toolkits", href: "https://docs.composio.dev/docs/extending-sessions/custom-tools-and-toolkits.md" },
      { label: "Composio remote custom toolkits (MCP)", href: "https://docs.composio.dev/reference/api-reference/toolkits/postCustomToolkits.md" },
      { label: "Composio triggers", href: "https://docs.composio.dev/docs/triggers.md" },
      { label: "Composio data retention", href: "https://docs.composio.dev/docs/security/data-retention" },
      { label: "Composio pricing", href: "https://composio.dev/pricing" },
      { label: "Composio SDK migration (v3)", href: "https://docs.composio.dev/docs/migration-guide/new-sdk" },
      { label: "Pipedream Workflows", href: "https://pipedream.com/docs/workflows" },
      { label: "Workday to acquire Pipedream", href: "https://newsroom.workday.com/2025-11-19-Workday-Signs-Definitive-Agreement-to-Acquire-Pipedream" },
      { label: "Paragon on-premise (Enterprise)", href: "https://docs.useparagon.com/on-premise/hosting-paragon-on-premise" },
      { label: "Zapier Chatbots shutdown", href: "https://help.zapier.com/hc/en-us/articles/50639840256013" },
    ],
  },
  {
    slug: "copilotkit",
    name: "CopilotKit and OpenAI ChatKit",
    title: "Sageion vs CopilotKit and OpenAI ChatKit",
    metaDescription:
      "CopilotKit and OpenAI ChatKit vs Sageion for AI agents inside restaurant and hospitality software: toolkits you build with, or a finished assistant on your APIs.",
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
      "Who is signed in, for every customer. In CopilotKit you pass a token, verify it in the runtime and route tenants yourself; its docs say identifying the user is not an authentication gate. Sageion's widget runs as your signed-in user and gives each brand or franchise its own app, keys and usage records. It also replies in the guest's language and hands over to a person, which we did not find built into either toolkit.",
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
    slug: "copilot-studio",
    name: "Microsoft Copilot Studio and Google Dialogflow CX",
    title: "Sageion vs Microsoft Copilot Studio and Google Dialogflow CX",
    metaDescription:
      "Copilot Studio and Dialogflow CX (Conversational Agents) vs Sageion for AI agents inside restaurant and hospitality software: time limits, sign-in, handover and embedding.",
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
      "Handing over to a person. Copilot Studio's built-in handover is to Dynamics 365; elsewhere it needs custom code. Dialogflow only signals a handover and your system does the transfer. Sageion hands over to a person in the same widget.",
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
      "Customer-service AI agents vs Sageion: per-resolution pricing, API timeouts and support-desk focus, or AI agents that run operations inside the software you sell.",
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
      "Where data lives. Intercom hosts in the US by default, with EU or Australian hosting only for contract customers on a new workspace, and none of the three documents a self-hosted option. Sageion runs in our cloud, or on your servers on the Dedicated plan.",
    ],
    together:
      "Keep your support desk. Sageion can hand a conversation to a person, and many teams run Fin, Zendesk or Ada for support questions while Sageion runs the operations inside their product.",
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
      "Voiceflow and Botpress vs Sageion for AI agents inside restaurant and hospitality software: resuming on your back end, signed-in users, in-chat forms and per-customer setup.",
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
      "Every customer, every server. Neither documents per-customer keys and usage for a software company's own customers. Botpress has ended self-hosting for new deployments, and Voiceflow's private cloud is Enterprise-only. Sageion gives each brand its own app, keys and usage records and runs on your servers on the Dedicated plan.",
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
    slug: "sierra",
    name: "Sierra",
    title: "Sageion vs Sierra",
    metaDescription:
      "Sierra vs Sageion: enterprise customer-experience agents for one brand, or AI agents inside the software you sell to many restaurants, with published plans and on-prem.",
    intro:
      "Sierra is one of the best-funded AI agent companies, building customer-experience agents for large consumer brands, often with its own engineers alongside the customer's team. Sageion serves a different buyer: the software company that wants agents inside the product it sells to many restaurants. Here is the difference, using Sierra's own pages.",
    strengths: [
      "A serious enterprise customer base (including Hyatt, Gap, Singapore Airlines and Wayfair) and very large funding, so big buyers see it as a safe choice.",
      "One agent across chat, voice, SMS, WhatsApp, email and ChatGPT, built without code in Agent Studio or in code with the Agent SDK, with hands-on agent engineers.",
      "Release discipline (snapshots, regression tests, A/B tests) and a broad set of certifications, including SOC 2, ISO 27001 and HIPAA. It also serves hospitality: Woodside Collection's hotels use a Sierra agent to book restaurant tables.",
    ],
    difference: [
      "Who it is built for. Sierra sells to a brand for that brand's own customers. We found no Sierra programme for software companies that put agents inside their product for many customers. Sageion is built for exactly that: each restaurant, outlet group or franchise on your software gets its own app, keys and usage records from one install.",
      "How you buy and build. Sierra is sales-led, with agent engineers who design and build agents with you, and we found no public sign-up. Sageion publishes its plans, offers a free trial, and lets your team import its APIs and set up actions in a dashboard the same day.",
      "Price you can plan. Sierra uses outcome-based pricing (and consumption pricing for some conversations) and publishes no prices. Sageion is a flat monthly price with included AI messages.",
      "Where it runs. Sierra hosts its platform on AWS, and we found no self-hosted option. Sageion runs in our cloud, or on your servers on the Dedicated plan, so guest and payment data can stay with you.",
      "Operations and screens, documented. Sageion's async steps that wait for your back end and resume in the same chat, and forms and tables built from your API responses, are documented in our docs. Sierra does not publicly document these in detail.",
    ],
    together:
      "A large hotel or restaurant brand might use Sierra for its own guests. The software that brand runs on can use Sageion to give every one of its customers agents inside the product.",
    pickThem:
      "You are a large consumer brand that wants a hands-on partner to build customer-experience agents across every channel.",
    pickUs:
      "You build restaurant or hospitality software and want agents inside it for all your customers, self-serve, with published plans and the option to run on your servers.",
    sources: [
      { label: "Sierra", href: "https://sierra.ai/" },
      { label: "Sierra: agent engineers", href: "https://sierra.ai/blog/meet-the-ai-agent-engineer" },
      { label: "Sierra: outcome-based pricing", href: "https://sierra.ai/blog/outcome-based-pricing-for-ai-agents" },
      { label: "Sierra Agent SDK", href: "https://sierra.ai/product/agent-sdk" },
      { label: "Sierra: Woodside Collection", href: "https://sierra.ai/customers/woodside-collection" },
      { label: "Sierra: travel and hospitality", href: "https://sierra.ai/industries/travel-transportation-hospitality" },
    ],
  },
  {
    slug: "vercel-ai-sdk",
    name: "Vercel AI SDK",
    title: "Sageion vs Vercel AI SDK",
    metaDescription:
      "Vercel AI SDK vs Sageion for AI agents inside restaurant and hospitality software: a TypeScript toolkit you build with, or a finished agent platform with a widget, async steps and per-customer setup.",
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
      "The product around it. Multilingual replies, handover to a person, and an app, keys and usage records for each restaurant you serve are not in the SDK. In Sageion they are built in.",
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
];

export function getComparison(slug) {
  return COMPARISONS.find((c) => c.slug === slug);
}
