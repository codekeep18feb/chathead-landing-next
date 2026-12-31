// src/app/components/HomeNewFeatures.js
// Home-page sections for recently shipped features.
import React from "react";
import Link from "next/link";
import Icon from "./shared/Icon";
import SlideRow from "./shared/SlideRow";
import page from "../page.module.css";
import styles from "./HomeNewFeatures.module.css";

const BUILD_FASTER = [
  {
    icon: "fa-solid fa-terminal",
    title: "Bulk import from cURL",
    body: "Open your POS or booking dashboard, “Copy all as cURL”, and paste. Every request becomes an API config with its sample responses — duplicates, credentials and browser-only headers are flagged first.",
    proof: "Your whole POS API in one sitting",
  },
  {
    icon: "fa-solid fa-file-code",
    title: "Upload an OpenAPI / Swagger spec",
    body: "Have docs for your orders, inventory or reservations API? Upload the OpenAPI 3.x or Swagger 2.0 spec and every operation becomes an API config, with sample responses and auth placeholders filled in.",
    proof: "Your API docs become agent tools",
  },
  {
    icon: "fa-solid fa-clone",
    title: "Start each new brand from one you already run",
    body: "Copy an app with its settings, look, knowledge, skills, APIs and chains, and leave out what the new brand doesn’t need. You see what comes along before anything is copied.",
    proof: "Share an API setup once, attach it to every brand",
  },
  {
    icon: "fa-solid fa-play",
    title: "Run & test from the dashboard",
    body: "Run “check stock → raise purchase order → manager approval” straight from the dashboard. Inputs are pre-filled from the original cURL, and chains show a step-by-step trace, including approval pauses.",
    proof: "Verify before you go live",
  },
];

const CONNECTORS = [
  { icon: "fa-brands fa-slack", name: "Slack" },
  { icon: "fa-brands fa-microsoft", name: "Microsoft Teams" },
  { icon: "fa-brands fa-google-drive", name: "Google Drive" },
  { icon: "fa-brands fa-google", name: "Sheets, Gmail & Calendar" },
  { icon: "fa-brands fa-whatsapp", name: "WhatsApp" },
  { icon: "fa-brands fa-telegram", name: "Telegram" },
  { icon: "fa-solid fa-sms", name: "Twilio SMS" },
  { icon: "fa-brands fa-stripe-s", name: "Stripe" },
];

const DEPLOY = [
  {
    key: "cloud",
    status: ["Live", styles.live],
    title: "Sageion Cloud",
    tag: "Fully managed. Start today.",
    points: [
      "Connect your POS and booking APIs the same day",
      "Hosted AI, scaling and upgrades handled for you",
      "Per-tenant isolation out of the box",
    ],
  },
  {
    key: "onprem",
    featured: true,
    status: ["New", styles.new],
    title: "Sageion On-Prem",
    tag: "Guest and payment data stays on your servers.",
    points: [
      "The whole platform in one Docker Compose stack",
      "Local AI, your own key or our hosted AI, chosen for each AI job",
      "Three data settings: open, on your network only, or strict",
    ],
  },
  {
    key: "hybrid",
    status: ["New", styles.new],
    title: "On-Prem + hosted AI",
    tag: "Your data at home, a faster AI where you allow it.",
    points: [
      "Data, users and credentials are stored on your network",
      "Send only the AI jobs you pick to a cloud model",
      "The text for those jobs leaves your network; the rest stays",
    ],
  },
];

