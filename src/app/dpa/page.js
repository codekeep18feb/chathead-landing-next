import Link from "next/link";
import LegalPage, { V } from "../legal/LegalPage";
import { LEGAL, RETENTION } from "../legal/entity";

export const metadata = {
  title: "Data processing terms | Sageion",
  description: "How Sageion processes guest data for customers under GDPR, India's DPDP Act and the CCPA.",
};

export default function DpaPage() {
  return (
    <LegalPage
      title="Data processing terms"
      intro="These terms apply whenever Sageion processes personal data for a customer, and form part of the customer's agreement with us. Written to meet GDPR Article 28, India's DPDP Act and the CCPA's service-provider rules. For a countersigned copy, email us."
    >
      <h2>1. Parties and roles</h2>
      <p>
        The customer is the controller (data fiduciary under the DPDP Act, &quot;business&quot;
        under the CCPA). <V>{LEGAL.company}</V> is the processor (data processor; service
        provider). Where the customer is itself a processor for its own client, we are its
        subprocessor and these terms apply the same way.
      </p>

      <h2>2. What we process</h2>
      <table>
        <tbody>
          <tr><th>Subject matter</th><td>Running AI agents the customer configures on Sageion</td></tr>
          <tr><th>Duration</th><td>The term of the customer&apos;s agreement, then deletion as in section 9</td></tr>
          <tr><th>Nature and purpose</th><td>Receiving guest messages, producing answers with a language
            model, calling the customer&apos;s APIs to complete tasks, keeping short-lived records
            so the agent can follow a conversation and the customer can diagnose failures</td></tr>
          <tr><th>Data subjects</th><td>People who chat with the customer&apos;s agent (guests);
            the customer&apos;s staff who use the admin console</td></tr>
          <tr><th>Personal data</th><td>Guest identifier chosen by the customer; conversation text;
            details a guest gives to complete a task (such as name, email, phone, booking details);
            records of which APIs ran; sign-in tokens for the customer&apos;s systems</td></tr>
          <tr><th>Special categories</th><td>None intended. The customer must not configure its
            agent to collect special-category or children&apos;s data without a lawful basis and any
            consent required</td></tr>
        </tbody>
      </table>

      <h2>3. Instructions</h2>
      <p>
        We process customer personal data only on the customer&apos;s documented instructions:
        this agreement and the customer&apos;s configuration of its agents. We tell the customer
        if we believe an instruction breaks data protection law. We do not sell or share it (as
        the CCPA defines those words), use it for any purpose other than providing the service,
        or combine it with data from other sources except as the CCPA allows.
      </p>

      <h2>4. Confidentiality</h2>
      <p>
        Everyone at Sageion who can access customer personal data is bound by confidentiality
        and accesses it only as needed to run or support the service.
      </p>

      <h2>5. Security</h2>
      <p>We maintain the measures in the annex below and review them as the service changes.</p>

      <h2>6. Subprocessors</h2>
      <p>
        The customer authorises the subprocessors on our{" "}
        <Link href="/subprocessors">subprocessors page</Link>. We give at least 30 days&apos; notice
        by email before adding one. The customer may object on reasonable data protection grounds;
        if we cannot address the objection, the customer may end the affected service and get a
        refund of prepaid fees for it. We bind each subprocessor to terms at least as protective
        as these and remain responsible for it.
      </p>

      <h2>7. Helping the customer</h2>
      <ul>
        <li>
          <strong>Guest requests.</strong> The customer can export or erase everything Sageion holds
          about a guest itself, through the privacy request API (by guest identifier, or by an
          email address or phone number the guest gave). If a guest contacts us directly we pass
          the request to the customer and do not answer it ourselves unless told to.
        </li>
        <li>
          <strong>Assessments.</strong> We give the information the customer reasonably needs for
          impact assessments and consultations with authorities.
        </li>
      </ul>

      <h2>8. Personal data breaches</h2>
      <p>
        We notify the customer without undue delay, and within <V>{LEGAL.breachNotice}</V> of
        becoming aware of a breach affecting its data, with what we know: what happened, the data
        and people affected, likely consequences, and what we are doing. We update the customer as
        we learn more and help it notify authorities and the people affected, including the Data
        Protection Board of India and data principals where the DPDP Act requires.
      </p>

      <h2>9. Retention and deletion</h2>
      <p>During the agreement, records are deleted automatically:</p>
      <ul>
        <li>conversations after {RETENTION.conversations};</li>
        <li>task details a guest gives after {RETENTION.skillInputs};</li>
        <li>execution history after {RETENTION.historySuccess} (successful) or {RETENTION.historyFailure} (failed);</li>
        <li>guest sign-in tokens for the customer&apos;s systems after {RETENTION.guestApiTokens};</li>
        <li>service logs, with guest text masked, after {RETENTION.logs}.</li>
      </ul>
      <p>
        When the agreement ends we delete the remaining customer personal data within 30 days,
        unless the customer asks for an export first or law requires us to keep it.
      </p>

      <h2>10. Audits</h2>
      <p>
        We make available the information needed to show we meet these terms, including answers
        to security questionnaires. Where that is not enough, the customer (or an independent
        auditor bound by confidentiality) may audit us once a year with 30 days&apos; notice, at
        its own cost, during business hours and without access to other customers&apos; data.
      </p>

      <h2>11. International transfers</h2>
      <p>
        Where customer personal data from the EU, EEA or Switzerland goes to a country without an
        adequacy decision, the Standard Contractual Clauses (Commission Decision 2021/914, Module
        Two, or Module Three where the customer is a processor) apply and are incorporated by
        reference, with the UK addendum for UK data. Optional clause 7 does not apply; clause 9
        option 2 applies with the notice above; the optional wording in clause 11(a) does not
        apply; for clauses 17 and 18 the law and courts of Ireland apply. Transfers from India follow the DPDP Act and any
        country restrictions the Indian government notifies.
      </p>

      <h2>12. Order of precedence and law</h2>
      <p>
        If these terms conflict with the rest of the agreement, these terms win for personal
        data. The Standard Contractual Clauses win over both. Otherwise the agreement&apos;s
        governing law applies: <V>{LEGAL.governingLaw}</V>.
      </p>

      <h2>Annex: security measures</h2>
      <h3>Access and separation</h3>
      <ul>
        <li>Every record carries its customer&apos;s identifier, and admin routes act only within
          the signed-in admin&apos;s own customer account.</li>
        <li>Service-to-service calls carry a shared internal key; browser-facing routes are limited
          to what the widget needs.</li>
        <li>Signed guest identity: the customer&apos;s server can sign each guest identifier. Where
          the customer has us require it, an unsigned or wrongly signed identifier gets no access
          to that guest&apos;s account.</li>
        <li>Admin sign-in tokens must carry an expiry; customer secrets are kept in a secrets
          store, separated per customer.</li>
      </ul>
      <h3>Data minimisation</h3>
      <ul>
        <li>Automatic deletion on the schedule in section 9.</li>
        <li>API request and response contents are recorded only where the customer turns capture on.</li>
        <li>Guest text and request headers are masked in service logs.</li>
      </ul>
      <h3>Application security</h3>
      <ul>
        <li>Tested against the OWASP API Security Top 10, ASVS level 1 and the OWASP Top 10
          for LLM applications.</li>
        <li>Outbound calls to private or internal network addresses are blocked, including after
          redirects.</li>
        <li>Customer-written templates run in a sandbox; values placed in URLs are encoded.</li>
        <li>Website text and guest questions are marked as data, not instructions, in model
          prompts; question length and model time are capped.</li>
        <li>Content an admin writes is sanitised before the widget shows it.</li>
        <li>Rate limits per visitor and per customer.</li>
      </ul>
      <h3>Transport and operations</h3>
      <ul>
        <li>HTTPS for all public endpoints.</li>
        <li>Changes go through version control and automated tests before deployment.</li>
      </ul>
    </LegalPage>
  );
}
