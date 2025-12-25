import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/php/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Custom Web Applications",
    desc: "That they need to be tailored to your particular business requirements.",
  },
  {
    icon: <FaGlobe />,
    title: "Database-Driven Solutions",
    desc: "Safe, quick and performance-oriented.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Third Party API Integrations",
    desc: " Integrate with any platform easily.",
  },
  {
    icon: <FaReceipt  />,
    title: "Responsive Front-End Designs",
    desc: "Simplified to work best with every browser and device.",
  },
];

const YourPartner = () => {
  return (
    <section className="your-partner-section">
      <div className="your-partner-container">
        <div className="your-partner-left">
          <img src={partnerImg} alt="partner" className="partner-img" />
        </div>

        <div className="your-partner-right">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> PHP Development Features
          </div>

          <h2 className="partner-subheading">
          What Our PHP Development is All About/ Strengths
          </h2>

          <div className="partner-cards-grid">
            {services.map((item, index) => (
              <div className="partner-card" key={index}>
                <div className="icon-wrap">{item.icon}</div>
                <div >
                  <h4 className="partner-text">{item.title}</h4>
                  <p className="text-dark partner-text">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default YourPartner;
