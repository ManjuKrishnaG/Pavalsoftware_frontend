import React from "react";
import YourPartner from "../../components/Services/Wordpress/YourPartner";
import WorkFlow from "../../components/Services/Wordpress/WorkFlow";
import UserExperience from "../../components/Services/Wordpress/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/Wordpress/ReachUs";
import FaqSection from "../../components/Services/Wordpress/FaqSection";
import WordPressHero from "../../components/Services/Wordpress/WordpressHero";
import WordPressIntro from "../../components/Services/Wordpress/WordpressIntro";
import { Helmet } from "react-helmet-async";
const WordPress = () => {
  return (
    <>
     <Helmet>
        <title>Build Stunning WordPress Websites with Paval Software</title>
        <meta
          name="description"
          content="Paval Software crafts custom WordPress websites that impress users and drive growth. From dynamic themes to seamless plugins, we make your site shine."
        />
        <meta
          name="keywords"
          content="WordPress development, Custom WordPress websites, Dynamic WordPress themes, Seamless plugin integration, Paval Software WordPress solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/wordpress"
        />
      </Helmet>
      <WordPressHero />
      <WordPressIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default WordPress;
