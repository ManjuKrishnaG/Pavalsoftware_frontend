import React from "react";
import HirePythonDevHero from "../../components/Hire/HirePythonDev/HirePythonDevHero";
import HirePythonDevIntro from "../../components/Hire/HirePythonDev/HirePythonDevIntro";
import HirePythonWhyChooseUs from "../../components/Hire/HirePythonDev/HirePythonWhyChooseUs";
import ReachUs from "../../components/Hire/HirePythonDev/ReachUs";
import FaqSection from "../../components/Hire/HirePythonDev/FaqSection";
import { Helmet } from "react-helmet-async";
const HirePythonDev = () => {
  return (
    <>
      <Helmet>
        <title>Best Python Developers for Hire in Coimbatore</title>
        <meta
          name="description"
          content="Hire top Python developers from Paval Software in Coimbatore. Get skilled, reliable, and scalable talent for web, AI, automation, and data-driven projects."
        />
        <meta
          name="keywords"
          content="Best Python developers Coimbatore, Hire Python developer Paval, Python development services Coimbatore, Python for AI & automation, Paval Software Python hiring"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-python-developer"
        />
      </Helmet>

      <HirePythonDevHero />
      <HirePythonDevIntro />
      <HirePythonWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HirePythonDev;
