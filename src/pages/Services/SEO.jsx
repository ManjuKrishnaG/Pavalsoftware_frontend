import React from "react";
import YourPartner from "../../components/Services/SEO/YourPartner";
import WorkFlow from "../../components/Services/SEO/WorkFlow";
import UserExperience from "../../components/Services/SEO/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/SEO/ReachUs";
import FaqSection from "../../components/Services/SEO/FaqSection";
import SEOHero from "../../components/Services/SEO/SEOHero";
import SEOIntro from "../../components/Services/SEO/SEOIntro";
import { Helmet } from "react-helmet-async";
const SEOPage = () => {
  return (
    <>
     <Helmet>
        <title>Top SEO Services in Coimbatore</title>
        <meta
          name="description"
          content="Boost your online visibility with Paval Software's expert SEO services. We employ data-driven strategies to enhance your website's ranking and drive organic traffic."
        />
        <meta
          name="keywords"
          content="SEO services Coimbatore, Search engine optimization, Organic traffic growth, Website ranking improvement, Paval Software SEO services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/search-engine-optimization-seo"
        />
      </Helmet>
      <SEOHero />
      <SEOIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default SEOPage;
