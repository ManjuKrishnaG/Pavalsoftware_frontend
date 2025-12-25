import React from "react";
import YourPartner from "../../components/Services/CRM/YourPartner";
import WorkFlow from "../../components/Services/CRM/WorkFlow";
import UserExperience from "../../components/Services/CRM/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/CRM/ReachUs";
import FaqSection from "../../components/Services/CRM/FaqSection";
import CRMHero from "../../components/Services/CRM/CRMHero";
import CRMIntro from "../../components/Services/CRM/CRMIntro";
import { Helmet } from "react-helmet-async";
const CRMTech = () => {
  return (
    <>
      <Helmet>
        <title>CRM Solutions to Enhance Customer Relationships</title>
        <meta
          name="description"
          content="Paval Software offers tailored CRM solutions to manage and grow your business, enhancing customer interactions and driving success."
        />
        <meta
          name="keywords"
          content="CRM solutions Coimbatore, Customer relationship management, Business growth CRM, Tailored CRM services, Paval Software CRM solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/crm"
        />
      </Helmet>
      <CRMHero />
      <CRMIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default CRMTech;
