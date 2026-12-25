import Link from "next/link";
import LegalPage, { V } from "../legal/LegalPage";
import { LEGAL } from "../legal/entity";

export const metadata = {
  title: "Sageion subprocessors and where data is processed | Sageion",
  description:
    "The third parties Sageion uses to run its service, what each one processes, and where, including the language model providers your agents can use.",
};

// Keep in step with the platform: every provider that can receive guest or customer personal data.
const CORE = [
  ["Amazon Web Services, Inc.", "Hosting: serverless functions, databases, queues, secrets, logs", "Guest data, admin accounts", "United States (us-east-1) and India (ap-south-1)"],
  ["Hugging Face, Inc.", "Hosting of the AI answer and website-reading services", "Conversations, website content", "[Region: confirm]"],
  ["MongoDB, Inc. (MongoDB Atlas)", "Database for execution history", "Execution history", "[Region: confirm]"],
  ["OpenAI, L.L.C.", "Language models: understanding questions, writing answers", "Conversation text", "United States"],
  ["Groq, Inc.", "Language models, when an agent is set to use them", "Conversation text", "United States"],
  ["Google LLC (Gmail)", "Sending email: sign-in codes, notifications, contact-form messages", "Email addresses, message content", "United States"],
];

const OPTIONAL = [
  ["Mistral AI", "France"],
  ["Google (Gemini)", "United States"],
  ["Anthropic, PBC", "United States"],
  ["OpenRouter, Inc.", "United States"],
  ["Together Computer, Inc.", "United States"],
  ["DeepSeek", "China"],
];

export default function SubprocessorsPage() {
  return (
    <LegalPage
      title="Subprocessors"
      intro="These providers process personal data on our behalf to run Sageion Cloud. Each is bound by a written agreement with data protection terms at least as protective as ours."
    >
      <h2>Used for every customer</h2>
      <table>
        <thead>
          <tr><th>Provider</th><th>What for</th><th>Data</th><th>Where</th></tr>
        </thead>
        <tbody>
          {CORE.map(([name, purpose, data, where]) => (
            <tr key={name}>
              <td><V>{name}</V></td><td>{purpose}</td><td>{data}</td><td><V>{where}</V></td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Used only if you choose them</h2>
      <p>
        An agent can be set to use another language model provider. These see conversation text
        only for agents that use them. If you bring your own API key, your own agreement with
        that provider applies and it is your processor, not ours.
      </p>
      <table>
        <thead>
          <tr><th>Provider</th><th>Where</th></tr>
        </thead>
        <tbody>
          {OPTIONAL.map(([name, where]) => (
            <tr key={name}><td>{name}</td><td>{where}</td></tr>
          ))}
        </tbody>
      </table>

      <h2>Not subprocessors</h2>
      <ul>
        <li>
          <strong>Your own systems.</strong> When the agent calls your APIs it sends them what the
          guest gave for that task. You control those systems, so they are not our subprocessors.
        </li>
        <li>
          <strong>On-premises installations.</strong> When Sageion runs on your infrastructure,
          only the providers you configure there receive data. The installer sends us your licence key
          when you install or update, to download the software.
        </li>
      </ul>

      <h2>Changes</h2>
      <p>
        We will update this page and email customer account owners at least 30 days before a new
        subprocessor starts handling personal data, so you can object under our{" "}
        <Link href="/dpa">data processing terms</Link>. Questions:{" "}
        <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
      </p>
    </LegalPage>
  );
}
