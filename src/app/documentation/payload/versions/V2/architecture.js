// The whole system told through one order. Facts are from the code: widget -> real-time server ->
// Query (intent) -> autoBot (token, API call, pause, screens). Keep it short.
export const architecture = [
  {
    tag_type: "h2",
    text: "How Sageion Works: One Order, Start to Finish",
    summary: "The whole system in one short story.",
    selector_uid: "v2_architecture",
  },
  {
    tag_type: "p",
    text: "It's 6 pm. The kitchen is running out of rice. Maya, the head chef, opens **your** app and types: **\"Order 8 kg of rice.\"** Here is everything that happens next.",
  },
  {
    tag_type: "flow",
    label: "The path of Maya's message",
    items: [
      { label: "Your app", yours: true },
      { label: "Chat widget" },
      { label: "Real-time server" },
      { label: "AI: which skill?" },
      { label: "Runtime" },
      { label: "Your API", yours: true },
      { label: "A screen in the chat" },
    ],
  },
  {
    tag_type: "steps",
    items: [
      {
        title: "The widget knows it's Maya",
        content: [{ tag_type: "p", text: "Your page tells the widget who is signed in, and your server signs her ID. Ask us to require that signature, and an ID nobody signed is refused. Sageion has no passwords and no user list to copy." }],
      },
      {
        title: "The AI chooses. It doesn't improvise.",
        content: [{ tag_type: "p", text: "It matches her words to one of the **skills** you set up, here \"Create purchase order\", and fills in what she said: rice, 8 kg. The supplier is missing, so a form asks for it. If no skill fits, no action runs." }],
      },
      {
        title: "The runtime calls your API as Maya",
        content: [{ tag_type: "p", text: "It gets Maya's token from your login server and sends the request you configured. Your API sees Maya, not a shared robot account, so **your permissions still decide** what she may do." }],
      },
      {
        title: "The order needs a manager, so everything waits",
        content: [{ tag_type: "p", text: "The **chain** pauses and its place is saved. An hour later Raj approves in your app, your back end calls [[resumeChain()]], and the chain carries on from that exact step." }],
      },
      {
        title: "Maya sees the result, not a paragraph",
        content: [{ tag_type: "p", text: "The same chat shows a screen you designed: order number, quantity, status. Those values come from your API's answer, not from the AI. A button on it can start the next skill." }],
      },
    ],
  },
  {
    tag_type: "h3",
    text: "Who does what",
    selector_uid: "v2_architecture_parts",
  },
  {
    tag_type: "table",
    headers: ["Part", "Its one job", "Where you meet it"],
    rows: [
      ["**Your back end**", "Users, data, rules and permissions. It stays the boss.", "Your code"],
      ["**Widget**", "The chat your users see, in one script tag.", "Client Integration"],
      ["**Real-time server**", "Carries messages and live results, including late ones.", "Nothing to set up"],
      ["**AI service**", "Understands the request, picks the skill and answers questions from your documents.", "Skills and Knowledge Base"],
      ["**Runtime**", "Gets the user's token, calls APIs, runs chains, waits and resumes.", "API Configs and Chains"],
      ["**Connectors**", "Reach outside tools such as Slack or Google Drive during a chain.", "Connectors"],
      ["**Admin panel**", "Where you set all of this up, test it and see every run.", "admin.sageion.com, or your own install"],
    ],
  },
  {
    tag_type: "h3",
    text: "One setup, many customers",
    selector_uid: "v2_architecture_tenants",
  },
  {
    tag_type: "p",
    text: "You are the **tenant**. Each of your customers gets an **app** with its own keys, look and usage records. Build a skill once at tenant level, attach it to the apps that need it, and change it for just one customer when they ask.",
  },
  {
    tag_type: "h3",
    text: "In our cloud, or on your server",
    selector_uid: "v2_architecture_hosting",
  },
  {
    tag_type: "p",
    text: "The story is the same in both places. On-prem, every Sageion part above runs on your own server, and a local AI model can keep Maya's words there too. See deployment options.",
    link_parts: [{ text: "deployment options", link: "/deployment/" }],
  },
  {
    tag_type: "callout",
    type: "info",
    title: "If you remember one thing",
    children: [
      {
        tag_type: "p",
        text: "The AI understands the request. Your configuration decides the action. Your API has the final word.",
      },
    ],
  },
];