export function BuildFasterSection() {
  return (
    <section className={styles.section}>
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>✨ New: Faster Onboarding</span>
        <h2 className={page.storyTitle}>
          From Your POS API to a Working Agent
          <br />
          <span className={page.storyHighlight}>In an Afternoon</span>
        </h2>
        <p className={page.storySubtitle}>
          Your orders, inventory and reservations APIs already exist. Bring them
          in all at once, test them on the spot, and have your first agent
          running the same day — then take it to production in about two weeks.
        </p>
      </div>

      <div className={styles.flow}>
        <span className={styles.flowStep}>
          Your POS API <code>openapi.yaml</code>
        </span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>“Show tonight's reservations”</span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>▶ Run &amp; test</span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>Live in your app</span>
      </div>

      <div className={styles.grid}>
        {BUILD_FASTER.map((f) => (
          <Link key={f.title} href="/whats-new" className={styles.card}>
            <span className={styles.newTag}>NEW</span>
            <div className={styles.icon}>
              <Icon icon={f.icon} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <span className={styles.proof}>✓ {f.proof}</span>
          </Link>
        ))}
      </div>

      <div className={styles.connectors}>
        <div className={styles.connectorsLabel}>Connectors now live</div>
        <p className={styles.connectorsLead}>
          Confirm bookings on WhatsApp, alert managers on Slack or Teams, text
          guests with Twilio, take deposits with Stripe.
        </p>
        <div className={styles.chips}>
          {CONNECTORS.map((c) => (
            <span key={c.name} className={styles.chip}>
              <Icon icon={c.icon} /> {c.name}
            </span>
          ))}
        </div>
        <div className={styles.centerLink}>
          <Link href="/platform/connectors">Explore connectors →</Link>
        </div>
      </div>
    </section>
  );
}

