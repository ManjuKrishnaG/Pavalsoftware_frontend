import React from "react";
import YourPartner from "../../components/Services/cybersecurity/YourPartner";
import WorkFlow from "../../components/Services/cybersecurity/WorkFlow";
import UserExperience from "../../components/Services/cybersecurity/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/cybersecurity/ReachUs";
import FaqSection from "../../components/Services/cybersecurity/FaqSection";
import { Helmet } from "react-helmet-async";
import CybersecurityIntro from "../../components/Services/cybersecurity/CybersecurityIntro";
import CybersecurityHero from "../../components/Services/cybersecurity/CybersecurityHero";
const CyberSecurity = () => {
  return (
    <>
      <Helmet>
        <title>Paval Content Writing That Captivates & Converts</title>
        <meta
          name="description"
          content="Paval Software crafts powerful content that grabs attention, tells your brand story, and turns readers into loyal customers."
        />
        <meta
          name="keywords"
          content="Content writing services, Brand storytelling, SEO content writing, Engaging content creation, Paval Software content writing"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/content-writing"
        />
      </Helmet>

      <CybersecurityHero />
      <CybersecurityIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default CyberSecurity;
