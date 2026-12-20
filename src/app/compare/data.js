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
];

// One page per competitor group.
export const COMPARISONS = [
  {
    slug: "build-it-yourself",
    name: "Building it yourself",
    title: "Sageion vs building it yourself with LLM function calling",
    metaDescription:
      "Why not wire your POS and CRM APIs to an LLM with function calling yourself? What it takes, and when Sageion saves the work.",
    intro:
      "The most common alternative is not another product: it is your own team connecting your APIs to OpenAI, Claude or Gemini with function calling. It is a real option, and for some teams the right one. Here is what it takes to get from a demo to something your customers use every day.",
    strengths: [
      "Full control over every line, every prompt and every model choice.",
      "No new vendor to review, pay or depend on.",
      "A first demo, one tool and one chat box, really can take a few days.",
    ],
    difference: [
      "A demo is one tool call. Production is everything around it: multi-step operations, waiting for a manager's approval and resuming, retries, and knowing what happened when something fails.",
      "Your users need more than a text box: a chat widget inside your app that knows who is signed in, shows forms and tables built from your data, replies in their language and hands over to a person.",
      "You sell to many restaurants and brands. Each needs its own keys, settings and usage records, and many ask to keep guest data on their own servers.",
      "Someone has to keep all of it running and secure as models and APIs change. With Sageion that is our job; your team stays on your product.",
    ],
    together:
      "Sageion calls your existing APIs as they are, so nothing you build now is wasted. Teams often keep their own AI work for internal tools and use Sageion for the customer-facing assistant.",
    pickThem:
      "AI is your core product, you have a team to own the full stack for years, and you need control over every layer.",
    pickUs:
      "AI agents are a feature of your product, not the product, and you want them in your customers' hands this quarter, not after a platform project.",
    sources: [],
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
      "Predictable actions. n8n's AI Agent chooses its tools at run time and the model can fill in tool inputs. In Sageion the AI only picks which of your actions to run; the calls, their inputs and the next step come from your configuration and your APIs' answers.",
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
      "Predictable actions. In a framework the model picks tools and fills in their arguments, and the docs describe catching invalid arguments and letting the model retry. In Sageion the AI only picks which of your actions to run; the calls and their inputs come from your configuration.",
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
];

export function getComparison(slug) {
  return COMPARISONS.find((c) => c.slug === slug);
}
