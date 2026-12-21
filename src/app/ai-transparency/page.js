import Link from "next/link";
import LegalPage from "../legal/LegalPage";
import { LEGAL, RETENTION } from "../legal/entity";

export const metadata = {
  title: "AI transparency: how Sageion uses AI | Sageion",
  description:
    "How Sageion's AI agents work, how guests are told they are talking to an AI, and the uses we do not allow.",
};

export default function AiTransparencyPage() {
  return (
    <LegalPage
      title="AI transparency"
      intro="Sageion lets businesses put an AI agent in front of their guests. This page explains what that agent is, how people are told they are talking to it, what it can and cannot do, and which uses we do not allow. It also explains how we meet the transparency duties of the EU AI Act."
    >
      <h2>1. What the agent is</h2>
      <p>
        A Sageion agent answers questions and completes tasks for a business&apos;s guests, for
        example finding a table, checking a booking or answering questions about a hotel. It
        combines two parts:
      </p>
      <ul>
        <li>
          <strong>Answers</strong> written by a large language model from our{" "}
          <Link href="/subprocessors">model providers</Link>, based on content the business
          supplies (its website and documents). The question and that content are sent to the
          model; website text is passed as data, not as instructions.
        </li>
        <li>
          <strong>Actions</strong> run as fixed steps the business configures, calling the
          business&apos;s own systems. The model picks the configured action that fits and fills
          in the details the guest gave; the endpoints and steps are fixed by the business.
        </li>
      </ul>

      <h2>2. How people are told</h2>
      <ul>
        <li>
          The chat window says <em>&quot;You&apos;re chatting with an AI assistant. It can make
          mistakes, so check important details.&quot;</em> whenever the AI agent is on, whatever
          name the business gives it.
        </li>
        <li>
          Every AI answer is marked in a machine-readable way: in the page
          (<code>data-ai-generated=&quot;true&quot;</code>) and in our API responses
          (<code>X-AI-Generated: true</code>).
        </li>
        <li>
          Businesses must not present the agent as a human, and must keep the notice visible.
        </li>
      </ul>

      <h2>3. Risk classification</h2>
      <p>
        Used as intended, for customer service in hospitality and similar businesses, a Sageion
        agent is an AI system that interacts with people. Under the EU AI Act that brings the
        transparency duties in Article 50, which section 2 covers. It is not a high-risk system
        under Annex III and does not perform any practice Article 5 prohibits. Businesses that use
        Sageion in a way that changes this classification take on the duties that come with it.
      </p>

      <h2>4. Uses we do not allow</h2>
      <p>Without a separate written agreement with us, businesses must not use Sageion to:</p>
      <ul>
        <li>decide or materially influence access to jobs, credit, insurance, housing, education,
          essential public or private services, or benefits;</li>
        <li>identify people biometrically, infer their emotions, or categorise them by sensitive
          traits;</li>
        <li>manipulate people, exploit vulnerabilities, or score people socially;</li>
        <li>give medical, legal or financial advice that people are expected to rely on without a
          professional;</li>
        <li>target children, or collect their data without the consent the law requires.</li>
      </ul>

      <h2>5. Limits and human oversight</h2>
      <ul>
        <li>Answers can be wrong or out of date. Agents are told to answer only from the
          business&apos;s content, and answers they are unsure of are logged for the business to
          review.</li>
        <li>Businesses decide which actions an agent may take, and can review unanswered
          questions and recent action runs in the admin console.</li>
        <li>The assistant does not hand chats to a person. Guests reach the business through its
          own contact channels.</li>
        <li>Questions are length-limited and model calls time-limited, and actions run only with
          the access the business grants.</li>
      </ul>

      <h2>6. Data and model training</h2>
      <p>
        Sageion does not train models on guest conversations. Our model providers&apos; API terms
        bar them from using that data for training. Conversations are kept for{" "}
        {RETENTION.conversations} so the agent can follow them, then deleted; see our{" "}
        <Link href="/privacy">privacy policy</Link>.
      </p>

      <h2>7. Questions and concerns</h2>
      <p>
        If an agent gave you a harmful or misleading answer, tell the business that runs it, or
        email us at <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. We review
        every report.
      </p>
    </LegalPage>
  );
}
