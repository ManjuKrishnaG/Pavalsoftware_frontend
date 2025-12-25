import React from "react";
import ReachUs from "../../components/Hire/HireNativePHP/ReachUs";
import FaqSection from "../../components/Hire/HireNativePHP/FaqSection";
import HireNativePHPHero from "../../components/Hire/HireNativePHP/HireNativePHPHero";
import HireNativePHPIntro from "../../components/Hire/HireNativePHP/HireNativePHPIntro";
import HirePHPWhyChooseUs from "../../components/Hire/HireNativePHP/HirePythonWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireNavtivePHP = () => {
  return (
    <>
      <Helmet>
        <title>Hire Native PHP Developers</title>
        <meta
          name="description"
          content="Hire expert PHP developers from Paval Software for custom web apps, portals, and CMS solutions. Secure, scalable, and affordable development services."
        />
        <meta
          name="keywords"
          content="Hire PHP Developer, Native PHP Development, PHP Web Developer, Custom PHP Applications, PHP Development Services, PHP Developer India, Hire PHP Developer USA, Hire PHP Developer UK, Offshore PHP Development, Dedicated PHP Programmers, Full Stack PHP Developer"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-native-php"
        />
      </Helmet>

      <HireNativePHPHero />
      <HireNativePHPIntro />
      <HirePHPWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireNavtivePHP;
