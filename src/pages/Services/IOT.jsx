import React from "react";
import YourPartner from "../../components/Services/IOT/YourPartner";
import WorkFlow from "../../components/Services/IOT/WorkFlow";
import UserExperience from "../../components/Services/IOT/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/IOT/ReachUs";
import FaqSection from "../../components/Services/IOT/FaqSection";
import IOTHero from "../../components/Services/IOT/IOTHero";
import IOTIntro from "../../components/Services/IOT/IOTIntro";
import { Helmet } from "react-helmet-async";
const Iot = () => {
  return (
    <>
    <Helmet>
        <title>IoT Solutions to Connect and Optimize Your Business | Paval Software</title>
        <meta
          name="description"
          content="Paval Software delivers seamless IoT ecosystems in Coimbatore, integrating devices and data for smarter operations and enhanced insights."
        />
        <meta
          name="keywords"
          content="IoT development Coimbatore, Internet of Things solutions, Device integration services, Smart business solutions, Paval Software IoT services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/internet-of-things-iot"
        />
      </Helmet>
      <IOTHero />
      <IOTIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default Iot;
