export const prerequisites = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h2",
        text: "Prerequisite",
        summary: "Create your app and note its keys.",
        selector_uid: "v2_prerequisites",
      },
      {
        tag_type: "callout",
        type: "info",
        title: "On your own server?",
        children: [
          {
            tag_type: "p",
            text: "These steps are for Sageion Cloud. You need a licence and an install first. See the on-prem guide.",
            link_parts: [{ text: "on-prem guide", link: "/documentation/on-prem/" }],
          },
        ],
      },
      {
        tag_type: "ol",
        items: [
          {
            text: "Sign up / log in to your Sageion account.",
          },
          {
            tag_type: "li",
            text: "Click **Create App**, enter an App Name without spaces and pick a Region. The industry is Hospitality / Restaurant, the one we support today. Keep **Create as draft** ticked and save.",
          },
        
          {
            tag_type: "li",
            text: "Open your app (its **Credentials** tab opens first) and note your **App ID**, **Auth Key** and **Region** (US or IN). The REST API Key on the same tab is a server-side secret: never put it in the browser.",
          },
          {
            tag_type: "li",
            text: "Build and switch on your first skill: see Your first skill. **Go Live** on the Credentials tab stays disabled until then, and a draft app never shows the chat.",
            link_parts: [{ text: "Your first skill", link: "/documentation/#v2_first_skill" }],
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