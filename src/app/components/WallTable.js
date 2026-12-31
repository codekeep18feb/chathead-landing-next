// "The hard parts come after the demo": where a home-made agent gets stuck, and what happens with Sageion (LAND-108, from the sales deck).
// Outside facts read at the source on 2026-12-31, check them again before changing a number: AWS HTTP API integration timeout 30 s and
// Lambda timeout 1,800 s (docs.aws.amazon.com); OpenAI Assistants API shut down 26 August 2026, Agent Builder 30 November 2026.
import Link from "next/link";
import page from "../page.module.css";
import styles from "./WallTable.module.css";

const WALLS = [
  ["30 sec", "The hard timeout of an AWS HTTP API", "It cannot be raised, and a manager needs longer.", "Your own wait for each API: ten minutes, a day, your choice."],
  ["30 min", "The longest a normal AWS Lambda run may take", "So you build your own state, resume and timeout.", "The paused run is saved for you and goes on when the answer comes."],
  ["401", "The user's token expired while the work waited", "The approval arrives, and the next API call is refused.", "A fresh token comes from your login endpoint, then the work goes on."],
  ["HTML", "Every API needs its own screen, for every answer", "Hand-made pages, and one missed escape is a security hole.", "Forms, tables and buttons are put together in the dashboard. No HTML is written or saved."],
  ["1 wish", "One customer wants an extra approval", "A branch or a flag in the code that everyone uses.", "A setting in that customer's app. The others never notice."],
  ["2 in 2026", "OpenAI shut down two agent-building tools", "Assistants API in August, Agent Builder in November.", "Your APIs and your setup stay. The AI behind them can change."],
];

export default function WallTable() {
  return (
    <section className={page.storySection} aria-labelledby="the-wall">
      <div className={page.storyHeader}>
        <span className={page.storyBadge}>Building it yourself</span>
        <h2 id="the-wall" className={page.storyTitle}>
          The Hard Parts Come <span className={page.storyHighlight}>After the Demo.</span>
        </h2>
        <p className={page.storySubtitle}>A first agent is quickly made. These are the walls behind it.</p>
      </div>

      <div className={styles.table} role="table" aria-labelledby="the-wall">
        <div className={styles.head} role="row">
          <span role="columnheader">The wall</span>
          <span role="columnheader">With Sageion</span>
        </div>
        {WALLS.map(([mark, wall, why, ours]) => (
          <div key={mark} className={styles.row} role="row">
            <div className={styles.wall} role="cell">
              <strong className={styles.mark}>{mark}</strong>
              <div>
                <h3>{wall}</h3>
                <p>{why}</p>
              </div>
            </div>
            <p className={styles.ours} role="cell">{ours}</p>
          </div>
        ))}
      </div>

      <div className={page.compareCta}>
        <Link href="/why-runtime/" className={page.compareCtaLink}>Has your agent met these yet? →</Link>
      </div>
    </section>
  );
}
