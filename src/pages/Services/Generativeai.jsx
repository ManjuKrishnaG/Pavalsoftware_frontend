import React from "react";
import YourPartner from "../../components/Services/GenerativeAI/YourPartner";
import WorkFlow from "../../components/Services/GenerativeAI/WorkFlow";
import UserExperience from "../../components/Services/GenerativeAI/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/GenerativeAI/ReachUs";
import FaqSection from "../../components/Services/GenerativeAI/FaqSection";
import GenerativeaiHero from "../../components/Services/GenerativeAI/GenerativeaiHero";
import GenerativeaiIntro from "../../components/Services/GenerativeAI/GenerativeaiIntro";
import { Helmet } from "react-helmet-async";
const GenerativeAI = () => {
  return (
    <>
    <Helmet>
        <title>Paval Generative AI Solutions to Transform Your Business</title>
        <meta
          name="description"
          content="Paval Software delivers innovative Generative AI solutions. From content generation to image synthesis, Paval’s AI models drive creativity and growth."
        />
        <meta
          name="keywords"
          content="Generative AI services, AI content generation, Image synthesis AI, Custom AI models, Paval Software Generative AI"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/generative-ai"
        />
      </Helmet>
      <GenerativeaiHero />
      <GenerativeaiIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default GenerativeAI;
