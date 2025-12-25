import { useState } from "react";
import "../../../assets/css/services/WebDevelopment/webDevelopmentHero.css";
import heroImg from "/assets/images/services/website/web1.png";
import {Link} from "react-router-dom"
import QuickProposalModal from "../../model/formpopup";

const WebDevelopmentHero = () => {
   const [showModal, setShowModal] = useState(false);
  return (
    <section className="web-dev-hero-wrapper">
      <div className="web-dev-card">
        <div className="web-dev-left">
          <h2 className="web-dev-heading">
          Build Smart Solutions 
          That <br />     Power  Your 
          Business Forward
          </h2>
          <p className="web-dev-para">
           Transform your digital presence with impactful, scalable, and performance-driven websites.
          </p>
          <Link className="web-dev-btn text-white text-decoration-none" onClick={() => setShowModal(true)}>
               Explore Us</Link>
        </div>

        <div className="web-dev-right">
          <img src={heroImg} alt="Web Dev" className="web-dev-img" />
        </div>
      </div>
      <div className="web-dev-stats-card">
        <div className="stat-block">
          <h1>17K</h1>
          <p>Systems Completed</p>
        </div>
        <div className="stat-block">
          <h1>15+</h1>
          <p> Years of Experience</p>
        </div>
        <div className="stat-block">
          <h1>80%</h1>
          <p>Customer Retention</p>
        </div>
        <div className="stat-block">
          <h1>100+</h1>
          <p>Happy Clients</p>
        </div>
      </div>
      <QuickProposalModal
        show={showModal}
        onCancel={() => setShowModal(false)}
      />
    </section>
  );
};

export default WebDevelopmentHero;
