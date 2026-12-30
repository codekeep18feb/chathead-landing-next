// documentation/payload/versions/V2/platform/chatAndSetup.js
// The chat's own settings, and taking a setup along. Checked against the admin app (LAND-103).

const h2 = (text, summary, selector_uid) => ({ tag_type: "h2", text, summary, selector_uid });
const h3 = (text, selector_uid) => ({ tag_type: "h3", text, selector_uid });
const p = (text, link_parts) => ({ tag_type: "p", text, ...(link_parts && { link_parts }) });
const ul = (...items) => ({ tag_type: "ul", items: items.map((text) => ({ tag_type: "li", text })) });

const chatAndSetup = [
  h2("How the Chat Looks and Behaves", "Colours, messages at the button, and earlier messages.", "v2_chat_settings"),
  p("These settings belong to one app, so each brand can have its own. Open pages offer to reload after you save one."),
  {
    tag_type: "table",
    headers: ["Setting", "Where", "What it does"],
    rows: [
      ["**Colours**", "Theme Settings", "The colours of the chat, with a sample next to them"],
      ["**How messages arrive**", "General Settings", "No movement, from the sides, from below or a soft pop-up"],
      ["**Messages at the chat button**", "General Settings", "One or two short messages that appear by themselves a few seconds after your page opens. Off until you turn it on"],
      ["**Chat history**", "General Settings", "Visitors can scroll back to their own earlier messages. Off until you turn it on"],
      ["**The agent's name**", "App Skills", "The name and description the agent uses when someone asks who it is"],
    ],
  },
  h3("Chat history", "v2_chat_history"),
  p(
    "A signed-in user can scroll up to their own earlier questions, answers and actions, for as long as messages are " +
      "kept: 30 days on Sageion Cloud, and your own choice on your own server."
  ),
  p(
    "It works only when the app accepts signed user IDs only, so nobody can read another person's messages. Turn on " +
      "**Only signed user ids** on the app's **Credentials** page first. See Client Integration.",
    [{ text: "Client Integration", link: "/documentation/#v2_client_integration" }]
  ),

  h2("Copy an App, or Take It With You", "Copy it, keep it as a file, or move it to your own server.", "v2_setup_files"),
  h3("Copy an app", "v2_copy_app"),
  p(
    "Use it for a new customer or a second site. The copy takes the app's settings, skills, API configs, chains and " +
      "knowledge along, and you can leave parts out. What your apps share stays shared, and the first app doesn't change. " +
      "You see what will come along before anything is copied."
  ),
  h3("Setup files", "v2_setup_file"),
  p(
    "A setup file holds an app's settings, skills, API configs and chains, so you can set it up again later, also in a new " +
      "account. Download it under **General Settings** in the app. The account owner can download the whole account under " +
      "**All Apps → Setup files**, and load a file there too."
  ),
  ul(
    "**Not in the file:** keys, passwords, users, chats, knowledge (documents and texts) and your team. After loading, you get a list of what to enter again.",
    "**Loading asks first.** You see what is new, what is already there and what differs. Nothing that is there changes without your choice.",
    "**The file is encrypted.** Only Sageion can open it, and a file that was changed is refused."
  ),
  h3("Move between Sageion Cloud and your own server", "v2_move_setup"),
  p("It works in both directions, and the two sides never have to reach each other."),
  {
    tag_type: "steps",
    items: [
      {
        title: "Get the move code",
        content: [p("Where the apps should go, open **All Apps → Setup files** and click **Show the move code**. The code is not a secret.")],
      },
      {
        title: "Download the file for that place",
        content: [p("Where the apps are now, tick **I will load it in another Sageion installation**, paste the code and download the setup file.")],
      },
      {
        title: "Load it",
        content: [p("Back at the new place, load the file. It opens only there. Then enter your keys again and connect accounts such as Slack or Google.")],
      },
    ],
  },
];

export default chatAndSetup;
