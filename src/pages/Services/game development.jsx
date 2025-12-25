import React from "react";
import GameDevelopmentHero from "../../components/Services/GameDevelopment/GameDevelopmentHero";
import YourPartner from "../../components/Services/GameDevelopment/YourPartner";
import WorkFlow from "../../components/Services/GameDevelopment/WorkFlow";
import UserExperience from "../../components/Services/GameDevelopment/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/GameDevelopment/ReachUs";
import FaqSection from "../../components/Services/GameDevelopment/FaqSection";
import GameDevelopmentIntro from "../../components/Services/GameDevelopment/GameDevelopmentIntro";
import { Helmet } from "react-helmet-async";
const GameDevelopment = () => {
  return (
    <>
      <Helmet>
        <title>
          Paval Software Company – AI & Sustainable Game Dev Coimbatore
        </title>
        <meta
          name="description"
          content="Paval Software Company in Coimbatore builds AI-powered, eco-friendly mobile, web & AR/VR games with scalable design, immersive UX & expert support."
        />
        <meta
          name="keywords"
          content="AI-Powered Game Development, Sustainable Game Design, Mobile & Web Game Development, AR/VR Game Solutions, Game Development Coimbatore, Coimbatore Game Design Company, Sustainable Game Dev Coimbatore"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/game-development"
        />
      </Helmet>
      <GameDevelopmentHero />
      <GameDevelopmentIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default GameDevelopment;
