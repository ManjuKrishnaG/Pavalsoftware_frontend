import React from "react";
import ReachUs from "../../components/Hire/HireAndriodIos/ReachUs";
import FaqSection from "../../components/Hire/HireAndriodIos/FaqSection";
import HireAndriodIosHero from "../../components/Hire/HireAndriodIos/HireAndriodIosHero";
import HireAndriodIosIntro from "../../components/Hire/HireAndriodIos/HireAndriodIosIntro";
import HireAndroidWhyChooseUs from "../../components/Hire/HireAndriodIos/HireAndriodIosWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireAndriodIOS = () => {
  return (
    <>
      <Helmet>
        <title>Hire Expert Android & iOS Developers | Paval Software</title>
        <meta
          name="description"
          content="Hire skilled mobile developers from Paval Software for native Android & iOS apps or cross-platform solutions. Efficient, scalable, and tailored to your business needs."
        />
        <meta
          name="keywords"
          content="Hire Android Developer; Hire iOS Developer; Mobile App Development; Cross-Platform App Development; Native Android & iOS Developers India; Android iOS Developer USA; Offshore Mobile Development; React Native & Flutter; Dedicated Mobile Developers; Mobile App Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-android-ios"
        />
      </Helmet>

      <HireAndriodIosHero />
      <HireAndriodIosIntro />
      <HireAndroidWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireAndriodIOS;
