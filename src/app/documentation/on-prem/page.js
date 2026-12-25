// /documentation/on-prem/: setting Sageion up on your own server. Same frame as /documentation/,
// its own sidebar and steps (LAND-67).

import "../test.css";
import styles from "../docPageSty.module.css";
import { onPrem } from "../payload/onPrem/index.js";
import ContentRenderer from "../../components/documents/side_bar_content/rendering_tools";
import DocsShell from "../DocsShell";

export const metadata = {
  title: "Install Sageion on your own server: on-prem guide | Sageion",
  description:
    "Run Sageion on your own Linux server with Docker: what you need, the install steps, adding the chat to your app, connecting your back end, backups and updates.",
};

export default function OnPremDocsPage() {
  return (
    <DocsShell versionType="onprem">
      <div className={styles["content-area"]}>
        <ContentRenderer content={onPrem} groupSections={true} />
      </div>
      <div className={styles.integration_successful}>
        <p>Stuck, or missing something?</p>
        <p>
          Write to <a href="mailto:support@sageion.com">support@sageion.com</a> or{" "}
          <a href="/contact_us/">talk to us</a>. A person will answer.
        </p>
      </div>
    </DocsShell>
  );
}
