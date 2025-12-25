import React from "react";
import ReachUs from "../../components/Hire/HireCyber/ReachUs";
import FaqSection from "../../components/Hire/HireCyber/FaqSection";
import { Helmet } from "react-helmet-async";
import HireCyberHero from "../../components/Hire/HireCyber/HireCyberHero";
import HireCyberIntro from "../../components/Hire/HireCyber/HireCyberIntro";
import HireCyberWhyChooseUs from "../../components/Hire/HireCyber/HirePythonWhyChooseUs";
const HireCyberPage = () => {
  return (
    <>
      <Helmet>
        <title>Hire Expert AI Developers | Paval Software</title>
        <meta
          name="description"
          content="Hire AI developers from Paval Software for machine learning, NLP, and computer vision. Build smart, scalable, and cost-effective AI solutions today."
        />
        <meta
          name="keywords"
          content="Hire AI Developers, AI Developer Services, Machine Learning Developers, NLP Experts for Hire, Computer Vision Developers, Predictive Analytics Solutions, AI Solutions Provider, AI Development India, Custom AI Applications"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-ai-developers"
        />
      </Helmet>
      <HireCyberHero />
      <HireCyberIntro />
      <HireCyberWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireCyberPage;
