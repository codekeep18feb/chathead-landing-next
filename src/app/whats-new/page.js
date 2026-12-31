// src/app/whats-new/page.js
import React from "react";
import Link from "next/link";
import styles from "../components/shared/Updates.module.css";

export const metadata = {
  title: "What's new in Sageion: latest releases | Sageion",
  description:
    "Recent Sageion releases: setup files you can take along, chat history, ask-first skills, file uploads, signed user IDs, languages, on-prem with a local AI model, and connectors.",
};

const releases = [
  {
    date: "December 2026",
    tag: "Take it with you release",
    entries: [
      {
        title: "Long lists, a page at a time",
        pills: ["Platform"],
        text: "Does your API return long lists in pages? Say so once, and visitors go through them in the chat, with \"Show more\" or arrows. Page numbers, offsets, cursors and next links all work.",
        link: { href: "/documentation#v2_paged_lists", label: "How to switch it on →" },
      },
      {
        title: "A button that starts more",
        pills: ["Platform"],
        text: "A button on a card can run one API call, start a whole chain, or open a skill's form. It knows which item was clicked, so nobody types an ID.",
        link: { href: "/documentation#v2_card_buttons", label: "How to add one →" },
      },
      {
        title: "Hotels are here",
        pills: ["Platform"],
        text: "Pick Hotel when you create an app and get predefined skills for it: availability, rates, bookings, arrivals, room status, room charges and guest requests. Connect them to your own APIs.",
        link: { href: "/hotel-operations", label: "A day in a hotel →" },
      },
      {
        title: "Take your setup with you",
        pills: ["Platform"],
        text: "Download an app, or your whole account, as one encrypted setup file: skills, API configs, chains and settings. Load it again later, also in a new account.",
        points: [
          "You see what is new and what differs, and nothing that is there changes without your choice",
          "Keys, users and chats are never in the file",
        ],
        link: { href: "/documentation#v2_setup_files", label: "How setup files work →" },
      },
      {
        title: "Move between the cloud and your own server",
        pills: ["Deployment"],
        text: "Build your apps on Sageion Cloud and bring them to your own server, or the other way round. The two never have to reach each other, so it also works without internet on your side.",
        link: { href: "/documentation#v2_move_setup", label: "The three steps →" },
      },
      {
        title: "Copy an app, with its skills",
        pills: ["Builder"],
        text: "A copy now takes the app's own skills, API configs and chains along, and you can leave parts out. What your apps share stays shared.",
      },
      {
        title: "Chat history for your users",
        pills: ["AI Agent"],
        text: "A signed-in user can scroll back to their own earlier questions, answers and actions. You turn it on per app, and it needs signed user IDs, so nobody reads another person's messages.",
        link: { href: "/documentation#v2_chat_history", label: "Chat history →" },
      },
      {
        title: "A chat that fits your product",
        pills: ["Widget"],
        text: "Choose the chat's colours, how messages arrive, and one or two short messages at the chat button. A button in the chat's header makes it bigger.",
        link: { href: "/documentation#v2_chat_settings", label: "Chat settings →" },
      },
      {
        title: "Your API's own words when something is refused",
        pills: ["AI Agent"],
        text: "When your API refuses a request, the user sees your text for that answer. If you wrote none, they see the message your API sent, word for word.",
      },
      {
        title: "Any AI service for a self-hosted install",
        pills: ["Deployment"],
        text: "On your own server, an AI step can use any AI service with an API of its own. You try the connection before you save it.",
      },
    ],
  },
  {
    date: "December 2026",
    tag: "Trust & control release",
    entries: [
      {
        title: "Skills that ask first",
        pills: ["AI Agent"],
        text: "Before a skill changes anything, the user sees the values and taps Confirm. It is on by default for new skills that change data.",
        points: ["Add your own warning, and show the steps the skill will run"],
      },
      {
        title: "Correct the AI when it isn't sure",
        pills: ["AI Agent"],
        text: "Questions where the AI could not tell which skill to start are listed under Failed AI Intents. Say what was right, and an example or a rule teaches it. Visitors can also give a thumbs up or down.",
      },
      {
        title: "A chain editor that explains itself",
        pills: ["Builder"],
        text: "Each step says how it runs: normal, async or manual, and when to use which. A manual step that nobody could answer is caught before you save, and so are steps without a label for your users.",
        link: { href: "/documentation#v2_chain_step_types", label: "Choose how each step runs →" },
      },
      {
        title: "Files to your APIs",
        pills: ["API Configs"],
        text: "A user attaches a file in the chat and your API receives it: as form data, as the file itself, or inside JSON, XML or a web form. It works from a skill or a chain, up to 10 MB each.",
        link: { href: "/documentation#v2_api_config_files", label: "How to set it up →" },
      },
      {
        title: "Signed user IDs",
        pills: ["Security"],
        text: "Your server signs the user's ID with one call, signIdentity(), and the widget passes the signature on. Once you send it, ask us to refuse IDs that aren't signed.",
        link: { href: "/documentation#v2_client_integration", label: "Client integration →" },
      },
      {
        title: "On-prem with a local AI model",
        pills: ["Deployment"],
        text: "Run the AI steps on your own server or your own model server, for each job. One setting keeps your data on your network, and each cloud connector stays off until you turn it on.",
        link: { href: "/deployment#onprem", label: "Deployment options →" },
      },
      {
        title: "Choose the account a connector uses",
        pills: ["Connectors"],
        text: "When you have several accounts connected, pick which one each action runs as.",
      },
    ],
  },
  {
    date: "December 2026",
    tag: "AI & languages release",
    entries: [
      {
        title: "Multilingual guests",
        pills: ["AI Agent"],
        text: "Guests can write in 12 languages, including a mix with English such as Hinglish. That is always on. In the admin you choose which languages the assistant replies in, on Sageion Cloud and On-Prem.",
        points: [
          "Tested: English, Hinglish, Hindi and Spanish. Beta: Tamil, Telugu, Bengali, Marathi and their Latin-letter mixes",
          "Reply in the guest's language, or always in your default",
          "The language reaches your APIs as Accept-Language or {{user_lang}}",
          "Set once for the install, or per brand; understanding a language costs no extra AI messages",
        ],
      },
      {
        title: "Your own AI keys and a backup model",
        pills: ["AI Agent"],
        text: "Answer guests with your own OpenAI, Anthropic, Gemini, Groq, Mistral or private model, on your own keys. If it fails or is busy, a backup model answers instead.",
        link: { href: "/pricing", label: "See plans →" },
      },
      {
        title: "Switch models on your existing setup",
        pills: ["AI Agent"],
        text: "Choose another AI model and keep your skills, API configs and chains as they are. The change applies within a minute, with nothing to rebuild. Try one and tell us how it went: the results we approve are shown together.",
        link: { href: "/model-results", label: "Models in real use →" },
      },
      {
        title: "AI usage report",
        pills: ["Admin"],
        text: "Calls and tokens by job and model over the last 30 days, alongside the AI messages your plan includes.",
      },
      {
        title: "Evaluation licences and free test installs",
        pills: ["Deployment"],
        text: "Try Sageion On-Prem on your own server for 30 days: the account owner opens Try on-prem in the admin and gets a licence right away. The installer downloads the software with it. Every paid licence includes two free test installs for dev and staging.",
        link: { href: "/documentation/on-prem/", label: "Read the install guide →" },
      },
    ],
  },
  {
    date: "December 2026",
    tag: "Deployment & builder release",
    entries: [
      {
        title: "Sageion On-Prem",
        pills: ["Deployment"],
        text: "The full platform now runs on your own servers as one Docker Compose stack — admin panel, AI services, databases, queue and file storage included.",
        points: [
          "Your own domain, SMTP account, MongoDB and AI endpoints, set in one env file",
          "Signed licence keys issued from Sageion Cloud, bound to your admin domain",
          "The first signup with a valid licence becomes the install owner",
          "Install owner sets the signup policy and sends invitations — no waitlist",
        ],
        link: { href: "/deployment#onprem", label: "Deployment options →" },
      },
      {
        title: "Set up an app like another app",
        pills: ["Builder"],
        text: "Pick an existing app and Sageion walks the new one through the real Agents & Servers pages — Auth, API Configs, Chains, Connectors, Capture Rules and Skills — showing what the source app has and ticking off what the new app already has. It guides you; it doesn't copy anything itself.",
        points: [
          "Covers auth configs, API configs, chains, connectors, capture rules and skills",
          "Attach a shared setup, or create the new app's own",
          "Progress survives reloads and OAuth redirects; going live stays a manual step",
        ],
      },
      {
        title: "Bulk import from cURL and OpenAPI / Swagger",
        pills: ["API Configs"],
        text: "Create many API configs in one sitting instead of one form at a time.",
        points: [
          "Paste a browser “Copy all as cURL”, a file of named cURLs, or JSON",
          "Import OpenAPI 3.x and Swagger 2.0 specs (JSON or YAML, file or paste)",
          "Sample responses per status code come from the spec's examples",
          "Bearer / basic / OAuth2 become {{ token }} and API keys {{ api_key }}",
          "Duplicates, credentials and browser-only headers are flagged before you save",
        ],
      },
      {
        title: "Run API / Run Chain",
        pills: ["Testing"],
        text: "Every API config and chain has a Run button. Fill in the inputs (pre-filled from the original cURL), add a user token if a step needs one, and see the status code and response — chains show a per-step trace, including webhook and manual pauses.",
      },
      {
        title: "Create API configs inline from the chain builder",
        pills: ["Builder"],
        text: "Missing an API while building a chain? Create it from the chain builder without leaving the page.",
      },
      {
        title: "New connectors",
        pills: ["Connectors"],
        text: "Slack, Microsoft Teams, Google Drive, WhatsApp (text and templates), Telegram, Twilio and Stripe (checkout and payment links), with credential-connect dialogs and scope labels in the admin.",
        link: { href: "/platform/connectors", label: "See connectors →" },
      },
      {
        title: "Multi-provider AI routing and caching",
        pills: ["AI Agent"],
        text: "The agent can route between AI providers and caches results, cutting cost and latency for repeat questions.",
      },
      {
        title: "Tenant-level skills, intents and auth",
        pills: ["Platform"],
        text: "Global skills and custom intents can be defined once at tenant level and attached to apps like any other resource. Global auth configs are now kept apart from app-level ones, and a new tenant sidebar gathers all global settings.",
      },
      {
        title: "Quality and reliability",
        pills: ["Engineering"],
        text: "Over 3,000 automated tests added across the backend services, plus fixes to Stripe/Razorpay webhook replay handling and API-key validation for live status. A faster admin: fewer repeat requests on the home and app pages.",
      },
    ],
  },
];

