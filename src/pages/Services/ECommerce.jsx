import React from "react";
import YourPartner from "../../components/Services/ECommerce/YourPartner";
import WorkFlow from "../../components/Services/ECommerce/WorkFlow";
import UserExperience from "../../components/Services/ECommerce/UserExperience";
import ClientsScroll from "../../components/Home/ClientsScroll";
import ReachUs from "../../components/Services/ECommerce/ReachUs";
import FaqSection from "../../components/Services/ECommerce/FaqSection";
import ECommerceHero from "../../components/Services/ECommerce/EcommerceHero";
import ECommerceIntro from "../../components/Services/ECommerce/EcommerceIntro";
import { Helmet } from "react-helmet-async";
const ECommerce = () => {
  return (
    <>
     <Helmet>
        <title>Boost Your Online Sales with E-Commerce Experts | Paval Software</title>
        <meta
          name="description"
          content="Transform your store into a sales powerhouse! Paval Software crafts secure, user-friendly e-commerce platforms in Coimbatore that wow your customers."
        />
        <meta
          name="keywords"
          content="E-commerce experts Coimbatore, Boost online sales Coimbatore, Secure e-commerce platforms, User-friendly online stores, Custom online store development, Paval Software e-commerce solutions"
        />
        <link
          rel="canonical"
          href="https://www.pavalsoftware.com/services/e-commerce"
        />
      </Helmet>
      <ECommerceHero />
      <ECommerceIntro />
      <YourPartner />
      <WorkFlow />
      <UserExperience />
      <ClientsScroll />
      <ReachUs />
      <FaqSection />
    </>
  );
};

export default ECommerce;
