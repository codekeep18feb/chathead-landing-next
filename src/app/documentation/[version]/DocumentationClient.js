// The interactive frame of /documentation/<version>/: version picker and sidebars. The docs for
// the version are rendered on the server by page.js and arrive here as children.

"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import TopFilterComp from "../../components/documents/TopFilterComp";
import Sidebar from "../../components/documents/side_bar_content/Sidebar";
import { versionSlugMap } from "../payload/versionSlugMap.js";
import styles from "../docPageSty.module.css";

export default function DocumentationClient({ versionType, children }) {
  const router = useRouter();
  const selectedFilter = { app_type: null, version_type: versionType };

  // Picking another version opens that version's page (each version is its own static page).
  const handleFilter = useCallback(
    ({ version_type }) => {
      if (version_type && version_type !== versionType && versionSlugMap[version_type]) {
        router.push(`/documentation/${versionSlugMap[version_type]}/`);
      }
    },
    [router, versionType]
  );

  return (
    <div className={styles["documentation-page"]}>
      <div className={styles.doc_core_wrapper}>
        {/* Both sidebars are always rendered; CSS (1024px breakpoint) shows one, so the
            prerendered HTML does not reflow when the page script loads. */}
        <div className={`${styles.doc_sidebar} ${styles.versionDesktopOnly}`}>
          <Sidebar selectedFilter={selectedFilter} />
        </div>

        <div className={styles.rightWrap}>
          <div className={styles["main-content"]}>
            <TopFilterComp initialVersionType={versionType} setSelectedFilter={handleFilter} />
            <div className={`${styles.mobileSidebarWrapper} ${styles.versionMobileOnly}`}>
              <Sidebar selectedFilter={selectedFilter} />
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
