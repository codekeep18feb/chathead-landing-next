import { retiredMetadata } from "../_retired/RetiredPage";

// Live chat with a person is switched off in the widget (client_p2a GLOBAL_FEATURE_FLAGS.live_chat),
// so this page no longer advertises it (LAND-32).
export const metadata = retiredMetadata("Page moved");

export default function Layout({ children }) {
  return children;
}
