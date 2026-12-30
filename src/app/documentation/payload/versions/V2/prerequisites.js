export const prerequisites = [
  {
    tag_type: "div",
    children: [
      {
        tag_type: "h2",
        text: "Prerequisite",
        summary: "Get an account, create your app and note its keys.",
        selector_uid: "v2_prerequisites",
      },
      {
        tag_type: "callout",
        type: "info",
        title: "Nothing to install here",
        children: [
          {
            tag_type: "p",
            text: "These steps are for Sageion Cloud, and a browser on Windows, Mac or Linux is enough. Want it on your own server? Follow the on-prem guide instead.",
            link_parts: [{ text: "on-prem guide", link: "/documentation/on-prem/" }],
          },
        ],
      },
      {
        tag_type: "ol",
        items: [
          {
            tag_type: "li",
            text: "Ask for an account on the sign-up page: your name, work email, phone and company, then three short questions about your product. No card is needed.",
            link_parts: [{ text: "sign-up page", link: "https://admin.sageion.com/signup" }],
          },
          {
            tag_type: "li",
            text: "Wait for our email. We look at each request, usually within 24 hours. The email has a link to finish: choose a workspace ID and a password, and your account opens. Already have an account? Just log in.",
            link_parts: [{ text: "log in", link: "https://admin.sageion.com/login" }],
          },
          {
            tag_type: "li",
            text: "Click **Create App**, enter an App Name without spaces and pick a Region. Pick the industry: Hospitality / Restaurant or Hospitality / Hotel. It decides which predefined skills you are offered. Keep **Create as draft** ticked and save.",
          },
        
          {
            tag_type: "li",
            text: "Open your app (its **Credentials** tab opens first) and note your **App ID**, **Client Secret** and **Region** (US or IN). The Client Secret goes into your page with the chat, so visitors can see it. The REST API Key on the same tab is for your server only: never put it in the browser.",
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