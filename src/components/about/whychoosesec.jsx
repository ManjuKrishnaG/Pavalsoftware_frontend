import { useState } from "react";
import "../../assets/css/Home/whyChooseUs.css";
import g1 from "/assets/images/home/g1.gif";
import g2 from "/assets/images/home/g2.gif";
import g3 from "/assets/images/home/g3.gif";
import g4 from "/assets/images/home/g4.gif";
import img7 from "/assets/images/home/img7.png";
import img8 from "/assets/images/home/img8.png";
import QuickProposalModal from "../../components/model/formpopup";
import { Link } from "react-router-dom";

const cardData = [
  {
    icon: g1,
    title: "Proven moxie",
    desc: "Backed by times of experience as the stylish website development company in Coimbatore, we understand what works.",
  },
  {
    icon: g2,
    title: "Customer-Centric Approach",
    desc: "We hear. We map . We deliver. That’s why we’re one of the top web designing companies Coimbatore recommends.",
  },
  {
    icon: g3,
    title: "Data- Driven prosecution",
    desc: "From design to deployment, every decision is backed by analytics and sapience.",
  },
  {
    icon: g4,
    title: " Custom Design & Development",
    desc: "Every business is unique, and so is every website we make.",
  },
];

const WhyChooseSec = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <section className="why-section">
      <div className="why-container">
        <div className="why-heading">
          <div className="why-sub-card">
            <div className="why-dot green-dot badge-sec"></div> Why Choose Us
          </div>
          <h2 className="why-main-title">
            Partner with Experts
            <br />
            Who Prioritise Results!
          </h2>
        </div>

        <div className="why-content">
          <div className="why-left">
            {cardData.map((card, i) => (
              <div key={i} className="why-card">
                <div>
                  <h3 className="why-card-title">{card.title}</h3>
                  <p className="why-card-desc">{card.desc}</p>
                </div>
                <img src={card.icon} alt={`gif${i}`} className="why-icon mt-md-4" />
              </div>
            ))}
          </div>

          <div className="why-right">
            <div className="img8-wrapper">
              <img src={img8} alt="main" className="img8" />
              <img src={img7} alt="overlay" className="img7" />
            </div>
            <div className="why-start-card">
              <p className="why-start-card-text">Focused on Growth</p>
              <Link
                className="start-card-button text-decoration-none"
                onClick={() => setShowModal(true)}
              >
                Start !
              </Link>
            </div>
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

export default WhyChooseSec;
