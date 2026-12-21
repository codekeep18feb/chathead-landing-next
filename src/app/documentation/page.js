// /documentation/ — rendered on the server. The docs text ships as plain HTML; only the frame
// (DocsShell: sidebar, mobile drawer) and small widgets (copy buttons, accordions, tabs, list
// toggles) run in the browser. Rendering everything in the browser made phones spend most of a
// second re-building the page after load.

import "./test.css";
import styles from "./docPageSty.module.css";
import payload from "./payload/index.js";
import ContentRenderer from "../components/documents/side_bar_content/rendering_tools";
import DocsShell from "./DocsShell";

export default function DocumentationPage() {
  return (
    <DocsShell>
      <div className={styles["content-area"]}>
        <ContentRenderer content={payload.V2} groupSections={true} />
      </div>
      <div className={styles.integration_successful}>
        <p>Congratulations! Your integration should now be successful!</p>
        <p>
          Your users can now sign up and seamlessly chat with the Admin Team, enabling two-way
          communication.
        </p>
        <p>Please contact our Support Team if you encounter any issues. Thank you!</p>
      </div>
    </DocsShell>
  );
}
