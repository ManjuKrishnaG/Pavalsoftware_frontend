import React from "react";
import YourPartner from "../../components/Services/MachineLearning/YourPartner";
import WorkFlow from "../../components/Services/MachineLearning/WorkFlow";
import UserExperience from "../../components/Services/MachineLearning/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/MachineLearning/ReachUs";
import FaqSection from "../../components/Services/MachineLearning/FaqSection";
import MLHero from "../../components/Services/MachineLearning/MLHero";
import MLIntro from "../../components/Services/MachineLearning/MLIntro";
import { Helmet } from "react-helmet-async";
const MLPage = () => {
  return (
    <>
    <Helmet>
        <title>Smart Machine Learning Solutions for Business Growth | Paval Software</title>
        <meta
          name="description"
          content="Unlock the power of data with Paval Software's machine learning services. We build intelligent systems that learn, adapt, and drive business innovation."
        />
        <meta
          name="keywords"
          content="Machine learning development Coimbatore, AI-driven solutions, Predictive analytics, Intelligent automation, Data science services, Paval Software ML services"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/machine-learning"
        />
      </Helmet>
      <MLHero />
      <MLIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default MLPage;
