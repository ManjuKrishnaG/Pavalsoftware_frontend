import React from "react";
import YourPartner from "../../components/Services/DigitalMarketing/YourPartner";
import WorkFlow from "../../components/Services/DigitalMarketing/WorkFlow";
import UserExperience from "../../components/Services/DigitalMarketing/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/DigitalMarketing/ReachUs";
import FaqSection from "../../components/Services/DigitalMarketing/FaqSection";
import DigitalMarketingHero from "../../components/Services/DigitalMarketing/DigitalMarketingHero";
import DigitalMarketingIntro from "../../components/Services/DigitalMarketing/DigitalMarketingIntro";
import { Helmet } from "react-helmet-async";
const DigitalMarketing = () => {
  return (
    <>
      <Helmet>
        <title>Digital Marketing Services to Elevate Your Brand</title>
        <meta
          name="description"
          content="Paval Software offers comprehensive digital marketing solutions, including SEO, SEM, social media, and content marketing, to boost your online presence."
        />
        <meta
          name="keywords"
          content="Digital marketing services Coimbatore, SEO services, Social media marketing, Content marketing, SEM services, Paval Software digital marketing"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/digital-marketing"
        />
      </Helmet>

      <DigitalMarketingHero />
      <DigitalMarketingIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default DigitalMarketing;
