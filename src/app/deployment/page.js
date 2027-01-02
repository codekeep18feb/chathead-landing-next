// src/app/deployment/page.js
import React from "react";
import Icon from "../components/shared/Icon";
import Link from "next/link";
import styles from "../components/shared/Updates.module.css";
import DevEffort from "../components/shared/DevEffort";

export const metadata = {
  title: "Deployment Options — Sageion Cloud, On-Prem or a Mix | Sageion",
  description:
    "Run Sageion in our cloud, or install the whole platform on your own server, with a local AI model and a setting that keeps data on your network.",
};

const options = [
  {
    key: "cloud",
    icon: "fa-solid fa-cloud",
    color: "#667EEA",
    title: "Sageion Cloud",
    subtitle: "Fully managed. Sign up and build.",
    status: { label: "Live", cls: styles.live },
    text: "We run, scale and patch everything. Once your account is open, attach your APIs and auth server, and your AI agent can be live the same day.",
    points: [
      "Serverless backend with per-tenant isolation",
      "Hosted AI query and ingest services",
      "Plan-based billing (Stripe & Razorpay)",
      "Connectors with OAuth: Slack, Teams, Google Drive, WhatsApp, Telegram, Twilio, Stripe",
      "Also the place where on-prem licences are issued",
    ],
    footer: "Best for: restaurant, hotel and hospitality software teams that want to ship fast with no infrastructure.",
  },
  {
    key: "onprem",
    icon: "fa-solid fa-server",
    color: "#4BCF9E",
    title: "Sageion On-Prem",
    subtitle: "The whole platform, on your servers.",
    status: { label: "New", cls: styles.new },
    text: "The same backend services that power Sageion Cloud, packaged as a single Docker Compose stack. Your data, users and credentials stay on your network. With a local AI model, your users' questions stay there too.",
    points: [
      "Everything in one stack: admin panel, API gateway, AI services, real-time server, databases, queue and file storage",
      "Runs on Intel/AMD and ARM servers, at your own domain or just the server's IP address",
      "Your own mail server, and your own Postgres if you have one",
      "AI your way: a local model, your own model server (vLLM, Ollama) or a provider with your key, chosen per job",
      "\"No data leaves this network\" setting: AI steps stay inside, and each cloud connector stays off until you turn it on",
      "Signed licence key: the first signup with a valid licence owns the install",
      "Install owner controls the signup policy and invites new admins",
      "Bring your apps over from Sageion Cloud, or back, with a setup file",
    ],
    footer: "Best for: hotel chains, large POS and restaurant-software vendors, and franchise groups with data-residency or compliance requirements.",
  },
  {
    key: "hybrid",
    icon: "fa-solid fa-diagram-project",
    color: "#F59E0B",
    title: "On-Prem + hosted AI",
    subtitle: "Keep data at home, use a faster AI where you allow it.",
    status: { label: "New", cls: styles.new },
    text: "Install the platform on your own servers and pick the AI for each job: a local model, a provider with your own key, or Sageion's hosted AI.",
    points: [
      "Data, users and credentials are stored on your servers",
      "Only the text for the AI jobs you send out leaves your network",
      "The strict data setting blocks this mix completely, if your policy needs that",
    ],
    footer: "Best for: teams that keep data in-house but want quicker, stronger answers than a small local model gives.",
  },
];

const picks = [
  ["Don't want to run a server", "Sageion Cloud"],
  ["Must keep guest and order data on your own network", "On-Prem"],
  ["Need the data at home but quicker AI answers", "On-Prem + hosted AI"],
  ["Only want to see what it does", "Sageion Cloud: nothing to install"],
];

const comparison = [
  ["What you install", "Nothing", "Linux server with Docker; Windows for testing", "Linux server with Docker; Windows for testing"],
  ["Who runs the servers", "Sageion", "You (Docker Compose)", "You; the hosted AI is ours"],
  ["Where your data lives", "Sageion Cloud", "Your network", "Your network, except text sent to the AI you choose"],
  ["Address", "sageion.com", "Your own domain or IP", "Your own domain or IP"],
  ["AI model", "Hosted", "Local model, your own model server, or a provider with your key", "Chosen for each AI job, including Sageion hosted AI"],
  ["Email delivery", "Sageion", "Your SMTP account", "Your SMTP account"],
  ["Sign-up", "Company email, then the link we send you", "Licence owner + invite / signup policy", "Licence owner + invite / signup policy"],
  ["Upgrades", "Automatic", "Run the installer again", "Run the installer again"],
  ["AI speed", "Fast", "Slow on a small server without a graphics card", "Fast for the jobs you send out"],
  ["Who writes the skills", "AI drafts, you approve", "You, by hand, when only the local model is used", "AI drafts, you approve"],
  ["Status", "Live", "New", "New"],
];

