import RetiredPage, { retiredMetadata } from "../_retired/RetiredPage";

// Old "Magic Chat" pages that became routes by accident or describe switched-off features
// (live chat with a person, lead-gen bots, etc.). Retired in LAND-32: each forwards to the
// current site and is kept out of search results. Their components are still imported
// elsewhere, so the files stay.
export const metadata = retiredMetadata("Page moved");

export default function Layout() {
  return <RetiredPage to="/" label="Sageion home" />;
}
