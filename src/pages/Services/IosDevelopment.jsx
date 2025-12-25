import React from "react";
import YourPartner from "../../components/Services/IosDevelopment/YourPartner";
import WorkFlow from "../../components/Services/IosDevelopment/WorkFlow";
import UserExperience from "../../components/Services/IosDevelopment/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/IosDevelopment/ReachUs";
import FaqSection from "../../components/Services/IosDevelopment/FaqSection";
import IOSDevelopmentHero from "../../components/Services/IosDevelopment/IosDevelopmentHero";
import IOSDevelopmentIntro from "../../components/Services/IosDevelopment/IosDevelopmentIntro";
import { Helmet } from "react-helmet-async";
const IOSDevelopment = () => {
  return (
    <>
      <Helmet>
        <title>Expert iOS App Development in Coimbatore</title>
        <meta
          name="description"
          content="Paval Software provides expert iOS app development from Coimbatore—building scalable, secure, user-centric mobile solutions that elevate your business."
        />
        <meta
          name="keywords"
          content="iOS app development Coimbatore, iOS developers Coimbatore, iOS mobile app development services, Hire iOS developers Coimbatore, Secure iOS app development, Scalable iOS development services, Paval Software iOS development"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/ios-development"
        />
      </Helmet>
      <IOSDevelopmentHero />
      <IOSDevelopmentIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default IOSDevelopment;
