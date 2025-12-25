import React from "react";
import YourPartner from "../../components/Services/CloudComputing/YourPartner";
import WorkFlow from "../../components/Services/CloudComputing/WorkFlow";
import UserExperience from "../../components/Services/CloudComputing/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/CloudComputing/ReachUs";
import FaqSection from "../../components/Services/CloudComputing/FaqSection";
import CloudComputingHero from "../../components/Services/CloudComputing/CloudComputingHero";
import CloudComputingIntro from "../../components/Services/CloudComputing/CloudComputingIntro";
import { Helmet } from "react-helmet-async";
const CloudComputingMain = () => {
  return (
    <>
      <CloudComputingHero />
      <CloudComputingIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default CloudComputingMain;
