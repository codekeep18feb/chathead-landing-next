// src/app/roadmap/page.js
import React from "react";
// ⭐ Point this import to wherever your existing RoadmapNextPage component actually lives.
// Based on your initial file dump, it was under components/HeroSection/RoadmapNextPage
import RoadmapNextPage from "../components/HeroSection/RoadmapNextPage";

export const metadata = {
  title: "Sageion roadmap: what we are building next | Sageion",
  description:
    "See what Sageion is building next for AI agents inside restaurant and hospitality software, and what has shipped recently.",
};

export default function RoadmapPage() {
  return (
    <main>
      <RoadmapNextPage />
    </main>
  );
}