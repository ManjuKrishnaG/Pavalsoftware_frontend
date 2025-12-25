import ClientsScroll from "../../components/Home/ClientsScroll";
import FaqSection from "../../components/Services/WebDevelopment/FaqSection";
import ReachUs from "../../components/Services/WebDevelopment/ReachUs";
import UserExperience from "../../components/Services/WebDevelopment/UserExperience";
import WebDevelopmentHero from "../../components/Services/WebDevelopment/WebDevelopmentHero";
import WebDevelopmentIntro from "../../components/Services/WebDevelopment/WebDevelopmentIntro";
import WorkFlow from "../../components/Services/WebDevelopment/WorkFlow";
import YourPartner from "../../components/Services/WebDevelopment/YourPartner";
import { Helmet } from "react-helmet-async";
const WebSiteDevelopment = () => {
  return (
    <>
      <Helmet>
        <title>
          Paval Software Company – Responsive Web Development Coimbatore
        </title>
        <meta
          name="description"
          content="Paval Software Company in Coimbatore delivers responsive, SEO-friendly websites with AI-powered features, sustainable tech, and a seamless user experience."
        />
        <meta
          name="keywords"
          content="Responsive Web Development, SEO-Friendly Website Design, Custom Web Solutions, AI-Enhanced Web Development, Web Development Coimbatore, Coimbatore Website Design Company, AI Web Solutions Coimbatore"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/website-development"
        />
      </Helmet>
      <WebDevelopmentHero />
      <WebDevelopmentIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default WebSiteDevelopment;
