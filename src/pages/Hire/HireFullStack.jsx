import React from "react";
import HirePythonDevHero from "../../components/Hire/HirePythonDev/HirePythonDevHero";
import HirePythonDevIntro from "../../components/Hire/HirePythonDev/HirePythonDevIntro";
import ReachUs from "../../components/Hire/HireFullStack/ReachUs";
import FaqSection from "../../components/Hire/HireFullStack/FaqSection";
import HireFullStackHero from "../../components/Hire/HireFullStack/HireFullStackHero";
import HireFullStackIntro from "../../components/Hire/HireFullStack/HireFullStackIntro";
import HireFullStackChoose from "../../components/Hire/HireFullStack/HireFullStackWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireFullStackPage = () => {
  return (
    <>
      <Helmet>
        <title>Top Fullstack Developers for Hire in Coimbatore</title>
        <meta
          name="description"
          content="Hire expert Fullstack developers at Paval Software Coimbatore—proficient in both frontend and backend, delivering scalable, efficient, and secure solutions."
        />
        <meta
          name="keywords"
          content="Best Fullstack developers Coimbatore, Hire Fullstack developer Paval, Fullstack development services Coimbatore, Frontend and backend experts, Paval Software fullstack hiring"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-fullstack-developers"
        />
      </Helmet>

      <HireFullStackHero />
      <HireFullStackIntro />
      <HireFullStackChoose />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireFullStackPage;
