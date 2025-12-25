import React from "react";
import ContactHero from "../components/contact/ContactHero";
import ContactForm from "../components/contact/ContactForm";
import { Helmet } from "react-helmet-async";
const Contact = () => {
  return (
    <>
      <Helmet>
        <title>Paval Software Company | Contact – Coimbatore IT Experts</title>
        <meta
          name="description"
          content="Get in touch with Paval Software Company in Coimbatore. Reach us via email or phone for expert web, mobile, AI & digital marketing solutions. We're ready to help."
        />
        <meta
          name="keywords"
          content="Contact Software Company, IT Service Inquiry, Digital Solutions Support, Web & App Development Contact, Contact Coimbatore Software Company, Coimbatore IT Consultation, Coimbatore Web & Mobile Solutions Contact"
        />
        <link rel="canonical" href="https://www.pavalsoftware.com/contact-us" />
      </Helmet>
      <ContactHero />
      <ContactForm />
    </>
  );
};

export default Contact;
