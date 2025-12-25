import React from "react";
import YourPartner from "../../components/Services/ContentWriting/YourPartner";
import WorkFlow from "../../components/Services/ContentWriting/WorkFlow";
import UserExperience from "../../components/Services/ContentWriting/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/ContentWriting/ReachUs";
import FaqSection from "../../components/Services/ContentWriting/FaqSection";
import ContentHero from "../../components/Services/ContentWriting/ContentHero";
import ContentIntro from "../../components/Services/ContentWriting/ContentIntro";
import { Helmet } from "react-helmet-async";
const ContentWriting = () => {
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

      <ContentHero />
      <ContentIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default ContentWriting;
