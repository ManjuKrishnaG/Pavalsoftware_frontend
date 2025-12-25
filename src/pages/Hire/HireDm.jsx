import React from "react";
import ReachUs from "../../components/Hire/HireDigitalMarketing/ReachUs";
import FaqSection from "../../components/Hire/HireDigitalMarketing/FaqSection";
import HireDigitalMarketingHero from "../../components/Hire/HireDigitalMarketing/HireDigitalMarketingHero";
import HireDigitalMarketingIntro from "../../components/Hire/HireDigitalMarketing/HireDigitalMarketingIntro";
import HireDMWhyChooseUs from "../../components/Hire/HireDigitalMarketing/HireDigitalMarketingWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireDigitalMarketing = () => {
  return (
    <>
      <Helmet>
        <title>Hire Expert Digital Marketers | Paval Software</title>
        <meta
          name="description"
          content="Hire top-tier digital marketing experts from Paval Software for SEO, SEM, social media, content, PPC, and analytics. Tailored strategies for growth, engagement, and ROI."
        />
        <meta
          name="keywords"
          content="Hire Digital Marketing, Digital Marketing Services, SEO & SEM Experts, Social Media Marketing, PPC Specialists, Content Marketing Agency, Analytics & Marketing India, Hire Digital Marketer USA, Digital Marketing UK, Offshore Digital Marketing, Online Marketing Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-digital-marketing"
        />
      </Helmet>

      <HireDigitalMarketingHero />
      <HireDigitalMarketingIntro />
      <HireDMWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireDigitalMarketing;
