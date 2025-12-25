import React from "react";
import HeroSection from "../components/Home/HeroSection";
import ClientsScroll from "../components/Home/ClientsScroll";
import AboutUs from "../components/Home/AboutUs";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import ContactUsCard from "../components/Home/ContactUsCard";
import Portfolios from "../components/Home/Portfolios";
import Blog from "../components/Home/Blog";
import Testimonials from "../components/Home/Testimonials";
import ReachUs from "../components/Home/ReachUs";
import FaqSection from "../components/Home/FaqSection";
import Service from "../components/Home/service";
import { Helmet } from "react-helmet-async";

const home = () => {
  return (
    <>
      <Helmet>
        <title>
          Paval Software Company | Web, App & IT Solutions Coimbatore
        </title>
        <meta
          name="description"
          content="Paval Software Company in Coimbatore offers web design, mobile apps, digital marketing & custom software solutions to help businesses grow smarter."
        />
        <meta
          name="keywords"
          content="Software Development Company, Web Development Services, Mobile App Development, Digital Marketing Solutions, Software Company in Coimbatore, Web Development Coimbatore, Mobile App Development Coimbatore"
        />
        <link rel="canonical" href="https://www.pavalsoftware.com/" />
      </Helmet>
      <HeroSection />
      <ClientsScroll />
      <AboutUs />
      <Service />
      <WhyChooseUs />
      <ContactUsCard />
      {/* <Portfolios /> */}
      <Blog />
      {/* <Testimonials /> */}
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default home;
