
// payload/index.js explicitly: a legacy documentation/payload.js file would win for "../payload".
import payload, { versionSlugMap } from "../payload/index.js";
import ContentRenderer from "../../components/documents/side_bar_content/rendering_tools";
import styles from "../docPageSty.module.css";
import DocumentationClient from "./DocumentationClient";

// Only the paths generateStaticParams lists exist; anything else is a 404 (static export).
export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.values(versionSlugMap).map(slug => ({
    version: slug
  }));
}

export default async function DocumentationPage({ params }) {
  // Wrap params with await to satisfy Next.js
  const resolvedParams = await Promise.resolve(params);

  const versionType =
    Object.keys(versionSlugMap).find((key) => versionSlugMap[key] === resolvedParams.version) ||
    "V2";
  const content = payload[versionType];

  // Docs rendered on the server; DocumentationClient only adds the picker and sidebars.
  return (
    <DocumentationClient versionType={versionType}>
      {content ? (
        <>
          <div className={styles["content-area"]}>
            <ContentRenderer content={content} />
          </div>
          <div className={styles.integration_successful}>
            <p>You made it to the end. Stuck, or missing something?</p>
            <p>
              Write to <a href="mailto:support@sageion.com">support@sageion.com</a> or{" "}
              <a href="/contact_us/">talk to us</a>. A person will answer.
            </p>
          </div>
        </>
      ) : (
        <div className={styles.noFilterMessage}>
          Kindly select the right filters for you from top.
        </div>
      )}
    </DocumentationClient>
  );
}