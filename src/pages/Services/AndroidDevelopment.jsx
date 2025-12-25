import React from "react";
import YourPartner from "../../components/Services/Android/YourPartner";
import WorkFlow from "../../components/Services/Android/WorkFlow";
import UserExperience from "../../components/Services/Android/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/Android/ReachUs";
import FaqSection from "../../components/Services/Android/FaqSection";
import AndroidHero from "../../components/Services/Android/AndroidHero";
import AndroidIntro from "../../components/Services/Android/AndroidIntro";
import { Helmet } from "react-helmet-async";
const AndroidDevelopment = () => {
  return (
    <>
      <Helmet>
        <title>Android App Development Services | Paval Software</title>
        <meta
          name="description"
          content="Paval Software specializes in building user-friendly and high-performance Android applications tailored to your business needs."
        />
        <meta
          name="keywords"
          content="Android app development Coimbatore, Native Android apps, Mobile app development, User-friendly Android applications, Paval Software Android services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/android"
        />
      </Helmet>

      <AndroidHero />
      <AndroidIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default AndroidDevelopment;
