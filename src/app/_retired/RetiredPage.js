// src/app/_retired/RetiredPage.js — stands in for old "Magic Chat" pages whose features
// (live chat with a person, lead-gen bots, etc.) are switched off. Old links still work:
// the page forwards to a current page, and search engines are told not to index it.
// The folder starts with "_" so Next does not treat it as a route.
import Link from "next/link";
import RetiredRedirect from "./RetiredRedirect";

export const retiredMetadata = (title) => ({
  title: `${title} | Sageion`,
  robots: { index: false, follow: true },
});

const OLD_PRODUCT =
  "It described an older version of our product. Sageion today runs AI agents that act for your signed-in users, inside your own software.";

export default function RetiredPage({ to = "/", label = "Sageion home", text = OLD_PRODUCT }) {
  return (
    <main style={{ maxWidth: 640, margin: "120px auto", padding: "0 24px", textAlign: "center" }}>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <RetiredRedirect to={to} />
      <h1 style={{ fontSize: 28, marginBottom: 12 }}>This page has moved</h1>
      <p style={{ fontSize: 17, lineHeight: 1.6, color: "#475569" }}>
        {text}
      </p>
      <p style={{ marginTop: 20 }}>
        <Link href={to} style={{ fontWeight: 600 }}>Go to {label} →</Link>
      </p>
    </main>
  );
}
