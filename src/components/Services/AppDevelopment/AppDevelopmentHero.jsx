import "../../../assets/css/services/AppDevelopment/appDevelopmentHero.css";
import { useState } from "react";
import heroBg from "/assets/images/AppDevelopment/1.jpg";
import QuickProposalModal from "../../model/formpopup";
import {Link} from "react-router-dom"

const AppDevelopmentHero = () => {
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
             Creating Pathways for Mobile Solutions to Inspire Achievements
            </h2>
            <p className="app-hero-para">
             As the best app development company in Coimbatore, we built un-bundled-ready apps that are secure, scalable, and customer-centric.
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

export default AppDevelopmentHero;
