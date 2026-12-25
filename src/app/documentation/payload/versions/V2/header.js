import { hostingSwitch } from "../../hostingSwitch.js";

export const header = [
  {
    tag_type: "h1",
    text: "Welcome. Let's put an agent inside your product.",
  },
  {
    tag_type: "p",
    text: "Your users stay in your database and your APIs stay in charge. Sageion adds an assistant that gets real work done with them. First, where will Sageion run?",
  },
  hostingSwitch("cloud"),
  {
    tag_type: "start_cards",
    items: [
      {
        audience: "For decision makers",
        title: "See how it works",
        text: "One order, from a chef's message to a manager's approval, and who does what along the way.",
        action: "Read the story",
        to: "v2_architecture",
      },
      {
        audience: "For developers",
        title: "Get it running",
        text: "One script tag in your page, one small login endpoint on your server. Then build in the dashboard.",
        action: "Start the setup",
        to: "v2_prerequisites",
      },
      {
        audience: "For product teams",
        title: "Build your agent",
        text: "Your first skill, step by step, then chains and approvals. The same in Sageion Cloud and on your own server.",
        action: "See how to build",
        to: "v2_first_skill",
      },
    ],
  },
];
