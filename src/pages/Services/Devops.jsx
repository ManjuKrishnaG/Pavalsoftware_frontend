import React from "react";
import YourPartner from "../../components/Services/Devops/YourPartner";
import WorkFlow from "../../components/Services/Devops/WorkFlow";
import UserExperience from "../../components/Services/Devops/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/Devops/ReachUs";
import FaqSection from "../../components/Services/Devops/FaqSection";
import DevopsDevelopmentHero from "../../components/Services/Devops/DevopsDevelopmentHero";
import DevopsDevelopmentIntro from "../../components/Services/Devops/DevopsDevelopmentIntro";
import { Helmet } from "react-helmet-async";
const DevOpsDevelopment = () => {
  return (
    <>
     <Helmet>
        <title>DevOps Solutions & Automation in Coimbatore | Paval Software</title>
        <meta
          name="description"
          content="Paval Software provides tailored DevOps services in Coimbatore—from CI/CD pipelines and cloud automation to monitoring and scalable infrastructure—for efficient, secure delivery."
        />
        <meta
          name="keywords"
          content="DevOps services Coimbatore, DevOps automation company Coimbatore, CI/CD pipeline services, Cloud automation and DevOps, Infrastructure automation DevOps, DevOps and monitoring services, Paval Software DevOps solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/devops"
        />
      </Helmet>
      <DevopsDevelopmentHero />
      <DevopsDevelopmentIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default DevOpsDevelopment;