export default function DeploymentPage() {
  return (
    <main className={styles.page}>
      <div className={styles.hero}>
        <span className={styles.badge}>Deployment options</span>
        <h1 className={styles.title}>Run Sageion where your business needs it</h1>
        <p className={styles.lead}>
          One platform, three ways to run it. Start on Sageion Cloud, or
          install the full stack on your own servers so guest, order and payment
          data stays in your network — same agents, same API configs, same chains.
        </p>
      </div>

      <section className={styles.section}>
        <div className={styles.grid}>
          {options.map((o) => (
            <div key={o.key} id={o.key} className={styles.card}>
              <span className={`${styles.status} ${o.status.cls}`}>{o.status.label}</span>
              <div className={styles.cardIcon} style={{ background: o.color }}>
                <Icon icon={o.icon} />
              </div>
              <h2 className={styles.cardTitle}>{o.title}</h2>
              <p className={styles.cardSubtitle}>{o.subtitle}</p>
              <p className={styles.cardText}>{o.text}</p>
              <ul className={styles.list}>
                {o.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <div className={styles.cardFooter}>{o.footer}</div>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Which one should I pick?</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>If you&hellip;</th>
                <th>Pick</th>
              </tr>
            </thead>
            <tbody>
              {picks.map(([when, pick]) => (
                <tr key={when}>
                  <td>{when}</td>
                  <td>{pick}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.sectionLead}>
          Building your agent is the same in all of them, and an app can move from one to the other
          later with a setup file. Your keys and passwords are not in it, so you enter those again.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How Sageion Cloud works</h2>
        <p className={styles.sectionLead}>
          Nothing to install. A browser on Windows, Mac or Linux is enough.
        </p>
        <ol className={styles.steps}>
          <li>
            <strong>Sign up with your company email</strong>
            No card needed. Open the link we email you to finish.
          </li>
          <li>
            <strong>Create your app</strong>
            You get its ID and key.
          </li>
          <li>
            <strong>Connect one API</strong>
            It needs a public address. Still on your laptop? A tunnel such as ngrok gives it one.
          </li>
          <li>
            <strong>Switch on your first skill</strong>
            The AI drafts it, you check and approve it.
          </li>
          <li>
            <strong>Paste the chat into your site</strong>
            A few lines of code, then Go Live.
          </li>
        </ol>
        <p className={styles.sectionLead}>
          Each step is in the <Link href="/documentation/">cloud guide</Link>.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How an on-prem install works</h2>
        <p className={styles.sectionLead}>
          One installer asks a few questions and writes the settings for every
          service. You need a Linux server with Docker, at least 4 CPU cores, 8 GB of
          memory and 30 GB of disk.
        </p>
        <p className={styles.sectionLead}>
          <strong>On Windows?</strong> You can build and test on your own computer: install
          Ubuntu (one command) and Docker Desktop, turn on Docker for Ubuntu, then follow the same
          steps in the Ubuntu window.{" "}
          <Link href="/documentation/on-prem/#op_windows">See the Windows steps</Link>. For
          real users, use a Linux server.
        </p>
        <ol className={styles.steps}>
          <li>
            <strong>Get a licence</strong>
            Free for 30 days: the owner of a Sageion Cloud account opens Try on-prem in the admin.
          </li>
          <li>
            <strong>Run install.sh</strong>
            It asks for your address, AI model and licence, creates the passwords and certificate, and
            downloads the software.
          </li>
          <li>
            <strong>Set up email</strong>
            Sign-up links go through your own mail account. Just trying it? Keep the emails on the server.
          </li>
          <li>
            <strong>docker compose up</strong>
            Every service starts together, on your server.
          </li>
          <li>
            <strong>First signup owns it</strong>
            Sign up with the licence key to become the install owner.
          </li>
          <li>
            <strong>Invite your team</strong>
            Set the signup policy and approve or invite admins — no waitlist.
          </li>
        </ol>
        <p className={styles.sectionLead}>
          Every command, plus backups and updates, is in the{" "}
          <Link href="/documentation/on-prem/">on-prem install guide</Link>.
        </p>
        <p className={styles.sectionLead}>
          <strong>Plan for the AI.</strong> The bundled local model runs on the processor:
          good for a trial, too slow for a busy production chat (our test took 43 seconds
          for a first reply on a desktop Intel i5). For production, use a model server with
          a GPU or your own provider key. Forms, API calls and the admin panel don&apos;t
          use the model and stay fast. Languages: <Link href="/model-results">in our test</Link>{" "}
          the bundled model handled 39 of 40 questions correctly in English and Spanish, 17 of 20
          each in Hindi, Hinglish and Bengali, and about half in Tamil and Telugu script.
          That was one run on one system, with a small model
          meant for testing: with your own skills or another model, results can be totally different. No internet on the server at all?{" "}
          <Link href="/documentation/on-prem">Bring everything over in one package</Link>.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Side by side</h2>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th></th>
                <th>Cloud</th>
                <th>On-Prem</th>
                <th>On-Prem + hosted AI</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map(([label, ...cols]) => (
                <tr key={label}>
                  <td>{label}</td>
                  {cols.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <DevEffort page="deployment" />

      <section className={styles.cta}>
        <h2 className={styles.sectionTitle}>Not sure which fits?</h2>
        <p className={styles.sectionLead} style={{ margin: "0 auto" }}>
          Tell us about your data and compliance needs and we will help you pick.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/contact_us" className={styles.primaryBtn}>
            Talk to us about On-Prem
          </Link>
          <a href="https://admin.sageion.com/signup" className={styles.secondaryBtn}>
            Start on Sageion Cloud
          </a>
        </div>
      </section>
    </main>
  );
}
