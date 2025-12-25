import "../../../assets/css/services/AppDevelopment/appDevelopmentHero.css";
import { useState } from "react";
import heroBg from "/assets/images/services/app/app-bg.jpg";
import QuickProposalModal from "../../model/formpopup";
import {Link} from "react-router-dom"

const CybersecurityHero = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Stronger Digital Protection with Smarter Cybersecurity Solutions
            </h2>
            <p className="app-hero-para">
            Stay ahead of cyber threats with Paval Soft’s advanced, reliable, and adaptive security solutions designed to safeguard businesses.
            </p>
             <Link className="web-dev-btn text-white text-decoration-none" onClick={() => setShowModal(true)}>
               Explore Us</Link>
          </div>
        </div>
      </div>
      <QuickProposalModal
        show={showModal}
        onCancel={() => setShowModal(false)}
      />
    </section>
  );
};

export default  CybersecurityHero;
