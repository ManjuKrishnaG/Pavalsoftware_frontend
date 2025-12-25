import React from "react";
import YourPartner from "../../components/Services/AI/YourPartner";
import WorkFlow from "../../components/Services/AI/WorkFlow";
import UserExperience from "../../components/Services/AI/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/AI/ReachUs";
import FaqSection from "../../components/Services/AI/FaqSection";
import AIHero from "../../components/Services/AI/AIHero";
import AIIntro from "../../components/Services/AI/AIIntro";
import { Helmet } from "react-helmet-async";
const AI = () => {
  return (
    <>
     <Helmet>
        <title>AI Solutions to Transform Your Business | Paval Software</title>
        <meta
          name="description"
          content="Unlock the power of AI with Paval Software. From machine learning to NLP, we deliver intelligent solutions that drive innovation and efficiency."
        />
        <meta
          name="keywords"
          content="AI development Coimbatore, Machine learning solutions, Natural language processing, AI-driven business solutions, Intelligent automation services, Paval Software AI services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/artificial-intelligence-ai"
        />
      </Helmet>
      <AIHero />
      <AIIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default AI;
