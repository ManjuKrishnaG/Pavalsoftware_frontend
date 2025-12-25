import React from "react";
import ReachUs from "../../components/Hire/HireJavaDev/ReachUs";
import FaqSection from "../../components/Hire/HireJavaDev/FaqSection";
import HireJavaDevHero from "../../components/Hire/HireJavaDev/HireJavaDevHero";
import HireJavaDevIntro from "../../components/Hire/HireJavaDev/HireJavaDevIntro";
import HireJavaWhyChooseUs from "../../components/Hire/HireJavaDev/HirePythonWhyChooseUs";
import { Helmet } from "react-helmet-async";
const HireJavaPage = () => {
  return (
    <>
      <Helmet>
        <title>Hire Expert Java Developers | Paval Software</title>
        <meta
          name="description"
          content="Hire skilled Java developers from Paval Software for robust backend systems, enterprise apps, web services, APIs, and microservices. Scalable, secure, and tailored to your business objectives."
        />
        <meta
          name="keywords"
          content="Hire Java Developers, Java Development Services, Enterprise Java Programmers, Backend Java Developers, Microservices Java Experts, REST API Java, Java Developers India, Hire Java Developer USA, Dedicated Java Team, Secure Java Solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/hire/hire-java-developers"
        />
      </Helmet>
      <HireJavaDevHero />
      <HireJavaDevIntro />
      <HireJavaWhyChooseUs />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default HireJavaPage;
