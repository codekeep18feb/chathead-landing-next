import RetiredPage, { retiredMetadata } from "../../_retired/RetiredPage";

// An August 2025 post about the old support-chat product (LAND-56).
export const metadata = retiredMetadata("Page moved");

export default function Page() {
  return <RetiredPage to="/whats-new/" label="what's new" />;
}
