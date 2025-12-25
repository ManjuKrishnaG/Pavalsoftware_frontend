import React from "react";
import YourPartner from "../../components/Services/MobileApplication/YourPartner";
import WorkFlow from "../../components/Services/MobileApplication/WorkFlow";
import UserExperience from "../../components/Services/MobileApplication/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/MobileApplication/ReachUs";
import FaqSection from "../../components/Services/MachineLearning/FaqSection";
import MobileHero from "../../components/Services/MobileApplication/MobileHero";
import MobileIntro from "../../components/Services/MobileApplication/MobileIntro";
import { Helmet } from "react-helmet-async";
const MobileApplication = () => {
  return (
    <>
     <Helmet>
        <title>Custom Mobile App Development in Coimbatore | Paval Software</title>
        <meta
          name="description"
          content="Paval Software delivers custom, secure, and scalable mobile app development from Coimbatore, crafting user-centric iOS and Android solutions that drive business growth."
        />
        <meta
          name="keywords"
          content="Mobile app development Coimbatore, Custom mobile app development, Android app development Coimbatore, iOS app development Coimbatore, Secure scalable mobile apps, User-centric mobile app development, Paval Software mobile application services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/mobile-application"
        />
      </Helmet>
      <MobileHero />
      <MobileIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default MobileApplication;
