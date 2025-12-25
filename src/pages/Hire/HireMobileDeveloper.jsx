import React from "react";
import ReachUs from "../../components/Hire/HireMobileDeveloper/ReachUs";
import FaqSection from "../../components/Hire/HireMobileDeveloper/FaqSection";
import HireMobileDeveloperHero from "../../components/Hire/HireMobileDeveloper/HireMobileDeveloperHero";
import HireMobileDeveloperIntro from "../../components/Hire/HireMobileDeveloper/HireMobileDeveloperIntro";
import HireMobileDevWhy from "../../components/Hire/HireMobileDeveloper/HireMobileDeveloperWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireMobileDevelopers = () => {
  return (
    <>
      <Helmet>
        <title>Top Mobile App Developers for Hire in Coimbatore</title>
        <meta
          name="description"
          content="Hire the best mobile app developers in Coimbatore at Paval Software. Expert-level skills in Android, iOS, and cross-platform solutions for your projects."
        />
        <meta
          name="keywords"
          content="Best mobile app developers Coimbatore, Hire mobile developer Paval, Android and iOS developers Coimbatore, Paval Software mobile hiring"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-mobile-developers"
        />
      </Helmet>

      <HireMobileDeveloperHero />
      <HireMobileDeveloperIntro />
      <HireMobileDevWhy />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireMobileDevelopers;
