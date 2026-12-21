export const prerequisites = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h3",
        level: 2, // first section after the page's h1
        text: "Prerequisite",
        selector_uid: "v2_prerequisites",
      },
      {
        tag_type: "ol",
        items: [
          {
            text: "Sign up / log in to your Sageion account.",
          },
          {
            tag_type: "li",
            text: "Click **Create App**, enter an App Name and pick a Region. All new apps use V2, and they start as drafts.",
          },
        
          {
            tag_type: "li",
            text: "Open your app (its **Credentials** tab opens first) and note your **App ID**, **Auth Key** and **Region** (US or IN). The REST API Key on the same tab is a server-side secret: never put it in the browser.",
          },
          {
            tag_type: "li",
            text: "When your bot is set up, click **Go Live** on the Credentials tab. A draft app never shows the widget.",
          },
        ],
      },
      {
        tag_type: "callout",
        type: "info",
        title: "You can change these later",
        children: [
          {
            tag_type: "p",
            text: "Bots, settings, and theme are all editable from your app's tabs after creation. Pick whatever makes sense to start with.",
          },
        ],
      },
    ],
  },
];