export function DeployAnywhereSection() {
  return (
    <section className={styles.section}>
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>☁️ Cloud · On-Prem · A mix of both</span>
        <h2 className={page.storyTitle}>
          Run Sageion
          <span className={page.storyHighlight}> Where Your Data Lives</span>
        </h2>
        <p className={page.storySubtitle}>
          Same agents, same API configs, same chains — managed by us in the cloud,
          or installed on your own servers so guest, order and payment data
          stays in your own databases. Add a local AI model and your users&apos;
          questions stay on your network too.
        </p>
      </div>

      <SlideRow label="Where Sageion runs" fit unit="options">
        {DEPLOY.map((d) => (
          <Link
            key={d.key}
            href={`/deployment#${d.key}`}
            className={`${styles.deployCard} ${d.featured ? styles.deployFeatured : ""}`}
          >
            <span className={`${styles.deployStatus} ${d.status[1]}`}>
              {d.status[0]}
            </span>
            <h3>{d.title}</h3>
            <p className={styles.deployTag}>{d.tag}</p>
            <ul>
              {d.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <span className={styles.deployLink}>Learn more →</span>
          </Link>
        ))}
      </SlideRow>
    </section>
  );
}

const LANGUAGES = {
  tested: ["English", "Hinglish", "Hindi · हिन्दी", "Spanish · Español"],
  beta: ["Tamil · தமிழ்", "Tanglish", "Telugu · తెలుగు", "Telugu in Latin letters", "Bengali · বাংলা", "Banglish", "Marathi · मराठी", "Marathi in Latin letters"],
};

const LANGUAGE_POINTS = [
  {
    icon: "fa-solid fa-comments",
    title: "Guests write the way they talk",
    body: "Including a mix with English, such as Hinglish. Understanding another language costs nothing extra: it is worked out in the same AI call that picks the skill.",
    proof: "One skill, every language",
  },
  {
    icon: "fa-solid fa-reply",
    title: "Replies in the guest’s language",
    body: "Answer in whatever language the guest used, or always in your default. Set it once for your whole install, or per brand.",
    proof: "Your choice, per brand",
  },
  {
    icon: "fa-solid fa-plug",
    title: "Your APIs hear it too",
    body: "The reply language is sent to your POS and booking APIs as Accept-Language or {{user_lang}}, so menus, item names and order messages come back translated by your own system.",
    proof: "No duplicate menus to maintain",
  },
];

export function GuestLanguagesSection() {
  return (
    <section className={styles.section}>
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>🌐 Multilingual guests</span>
        <h2 className={page.storyTitle}>
          Every Guest,
          <span className={page.storyHighlight}> In Their Own Language</span>
        </h2>
        <p className={page.storySubtitle}>
          The same skills, chains and APIs serve them all, with nothing rebuilt
          per language.
        </p>
      </div>

      <div className={styles.twoFacts}>
        <div className={styles.fact}>
          <span className={styles.factLabel}>Guests can write in</span>
          <strong>12 languages</strong>
          <span className={styles.proof}>✓ Always on, nothing to set up</span>
        </div>
        <div className={styles.fact}>
          <span className={styles.factLabel}>The assistant replies in</span>
          <strong>The languages you choose</strong>
          <span>English until you tick more in the admin</span>
        </div>
      </div>

      <div className={styles.flow}>
        <span className={styles.flowStep}>
          “Rice ka stock khatam hone se pehle reorder kar do”
        </span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>Skill: replenish inventory</span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>Purchase order raised</span>
        <span className={styles.flowArrow}>→</span>
        <span className={styles.flowStep}>“Order ho gaya!”</span>
      </div>

      <SlideRow label="Guest languages" fit unit="cards">
        {LANGUAGE_POINTS.map((f) => (
          <div key={f.title} className={styles.card}>
            <div className={styles.icon}>
              <Icon icon={f.icon} />
            </div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
            <span className={styles.proof}>✓ {f.proof}</span>
          </div>
        ))}
      </SlideRow>

      <div className={styles.connectors}>
        <div className={styles.connectorsLabel}>The 12 languages</div>
        <p className={styles.connectorsLead}>
          ✓ Tested: our own messages are translated too. Beta: replies use your
          template translations, else English. On your own server, how well a
          language is understood{" "}
          <Link href="/deployment">depends on the AI model you run</Link>.
        </p>
        <div className={styles.chips}>
          {LANGUAGES.tested.map((l) => (
            <span key={l} className={styles.chip}>
              <Icon icon="fa-solid fa-check" /> {l}
            </span>
          ))}
          {LANGUAGES.beta.map((l) => (
            <span key={l} className={`${styles.chip} ${styles.chipBeta}`}>
              {l} <small>beta</small>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const HOSPITALITY_PATH = [
  {
    key: "now",
    status: ["Built for today", styles.live],
    title: "Restaurants & food service",
    tag: "Where Sageion is proven first.",
    points: [
      "Restaurants, QSR chains and franchises",
      "Stock, purchase orders and approvals",
      "Table bookings, refunds and reports",
    ],
  },
  {
    key: "hotels",
    featured: true,
    status: ["New: ready today", styles.live],
    title: "Hotels",
    tag: "Predefined skills, ready to connect to your APIs.",
    points: [
      "Availability, rates and bookings",
      "Arrivals, room status and room charges",
      "Guest requests and room service",
    ],
  },
  {
    key: "later",
    status: ["Next", styles.soon],
    title: "The rest of hospitality, then beyond",
    tag: "One runtime, any business with APIs.",
    points: [
      "Cafés, bars, resorts, travel and venues",
      "Other industries on the same platform",
      "Your skills and connectors carry over",
    ],
  },
];

export function HospitalityPathSection() {
  return (
    <section className={styles.section}>
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>🧭 Where We’re Headed</span>
        <h2 className={page.storyTitle}>
          Restaurants and Hotels Today.
          <span className={page.storyHighlight}> All of Hospitality Next.</span>
        </h2>
        <p className={page.storySubtitle}>
          We go deep on one kind of business at a time, so every skill,
          connector and template is shaped by real operators before we move to
          the next.
        </p>
      </div>

      <SlideRow label="Where we are headed" fit unit="stages">
        {HOSPITALITY_PATH.map((d) => (
          <div
            key={d.key}
            className={`${styles.deployCard} ${d.featured ? styles.deployFeatured : ""}`}
          >
            <span className={`${styles.deployStatus} ${d.status[1]}`}>
              {d.status[0]}
            </span>
            <h3>{d.title}</h3>
            <p className={styles.deployTag}>{d.tag}</p>
            <ul>
              {d.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </SlideRow>

      <div className={styles.centerLink}>
        <Link href="/contact_us">Building for another kind of business? Talk to us →</Link>
      </div>
    </section>
  );
}
