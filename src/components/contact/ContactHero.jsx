import React from "react";
import heroBg from "/assets/images/contact/contact-bg.jpg";
import "../../assets/css/Contact/contactHero.css";
import MultiMarkerMap from "../contact/mapLocation";

const ContactHero = () => {
  return (
    <section className="contact-hero-section">
      <div
        className="contact-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="contact-hero-overlay" />
        <div className="contact-hero-text">
          <h2>
            Focused on Growth,
            Driven by <span className="primary-text">Passion.</span>
          </h2>
        </div>
      </div>

      
       {/* <div className="container mt-5">
            <div className="row">
              <div className="col-md-12">
                <div className="text-center">
                  <MultiMarkerMap />
                </div>
              </div>
            </div>
          </div> */}
    </section>
  );
};

export default ContactHero;
