import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/genrativeai/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Text Generation Mastery",
    desc: "The language creation tool that can use artificial intelligence in all industries.",
  },
  {
    icon: <FaGlobe />,
    title: "Content Creation",
    desc: "Content Creation Visual imagery Visual Content Creation Beautiful branded imagery every 2 seconds.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Predictive Content Modeling",
    desc: "Predictive Content Modeling Data-based meaning forward anticipation. ",
  },
  {
    icon: <FaReceipt  />,
    title: "Custom AI Applications",
    desc: "Custom AI Applications One-of-a-kind solutions to one-of-a-kind problems.",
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
            Artificial intelligence to build the future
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
