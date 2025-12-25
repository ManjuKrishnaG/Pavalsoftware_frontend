import React from "react";
import YourPartner from "../../components/Services/PhpDevelopment/YourPartner";
import WorkFlow from "../../components/Services/PhpDevelopment/WorkFlow";
import UserExperience from "../../components/Services/PhpDevelopment/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/PhpDevelopment/ReachUs";
import FaqSection from "../../components/Services/PhpDevelopment/FaqSection";
import PHPDevelopmentHero from "../../components/Services/PhpDevelopment/PhpDevelopmentHero";
import PHPDevelopmentIntro from "../../components/Services/PhpDevelopment/PhpDevelopmentIntro";
import { Helmet } from "react-helmet-async";
const PHPDevelopment = () => {
  return (
    <>
      <Helmet>
        <title>
          Top PHP Development Company in Coimbatore | Paval Software
        </title>
        <meta
          name="description"
          content="Paval Software delivers secure, custom PHP development tailored to your business. Based in Coimbatore, we power user-friendly, scalable web applications."
        />
        <meta
          name="keywords"
          content="PHP development company Coimbatore, Custom PHP development, Secure PHP solutions, PHP web application development, Hire PHP developers Coimbatore, PHP development services, Paval Software PHP development"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/php-development"
        />
      </Helmet>
      <PHPDevelopmentHero />
      <PHPDevelopmentIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default PHPDevelopment;
