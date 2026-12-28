import Link from "next/link";
import LegalPage from "../legal/LegalPage";
import { LEGAL } from "../legal/entity";

export const metadata = {
  title: "Who secures what: shared responsibility | Sageion",
  description:
    "Which parts of security and data protection Sageion takes care of and which stay with you, on Sageion Cloud and on your own servers.",
};

// The customers' copy of lambda_runtime docs/compliance/shared-responsibility-model.md (COMP-27). Change both together.
const CLOUD = [
  ["Data centres and hardware", "Through our hosting providers", "Nothing"],
  ["Platform code, updates and dependencies", "Yes", "Nothing"],
  ["Encryption in transit and at rest", "Yes", "Nothing"],
  ["Keeping customers' data apart", "Yes", "Nothing"],
  ["Admin accounts", "Our own staff's access", "Your admins and team: who has access, their passwords, removing people who leave"],
  ["Who the user is", "Checks the signed user ID when your server sends one", "Sign each user's ID on your server, keep the REST API key there, and return the user's token encrypted"],
  ["Knowledge base", "Stores it and searches it", "Decide what goes in, and only add content you have the right to use"],
  ["Skills and APIs", "Calls only the APIs you set up, and blocks calls to private network addresses", "Set them up, secure your own APIs, and give keys no more access than needed"],
  ["Your users' personal data", "Processor: time limits, export and erasure, data processing terms", "Controller: a lawful reason, telling your users, and answering their requests"],
  ["Telling users it is an AI", "The chat says so and marks its answers", "Leave that notice in place, and do not use agents for high-risk decisions"],
  ["AI model provider", "The default providers", "If you bring your own key, your own agreement with that provider"],
  ["Security incidents", "We notify you as the data processing terms say", "Notify your users and the authorities where the law asks for it"],
  ["Backups", "Your configuration", "Your own copies of the content you add"],
];

const ON_PREM = [
  ["The software", "Images, security updates and a list of their components", "Install the updates"],
  ["Servers, network and disk encryption", "An optional firewall script that blocks internet access for the containers", "Yes, including turning that script on"],
  ["TLS certificate", "The installer creates one or gets one from Let's Encrypt", "Use a trusted certificate in production and renew it"],
  ["Secrets", "Created by the installer", "Protect the server and its settings file, and change them when needed"],
  ["Backups", "Backup and restore commands", "Run them, store the copies and test a restore"],
  ["Monitoring and logs", "Health checks and log rotation", "Watch them, and keep logs as long as your policies ask"],
  ["Admin accounts", "Password rules and lockout", "Your own users and their access"],
];

function Split({ rows }) {
  return (
    <table>
      <thead>
        <tr><th>Area</th><th>Sageion</th><th>You</th></tr>
      </thead>
      <tbody>
        {rows.map(([area, ours, yours]) => (
          <tr key={area}><td>{area}</td><td>{ours}</td><td>{yours}</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export default function SharedResponsibilityPage() {
  return (
    <LegalPage
      title="Who secures what"
      updated="28 December 2026"
      intro="Some of the work of keeping an agent safe is ours and some of it is yours. This page says which is which, so nothing falls between us."
    >
      <h2>On Sageion Cloud</h2>
      <Split rows={CLOUD} />

      <h2>On your own servers</h2>
      <p>
        You run the software, so the servers, the network and the data on them are in your hands. Skills, APIs, user
        IDs and the knowledge base are shared out as in the table above.
      </p>
      <Split rows={ON_PREM} />

      <h2>Good to know</h2>
      <p>
        This page explains how the work is divided. It does not change your contract: the{" "}
        <Link href="/dpa">data processing terms</Link> and your agreement with us come first. Our hosting and model
        providers are on the <Link href="/subprocessors">subprocessors</Link> page. Questions:{" "}
        <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>.
      </p>
    </LegalPage>
  );
}
