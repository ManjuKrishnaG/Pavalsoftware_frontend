import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/ai/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Machine Learning models",
    desc: "Machine Learning models-Intelligent insight and correct predictions on complex character and lineages of data.",
  },
  {
    icon: <FaGlobe />,
    title: "Natural Language Processing",
    desc: " Processes language to make the experience with and communication better.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Computer Vision Systems",
    desc: "parses and analyzes visual materials to make instant and accurate decisions.",
  },
  {
    icon: <FaReceipt  />,
    title: "Predictive Analytics",
    desc: "Predictive Analytics Solutions finds out trends to inform their business strategies.",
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
            <span className="green-dot badge-sec" /> Core Services AI Driven
          </div>

          <h2 className="partner-subheading">
           Smart AI Solutions to All Companies
  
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
