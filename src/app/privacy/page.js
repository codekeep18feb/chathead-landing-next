import Link from "next/link";
import LegalPage, { V } from "../legal/LegalPage";
import { LEGAL, RETENTION } from "../legal/entity";

export const metadata = {
  title: "Privacy policy: how Sageion handles data | Sageion",
  description:
    "What personal data Sageion handles, why we process it, how long we keep it, who we share it with, and how to exercise your privacy rights.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="1 January 2027"
      intro="This policy explains what personal data Sageion handles, why, who else sees it, how long we keep it, and how to use your rights. It is written to be read, not skimmed past."
    >
      <h2>1. Who we are, and our two roles</h2>
      <p>
        Sageion is operated by <V>{LEGAL.company}</V>, <V>{LEGAL.address}</V> (&quot;Sageion&quot;,
        &quot;we&quot;). We handle personal data in two different roles:
      </p>
      <ul>
        <li>
          <strong>As controller</strong> for people who visit sageion.com or demo.sageion.com, contact us, get a first
          email from us, or hold an admin account on the Sageion platform. This policy covers that data in full.
        </li>
        <li>
          <strong>As processor</strong> (a &quot;data processor&quot; under India&apos;s DPDP Act, a
          &quot;service provider&quot; under the CCPA) for the people who chat with an AI agent a
          business runs on Sageion (&quot;guests&quot;). The business decides what the agent does
          and is responsible for that data; we act only on its instructions, under our{" "}
          <Link href="/dpa">data processing terms</Link>. If you chatted with a business&apos;s
          agent, contact that business first: we will help it answer you.
        </li>
      </ul>

      <h2>2. What we collect as controller</h2>
      <table>
        <thead>
          <tr><th>Who</th><th>Data</th><th>Why (legal basis)</th><th>How long</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Website visitors</td>
            <td>Your IP address and browser details reach the services that deliver our pages, fonts,
              icons and videos (see section 4). A visit counter is kept in your own browser&apos;s
              storage and never sent to us.</td>
            <td>Running the website (legitimate interest)</td>
            <td>We keep none of it ourselves</td>
          </tr>
          <tr>
            <td>Visitors of our demo site, demo.sageion.com</td>
            <td>Which demo pages you open, how long, and whether you used the chat (not what you
              wrote). To count you once a day, your IP address and browser name are turned into a
              code, with a key that is new every day and is then deleted. We store neither the address nor
              the name, and set no cookie.</td>
            <td>Seeing how many people the demos reach (legitimate interest). To object, turn on
              &quot;Do Not Track&quot; or Global Privacy Control in your browser: then we don&apos;t count you</td>
            <td>The code: up to 4 days. After that only daily totals, 400 days</td>
          </tr>
          <tr>
            <td>People who contact us</td>
            <td>Name, email, phone, company and your message from the contact form</td>
            <td>Answering you (legitimate interest; steps before a contract)</td>
            <td><V>{LEGAL.contactRetention}</V>, unless you become a customer</td>
          </tr>
          <tr>
            <td>People at companies we write to first</td>
            <td>Name, role, work email, company, where we found the address, and the days we wrote and
              you answered</td>
            <td>Asking your company once if Sageion is useful to it (legitimate interest)</td>
            <td>180 days after our last contact, checked every month. At once if you say no</td>
          </tr>
          <tr>
            <td>People who apply to our partner programme, and partners</td>
            <td>Name, email, company, country, website, industries and what you write in the application;
              for partners also the agreement you accepted, when, and under which name</td>
            <td>Deciding on your application (steps before a contract) and running the partnership
              (contract)</td>
            <td>One year if no partnership starts, two years after it ends</td>
          </tr>
          <tr>
            <td>Contact people our partners name</td>
            <td>Name, work email and company, given to us by a partner who tells you about it first</td>
            <td>Recording which partner introduced you and sending you their invitation (legitimate
              interest)</td>
            <td>Until you accept or the partner withdraws it, at most one year</td>
          </tr>
          <tr>
            <td>Customer admins and team members</td>
            <td>Name, email, password (stored only as a hash), tenant and app settings, sign-in
              records, and a second email address for important notices if you add one</td>
            <td>Providing the service you signed up for (contract)</td>
            <td>While the account is open, then deleted <V>{LEGAL.closedAccountDeletion}</V>, except
              what law requires us to keep (for example invoices)</td>
          </tr>
        </tbody>
      </table>
      <p>
        We do not use analytics, advertising or tracking cookies: the count on our demo site above
        works without any. We do not sell or share personal data for cross-context behavioural advertising.
      </p>

      <p>
        <strong>If you got a first email from us.</strong> We write to one person per company, about
        their work. We use a work address that your company publishes, or that you or someone we both
        know gave us; never a bought list. Answer &quot;no&quot; to the email, or write to{" "}
        <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>, and we delete your details
        and don&apos;t write again. To keep that promise we store only a fingerprint (a hash) of your
        address. You can object at any time, without giving a reason.
      </p>

      <p>
        <strong>Model results.</strong> The owner of a self-hosted install or of a Sageion Cloud account
        can choose to share how its AI model performs: counts, speed, model name and, from a
        self-hosted install, the type of hardware. It holds no guest data and does not name the
        sender. On Sageion Cloud we count these numbers only while the account owner has it
        switched on, and we keep the receipt code of a report with the account, so we could look
        up who sent it. A new report from the same Sageion Cloud account covers up to the last 90 days
        and replaces the one before: once the new one is published, we delete the old one. We review
        each report before publishing, and delete it when asked with its receipt code.
      </p>

      <h2>3. What we process for businesses (guest data)</h2>
      <p>When a business runs an AI agent on Sageion, the agent handles:</p>
      <ul>
        <li><strong>Conversations</strong>: what a guest types and the agent&apos;s replies, kept so
          the agent can follow the conversation. Deleted after {RETENTION.conversations}. On a dedicated or
          on-premises installation, storage can be switched off entirely.</li>
        <li><strong>Skill inputs</strong>: details a guest gives when the agent books, orders or
          submits something for them (for example a name, phone number or date). Passed to the
          business&apos;s own systems; our copy is deleted after {RETENTION.skillInputs}.</li>
        <li><strong>Execution history</strong>: which of the business&apos;s APIs ran, when, and
          whether it worked. Request and response contents are recorded only where the business
          turns that on. Deleted after {RETENTION.historySuccess} (successful runs) or{" "}
          {RETENTION.historyFailure} (failed runs).</li>
        <li><strong>Sign-in tokens</strong> for the business&apos;s own systems, when a guest signs
          in through the agent. Deleted after {RETENTION.guestApiTokens}.</li>
        <li><strong>Service logs</strong>, with guest text masked. Deleted after {RETENTION.logs}.</li>
      </ul>
      <p>
        Guest identifiers are chosen by the business (or are random for anonymous guests). To
        produce answers, the text of a conversation is sent to the language model provider the
        business&apos;s agent uses (see <Link href="/subprocessors">subprocessors</Link>). Under
        their API terms, those providers do not use it to train their models.
      </p>

      <h2>4. Who else sees personal data</h2>
      <p>
        We use the providers listed on our <Link href="/subprocessors">subprocessors page</Link> to
        host and run the service, send email and run language models. The website also loads fonts
        and icons from Google Fonts, jsDelivr and cdnjs (Cloudflare), and videos from YouTube in
        privacy-enhanced mode; those services see your IP address when your browser fetches from
        them. We share data with authorities only when the law requires it.
      </p>

      <h2>5. International transfers</h2>
      <p>
        Our providers may process data outside your country, including in the United States. For
        data from the EU, UK or Switzerland we rely on the European Commission&apos;s Standard
        Contractual Clauses (with the UK addendum) or an adequacy decision. Transfers from India
        follow the DPDP Act and any restrictions the Indian government publishes.
      </p>

      <h2>6. Your rights</h2>
      <p>Depending on where you live, you can ask us to:</p>
      <ul>
        <li>tell you what personal data we hold about you and give you a copy (access, portability);</li>
        <li>correct it, or complete it;</li>
        <li>delete it (erasure);</li>
        <li>restrict or object to how we use it, or withdraw consent you gave;</li>
        <li>name someone to use these rights for you if you cannot (India: nominee);</li>
        <li>not be treated differently for using these rights (California).</li>
      </ul>
      <p>
        Email <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>. We answer within
        one month (45 days for California requests) and may ask you to confirm your identity
        first. If you chatted with a business&apos;s agent, that business decides on your request;
        we give it tools to export or erase your data and will pass your request on if you send it
        to us.
      </p>
      <p>
        You can also complain to your data protection authority, or in India to the Data
        Protection Board, after first raising it with our grievance officer:{" "}
        <V>{LEGAL.grievanceOfficer}</V>.
      </p>

      <h2>7. Security</h2>
      <p>
        Data is encrypted in transit, kept separate per business, and reachable only by the
        services that need it. Read more on our <Link href="/security">security page</Link>. If a
        breach affects your data we will tell the affected business without undue delay, and
        tell you and the authorities where the law requires.
      </p>

      <h2>8. Children</h2>
      <p>
        Sageion is a business service and is not directed at children. Businesses must not use
        their agent to collect children&apos;s data without the consent the law requires.
      </p>

      <h2>9. Changes and contact</h2>
      <p>
        We will post changes here and update the date above; for significant changes we will tell
        customers by email first. Questions: <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.{" "}
        EU/UK representative: <V>{LEGAL.euRepresentative}</V>.
      </p>
    </LegalPage>
  );
}
