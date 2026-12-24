import RetiredPage, { retiredMetadata } from "../_retired/RetiredPage";

// Was placeholder cards; the guides live in the documentation (LAND-56).
export const metadata = retiredMetadata("Page moved");

export default function Page() {
  return <RetiredPage to="/documentation/" label="the documentation" />;
}
