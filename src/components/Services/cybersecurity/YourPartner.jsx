import "../../../assets/css/services/AppDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/uiux/img3.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Threat Detection",
    desc: "Identifying risks early to prevent harmful cyberattacks.",
  },
  {
    icon: <FaGlobe />,
    title: "Data Protection",
    desc: "Securing sensitive information with encryption and compliance controls.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Cloud Security",
    desc: "Protecting IT infrastructures on hybrid and multi-cloud networks.",
  },
  {
    icon: <FaReceipt  />,
    title: "Incident Response",
    desc: "Fast restoration to business normalcy after security violations.",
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
            <span className="green-dot badge-sec" /> Your Partner in Digital Innovation
          </div>

          <h2 className="partner-subheading">
          Our Core Cybersecurity Service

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
