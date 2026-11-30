import React from "react";
import HeroSection from "../components/HeroSection/HeroSection";

import RoadmapNextPage from "../components/HeroSection/RoadmapNextPage";

import ClientFeatures from "../components/HeroSection/ClientFeatures/ClientFeatures";
import AdminFeatures from "../components/HeroSection/AdminFeatures/AdminFeatures";

// export const metadata = {
//   title: "Hero Section | Sageion",
//   description: "What do we solve",
// };

const HeroSectionPage = () => {
  return (
    <>
      <HeroSection />
      <div
        style={{
          boxShadow:
            "rgba(75, 207, 158, 0.4) 0px 5px, rgba(75, 207, 158, 0.3) 0px 10px, rgba(75, 207, 158, 0.2) 0px 15px, rgba(75, 207, 158, 0.1) 0px 20px, rgba(75, 207, 158, 0.05) 0px 25px",
          borderRadius: "0px 0px 80px 80px",
        }}
      >
        <ClientFeatures />

        <AdminFeatures />

        {/* <WhatWeOffer /> */}
        {/* <HowToGetStartedPage /> */}
        {/* <OverviewIntro /> */}
      </div>
      {/* <PlatformFeaturesTimeline /> */}
      {/* <ProblemsSolved /> */}
      {/* <HowDiffrentMagicChat /> */}
      {/* <TargetAudiencePage /> */}
      {/* <HowItWorksPage /> */}
      {/* <ExpectedResultsPage /> */}
      {/* <PricingPlansPage /> */}
      <RoadmapNextPage />
      {/* <WhyChooseNowPage /> */}
      {/* <EngagementSectionPage /> */}
      {/* <Hero /> */}

      <br />
      <br />
      <br />
      <br />

      <br />
      <br />
      <br />
      <br />

      <br />
      <br />
      <br />
      <br />

      {/* <HowToGetStartedPage /> */}
    </>
  );
};

export default HeroSectionPage;
