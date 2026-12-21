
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
            <p>Congratulations! Your integration should now be successful!</p>
            <p>
              Your users can now sign up and seamlessly chat with the Admin Team, enabling two-way
              communication.
            </p>
            <p>Please contact our Support Team if you encounter any issues. Thank you!</p>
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