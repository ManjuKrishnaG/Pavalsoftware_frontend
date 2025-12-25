import React from "react";
import UiUxHeroSection from "../../components/Services/UiUx/UiUxHeroSection";
import UiUxIntro from "../../components/Services/UiUx/UiUxIntro";
import YourPartner from "../../components/Services/UiUx/YourPartner";
import WorkFlow from "../../components/Services/UiUx/WorkFlow";
import UserExperience from "../../components/Services/UiUx/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/UiUx/ReachUs";
import FaqSection from "../../components/Services/UiUx/FaqSection";
import { Helmet } from "react-helmet-async";
const UiUx = () => {
  return (
    <>
      <Helmet>
        <title>Paval UI/UX Designs That Delight Users & Boost Engagement</title>
        <meta
          name="description"
          content="Paval Software creates stunning UI/UX experiences that captivate users, simplify interactions, and turn visitors into loyal customers."
        />
        <meta
          name="keywords"
          content="Engaging user experiences, Intuitive interfaces, Mobile and web UI/UX, Paval Software digital design solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/ui-ux-development"
        />
      </Helmet>

      <UiUxHeroSection />
      <UiUxIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default UiUx;
