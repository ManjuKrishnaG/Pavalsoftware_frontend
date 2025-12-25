import React from "react";
import AppDevelopmentHero from "../../components/Services/AppDevelopment/AppDevelopmentHero";
import AppDevelopmentIntro from "../../components/Services/AppDevelopment/AppDevelopmentIntro";
import YourPartner from "../../components/Services/AppDevelopment/YourPartner";
import WorkFlow from "../../components/Services/AppDevelopment/WorkFlow";
import UserExperience from "../../components/Services/AppDevelopment/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/AppDevelopment/ReachUs";
import FaqSection from "../../components/Services/AppDevelopment/FaqSection";
import { Helmet } from "react-helmet-async";
const AppDevelopment = () => {
  return (
    <>
      <Helmet>
        <title>Best Android App Development Company in Coimbatore</title>
        <meta
          name="description"
          content="Paval Software is the best Android app development company in Coimbatore, creating secure, scalable, and user-friendly mobile apps that fuel growth."
        />
        <meta
          name="keywords"
          content="Best Android app development company Coimbatore, Paval Android development, Secure mobile apps, Scalable Android solutions, Paval Software Android apps"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/app-development"
        />
      </Helmet>

      <AppDevelopmentHero />
      <AppDevelopmentIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default AppDevelopment;
