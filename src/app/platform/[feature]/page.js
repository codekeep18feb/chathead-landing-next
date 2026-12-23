import RetiredPage, { retiredMetadata } from "../../_retired/RetiredPage";

// Pages of the old chat product (LAND-56). Only these paths exist; anything else is a 404.
export const dynamicParams = false;
export const metadata = retiredMetadata("Page moved");

export function generateStaticParams() {
  return ["reactions", "delivery-reports", "live-status", "email-notifications"].map((feature) => ({ feature }));
}

export default function Page() {
  return <RetiredPage to="/platform/" label="the platform overview" />;
}