export default function WhatsNewPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <span className={styles.badge}>Changelog</span>
        <h1 className={styles.title}>What's new in Sageion</h1>
        <p className={styles.lead}>
          The latest features and improvements we have shipped. For what is coming
          next, see the <Link href="/roadmap">roadmap</Link>.
        </p>
      </div>

      {releases.map((r) => (
        <section key={`${r.date}-${r.tag}`} className={styles.release}>
          <h2 className="visually-hidden">{`${r.date}: ${r.tag}`}</h2>
          <div className={styles.releaseMeta}>
            <div className={styles.releaseDate}>{r.date}</div>
            <div className={styles.releaseTag}>{r.tag}</div>
          </div>
          <div className={styles.entries}>
            {r.entries.map((e) => (
              <article key={e.title} className={styles.entry}>
                <div className={styles.entryHead}>
                  <h3 className={styles.entryTitle}>{e.title}</h3>
                  {e.pills?.map((p) => (
                    <span key={p} className={styles.pill}>
                      {p}
                    </span>
                  ))}
                </div>
                <p className={styles.entryText}>{e.text}</p>
                {e.points && (
                  <ul className={styles.list}>
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
                {e.link && (
                  <p className={styles.note}>
                    <Link href={e.link.href}>{e.link.label}</Link>
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
