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
      apis: ["partly", "You write the tools in code"],
      steps: ["yes", "Persistence and interrupts"],
      widget: ["partly", "Starter kits (Agent Chat UI)"],
      ui: ["partly", "Generative UI you code in React"],
      tenants: ["build", "You build it"],
      onprem: ["yes", "Open source"],
      vertical: ["no", "General purpose"],
    },
  },
  {
    name: "Temporal and Inngest",
    slug: "temporal",
    cells: {
      agent: ["partly", "Integrations (OpenAI Agents SDK, AgentKit)"],
      apis: ["partly", "You write the activities or steps"],
      steps: ["yes", "Durable execution is their core"],
      widget: ["no", "Back-end only"],
      ui: ["no", "Back-end only"],
      tenants: ["build", "You build it"],
      onprem: ["yes", "Self-host"],
      vertical: ["no", "General purpose"],
    },
  },
  {
    name: "Composio, Pipedream, Paragon, Zapier",
    slug: "composio",
    cells: {
      agent: ["no", "You bring the agent"],
      apis: ["partly", "Focus is third-party apps"],
      steps: ["partly", "Varies by product"],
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
      agent: ["partly", "Usually you bring the agent back end"],
      apis: ["partly", "You code the actions"],
      steps: ["partly", "Approval UI; durability from your back end"],
      widget: ["yes", "Their core strength"],
      ui: ["yes", "Generative UI components you build"],
      tenants: ["build", "You build it"],
      onprem: ["yes", "Open source front-end kits"],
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
      "Agent frameworks vs Sageion for restaurant and hospitality software: what you still build with a framework, and what Sageion provides ready-made.",
    intro:
      "LangGraph, CrewAI, the OpenAI Agents SDK and Google's Agent Development Kit are frameworks for writing agents in code. They are very good at it. Sageion starts one step later: from your existing APIs to a working assistant in your customers' hands.",
    strengths: [
      "LangGraph (MIT): stateful agents that persist and resume where they left off, with interrupts for human approval. Hosted as LangSmith Deployment.",
      "CrewAI (MIT): teams of agents with roles and tasks.",
      "OpenAI Agents SDK (MIT) and Google ADK (Apache 2.0): lightweight ways to build single and multi-agent systems.",
      "Full flexibility: any model, any logic, any tool you can code.",
    ],
    difference: [
      "With a framework your team writes and maintains the agent, each API tool, the hosting and the operations. In Sageion you set up actions from your APIs in a dashboard, including importing them from cURL or OpenAPI.",
      "The frameworks offer developer starter kits for UI. Sageion ships the finished chat widget for your users, with signed-in users, forms and tables from your data, languages and handover to a person.",
      "Multi-tenancy (an app, keys and usage per brand) and on-prem packaging are built in, not something you design.",
      "In Sageion the model only picks the action; prices, stock and statuses always come from your APIs.",
    ],
    together:
      "If you already have agent logic in a framework, it can sit behind your own API, and Sageion can call that API like any other action and give it a user-facing widget.",
    pickThem:
      "You are building a novel agent where the reasoning itself is the product, and you have engineers to own it.",
    pickUs:
      "Your actions already exist as APIs and you need them working for your customers, reliably, with UI, without becoming an AI platform team.",
    sources: [
      { label: "LangGraph on GitHub", href: "https://github.com/langchain-ai/langgraph" },
      { label: "LangSmith Deployment (renamed from LangGraph Platform)", href: "https://changelog.langchain.com/announcements/ann_NXVDQVGqbwBqW" },
      { label: "CrewAI on GitHub", href: "https://github.com/crewAIInc/crewAI" },
      { label: "OpenAI Agents SDK", href: "https://github.com/openai/openai-agents-python" },
      { label: "Google ADK docs", href: "https://google.github.io/adk-docs/" },
    ],
  },
  {
    slug: "temporal",
    name: "Temporal and Inngest",
    title: "Sageion vs Temporal and Inngest",
    metaDescription:
      "Durable execution engines vs Sageion: where Temporal and Inngest shine, and what an AI assistant inside your product needs beyond them.",
    intro:
      "Temporal and Inngest make long-running code reliable: it survives crashes, retries and waits for events. If your question is how to run durable workflows in code, they are among the best answers. An AI assistant in your product needs that, and several other layers.",
    strengths: [
      "Temporal: durable execution, open source (MIT) with Temporal Cloud, SDKs for Go, Java, Python, TypeScript, .NET, Ruby, PHP and Rust, and an OpenAI Agents SDK integration.",
      "Inngest: durable steps, waiting for events, AgentKit for agents, and self-hosting.",
      "Battle-tested at very large scale.",
    ],
    difference: [
      "They are engines for code your team writes. Sageion is configured from a dashboard: your APIs become actions, and an operation can pause for an approval and resume on your webhook without you writing workflow code.",
      "They are back-end only. Sageion includes the language understanding and the chat widget your users see, with forms and tables built from your data.",
      "Multi-tenancy for your customers, on-prem packaging and restaurant-specific setup come built in.",
    ],
    together:
      "If parts of your back end already run on Temporal or Inngest, keep them: Sageion calls your APIs, and your workflows can report back to Sageion when they finish.",
    pickThem:
      "You need durable, code-first workflows across your whole back end, with or without AI.",
    pickUs:
      "You need an AI assistant in your product whose operations can wait and resume, without building the engine, the AI layer and the UI yourself.",
    sources: [
      { label: "Temporal SDKs", href: "https://docs.temporal.io/encyclopedia/temporal-sdks" },
      { label: "Temporal + OpenAI Agents SDK", href: "https://docs.temporal.io/develop/python/integrations/openai-agents" },
      { label: "Inngest wait for event", href: "https://www.inngest.com/docs/features/inngest-functions/steps-workflows/wait-for-event" },
      { label: "Inngest self-hosting", href: "https://www.inngest.com/docs/self-hosting" },
    ],
  },
  {
    slug: "composio",
    name: "Composio, Pipedream, Paragon and Zapier",
    title: "Sageion vs Composio, Pipedream, Paragon and Zapier",
    metaDescription:
      "Tool and integration platforms for AI agents vs Sageion: third-party app connections vs AI agents built on your own product's APIs.",
    intro:
      "Composio, Pipedream Connect, Paragon and Zapier connect AI agents to other companies' apps, such as Slack, Google, Salesforce or HubSpot, and manage each user's sign-in to them. That is a hard problem and they solve it well. Sageion solves a different one: AI agents built on your own product's APIs.",
    strengths: [
      "Composio: tools and managed sign-in for agents, over 2,000 apps, MCP support.",
      "Pipedream Connect: managed sign-in, thousands of APIs and MCP. Workday announced it is acquiring Pipedream (November 2025).",
      "Paragon: ActionKit actions for agents and an embedded Connect Portal for your users' accounts.",
      "Zapier: Zapier MCP and Zapier Agents across thousands of apps.",
    ],
    difference: [
      "Their focus is other companies' apps. Your restaurant customers mainly need your own features (orders, stock, reservations, purchase orders) to work through AI. That is Sageion's focus.",
      "They give an agent tools; you still bring the agent and build the user experience. Sageion includes the agent logic, multi-step operations with approvals and the chat widget with forms and tables.",
      "Sageion can run the whole platform on your own servers (Dedicated plan, signed licence), so guest and payment data can stay with you.",
      "Note: Zapier has announced that Zapier Chatbots and Zapier Forms (formerly Interfaces) shut down on 15 March 2027.",
    ],
    together:
      "They complement each other. If your assistant also needs to post to Slack or update a CRM your customers use, a connector platform can sit behind one of your APIs, and Sageion calls that API as an action.",
    pickThem:
      "Your agent mainly needs to act in many third-party apps on behalf of each user.",
    pickUs:
      "Your agent mainly needs to run your own product's operations for your customers, with screens and approvals.",
    sources: [
      { label: "Composio managed authentication", href: "https://docs.composio.dev/docs/managed-authentication" },
      { label: "Pipedream Connect", href: "https://pipedream.com/docs/connect" },
      { label: "Workday to acquire Pipedream", href: "https://newsroom.workday.com/2025-11-19-Workday-Signs-Definitive-Agreement-to-Acquire-Pipedream" },
      { label: "Paragon ActionKit", href: "https://www.useparagon.com/product/actionkit" },
      { label: "Zapier MCP", href: "https://zapier.com/mcp" },
      { label: "Zapier Chatbots (shutdown notice)", href: "https://zapier.com/ai/chatbot" },
    ],
  },
  {
    slug: "copilotkit",
    name: "CopilotKit and OpenAI ChatKit",
    title: "Sageion vs CopilotKit and OpenAI ChatKit",
    metaDescription:
      "In-app copilot UI kits vs Sageion: front-end components you build with, or a full AI assistant from your APIs to your users' screens.",
    intro:
      "CopilotKit and OpenAI's ChatKit are the closest in shape to Sageion: they put an AI assistant inside your app. They are front-end kits, and very good ones. Sageion covers the front end and everything behind it.",
    strengths: [
      "CopilotKit (MIT): React components and hooks for in-app copilots, generative UI, human-in-the-loop, and the AG-UI protocol it created. Commercial Copilot Cloud.",
      "OpenAI ChatKit (Apache 2.0): an embeddable chat UI for agents built with OpenAI's tools.",
      "Great developer experience for teams building in React.",
    ],
    difference: [
      "With these kits your team still builds the agent back end (often with LangGraph or CrewAI), each API action, approvals that survive hours of waiting, and multi-tenancy. Sageion provides all of that.",
      "Sageion's widget works in any web app through a script tag and knows your signed-in user, replies in the guest's language and hands over to a person.",
      "Screens come from configuration and your API responses, so adding one does not mean a front-end release.",
      "Note: OpenAI shut down its hosted Agent Builder on 30 November 2026; ChatKit apps now need their own server.",
    ],
    together:
      "If your product is a React app and you want a fully custom design, a UI kit can be the front end for agents whose actions run through your APIs. For most teams, Sageion's widget removes that work.",
    pickThem:
      "You have front-end and agent engineers and want to design every pixel and every agent step yourself.",
    pickUs:
      "You want a working assistant inside your product from your existing APIs, with your engineers on your product rather than on AI plumbing.",
    sources: [
      { label: "CopilotKit docs", href: "https://docs.copilotkit.ai" },
      { label: "OpenAI ChatKit", href: "https://developers.openai.com/api/docs/guides/chatkit" },
      { label: "OpenAI Agent Builder shutdown", href: "https://developers.openai.com/api/docs/guides/agent-builder.md" },
    ],
  },
];

export function getComparison(slug) {
  return COMPARISONS.find((c) => c.slug === slug);
}
