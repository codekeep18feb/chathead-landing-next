import RetiredPage, { retiredMetadata } from "../../_retired/RetiredPage";

// An old copy of the blog list (LAND-56). Only this path exists; anything else is a 404.
export const dynamicParams = false;
export const metadata = retiredMetadata("Page moved");

export function generateStaticParams() {
  return [{ addChat_blog: "blog" }];
}

export default function Page() {
  return <RetiredPage to="/blog/" label="the blog" />;
}
