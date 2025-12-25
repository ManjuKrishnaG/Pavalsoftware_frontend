import React from "react";
import BannerSec from "../components/about/bannersec";
import IntroSec from "../components/about/introsec";
import MissionSec from "../components/about/missionsec";
import VisionSec from "../components/about/vision";
import WhyChooseSec from "../components/about/whychoosesec";
import LogoSlider from "../components/about/logoslider";
import Enquiryform from "../components/about/enquiryform";
import ReachUs from "../components/about/enquiryform";
import ClientsScroll from "../components/Home/ClientsScroll";
import { Helmet } from "react-helmet-async";
const About = () => {
  return (
    <div>
        <Helmet>
        <title>
          Paval Software Company – Sustainable, Smart IT in Coimbatore
        </title>
        <meta
          name="description"
          content="Paval Software Company in Coimbatore offers sustainable, scalable AI, web, mobile & digital marketing solutions with innovation, quality & user-centric design."
        />
        <meta
          name="keywords"
          content="AI-Driven Digital Services, Web & Mobile App Development, Digital Marketing Solutions, IT Company Coimbatore, Sustainable Software Company Coimbatore, AI & Web Solutions Coimbatore"
        />
        <link rel="canonical" href="https://www.pavalsoftware.com/about-us" />
      </Helmet>
      <BannerSec />
      <IntroSec />
      <MissionSec />
      <VisionSec />
      <WhyChooseSec />
      <ClientsScroll />
      <ReachUs/>
    </div>
  );
};

export default About;
