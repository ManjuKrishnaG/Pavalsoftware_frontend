import React from "react";
import YourPartner from "../../components/Services/AppDevelopment/YourPartner";
import WorkFlow from "../../components/Services/AWSCloud/WorkFlow";
import UserExperience from "../../components/Services/AWSCloud/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/AWSCloud/ReachUs";
import FaqSection from "../../components/Services/AWSCloud/FaqSection";
import AWSCloudHero from "../../components/Services/AWSCloud/AWSCloudHero";
import AWSCloudIntro from "../../components/Services/AWSCloud/AWSCloudIntro";
import { Helmet } from "react-helmet-async";
const AWSCloud = () => {
  return (
    <>
     <Helmet>
        <title>AWS Cloud Solutions for Scalable & Secure Infrastructure</title>
        <meta
          name="description"
          content="Paval Software delivers scalable and secure AWS Cloud solutions, optimizing your business operations with expert cloud services and support."
        />
        <meta
          name="keywords"
          content="AWS Cloud services Coimbatore, Scalable cloud infrastructure, Secure AWS solutions, Cloud optimization services, Paval Software AWS Cloud services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/aws-cloud"
        />
      </Helmet>
      <AWSCloudHero />
      <AWSCloudIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default AWSCloud;
