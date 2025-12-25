import React from "react";
import "../../assets/css/Home/contactUsCard.css";

const ContactUsCard = () => {
  return (
    <section className="contact-card-wrapper">
      <div className="contact-card">
        <h2 className="contact-heading">Let’s Talk About Your Next Digital Move</h2>
        <p className="contact-desc">
         Have questions? Need a custom result?
    
          Reach out now and get started <br></br> with the leading digital results company in Coimbatore.
        </p>
        <a href="/contact-us" className="text-dark text-decoration-none contact-btn">Contact Us</a>
      </div>
    </section>
  );
};

export default ContactUsCard;
