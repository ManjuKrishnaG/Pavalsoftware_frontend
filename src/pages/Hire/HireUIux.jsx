import React from "react";
import HirePythonDevHero from "../../components/Hire/HirePythonDev/HirePythonDevHero";
import HirePythonDevIntro from "../../components/Hire/HirePythonDev/HirePythonDevIntro";
import HirePythonWhyChooseUs from "../../components/Hire/HirePythonDev/HirePythonWhyChooseUs";
import ReachUs from "../../components/Hire/HirePythonDev/ReachUs";
import FaqSection from "../../components/Hire/HirePythonDev/FaqSection";
import HireUIuxHero from "../../components/Hire/HireUI/UX/HireUIuxHero";
import HireUIuxIntro from "../../components/Hire/HireUI/UX/HireUIuxIntro";
import HireUIWhyChooseUs from "../../components/Hire/HireUI/UX/HireUIuxWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireUIUX = () => {
  return (
    <>
      <Helmet>
        <title>Hire Expert UI/UX Developers | Paval Software</title>
        <meta
          name="description"
          content="Hire creative UI/UX developers from Paval Software to design user-friendly, responsive, and engaging interfaces that boost customer experience and retention."
        />
        <meta
          name="keywords"
          content="Hire UI/UX Developers; UI/UX Design Services; UX Designers for Hire; User Experience Developers; Web & App UI Designers; UI/UX Developers India; Hire UI/UX Developer USA; UI/UX Design UK; Offshore UI/UX Services; Creative UI/UX Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-ui-ux-developers"
        />
      </Helmet>

      <HireUIuxHero />
      <HireUIuxIntro />
      <HireUIWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireUIUX;
