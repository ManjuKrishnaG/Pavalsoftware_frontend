import React from "react";
import ReachUs from "../../components/Hire/HireAI/ReachUs";
import FaqSection from "../../components/Hire/HireAI/FaqSection";
import HireAIHero from "../../components/Hire/HireAI/HireAIHero";
import HireAIIntro from "../../components/Hire/HireAI/HireAIIntro";
import HireAIWhyChooseUs from "../../components/Hire/HireAI/HirePythonWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireAIPage = () => {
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
      <HireAIHero />
      <HireAIIntro />
      <HireAIWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireAIPage;
