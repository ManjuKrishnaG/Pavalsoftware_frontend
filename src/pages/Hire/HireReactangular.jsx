import React from "react";
import ReachUs from "../../components/Hire/HireReactAngular/ReachUs";
import FaqSection from "../../components/Hire/HireReactAngular/FaqSection";
import HireReactAngularHero from "../../components/Hire/HireReactAngular/HireReactAngularHero";
import HireReactAngularIntro from "../../components/Hire/HireReactAngular/HireReactAngularIntro";
import HireReactWhyChooseUs from "../../components/Hire/HireReactAngular/HirePythonWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireReactAngular = () => {
  return (
    <>
      <Helmet>
        <title>Hire Expert React & Angular Developers | Paval Software</title>
        <meta
          name="description"
          content="Hire skilled React and Angular developers from Paval Software for robust web and hybrid applications. Secure, scalable, and tailored to your business goals."
        />
        <meta
          name="keywords"
          content="Hire React Developers; Hire Angular Developers; React & Angular Development; Frontend Development Services India; Hire React Developer USA; Angular Development UK; Cross-Framework Development; Offshore React & Angular; Dedicated Frontend Developers; Web App Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-react-angular"
        />
      </Helmet>

      <HireReactAngularHero />
      <HireReactAngularIntro />
      <HireReactWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireReactAngular;
