import React from "react";
import ReachUs from "../../components/Hire/HireDataScientist/ReachUs";
import FaqSection from "../../components/Hire/HireDataScientist/FaqSection";
import HireDigitalMarketingHero from "../../components/Hire/HireDigitalMarketing/HireDigitalMarketingHero";
import HireDigitalMarketingIntro from "../../components/Hire/HireDigitalMarketing/HireDigitalMarketingIntro";
import HireDataScientistHero from "../../components/Hire/HireDataScientist/HireDataScientistHero";
import HireDataScientistIntro from "../../components/Hire/HireDataScientist/HireDataScientistIntro";
import HireDataWhyChooseUs from "../../components/Hire/HireDataScientist/HirePythonWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireDataScientist = () => {
  return (
    <>
      <Helmet>
        <title>Hire Skilled Data Scientists | Paval Software</title>
        <meta
          name="description"
          content="Hire expert data scientists from Paval Software for AI, ML, predictive analytics, and big data solutions. Build smarter, data-driven strategies today."
        />
        <meta
          name="keywords"
          content="Hire Data Scientist, Data Science Experts, Machine Learning Consultants, Predictive Analytics Services, Big Data Developers, Business Intelligence Experts, Data Scientist India, Hire Data Scientist USA, Hire Data Scientist UK, Data Science Outsourcing, AI & Data Science Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-data-scientist"
        />
      </Helmet>

      <HireDataScientistHero />
      <HireDataScientistIntro />
      <HireDataWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireDataScientist;
