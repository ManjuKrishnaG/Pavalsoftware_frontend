import {useState} from "react";
import "../../assets/css/Home/whyChooseUs.css";
import g1 from "/assets/images/home/g1.gif";
import g2 from "/assets/images/home/g2.gif";
import g3 from "/assets/images/home/g3.gif";
import g4 from "/assets/images/home/g4.gif";
import img7 from "/assets/images/home/img7.png";
import img8 from "/assets/images/home/img8.png";
import QuickProposalModal from "../../components/model/formpopup";
import {Link} from "react-router-dom"

const cardData = [
  {
    icon: g1,
    title: "Proven Expertise",
    desc: "Decades of experience working across different sectors globally.",
  },
  {
    icon: g2,
    title: "Customer-Centric Approach",
    desc: "We knit every result to your brand’s pretensions.",
  },
  {
    icon: g3,
    title: "Innovative Strategies",
    desc: "We use the latest tools to deliver name results.",
  },

  {
    icon: g4,
    title: "Transparent Communication",
    desc: "You’re streamlined and supported at every design stage.",
  },
];

const WhyChooseUs = () => {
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
            Who Put Your Business First!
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
                <img src={card.icon} alt={`gif${i}`} className="why-icon" />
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
                <Link className="start-card-button text-decoration-none" onClick={() => setShowModal(true)} >Start !!</Link>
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

export default WhyChooseUs;
