import React from "react";
import ReachUs from "../../components/Hire/HireQA/ReachUs";
import FaqSection from "../../components/Hire/HireQA/FaqSection";
import HireQAHero from "../../components/Hire/HireQA/HireQAHero";
import HireQAIntro from "../../components/Hire/HireQA/HireQAIntro";
import HireQAWhyChooseUs from "../../components/Hire/HireQA/HireQAWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireQA = () => {
  return (
    <>
      <Helmet>
        <title>Hire Quality Analysts | Paval Software</title>
        <meta
          name="description"
          content="Hire expert Quality Analysts from Paval Software for manual & automated testing, QA strategies, performance assurance, and bug-free releases. Scalable, dependable QA solutions."
        />
        <meta
          name="keywords"
          content="Hire Quality Analyst, QA Services, Software Testing Experts, Manual QA, Automation QA, Test Automation, Quality Assurance Analysts, QA Services India, Hire QA Analyst USA, QA Outsourcing UK, Offshore QA Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-quality-analyst"
        />
      </Helmet>

      <HireQAHero />
      <HireQAIntro />
      <HireQAWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireQA;
