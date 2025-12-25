import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/game/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Cross-Platform Development",
    desc: "Freedom of play wherever you are and at any time.",
  },
  {
    icon: <FaGlobe />,
    title: "Immersive Storytelling Methods",
    desc: "Impressive stories along with the involvement of the players.",
  },
  {
    icon: <FaShoppingBag />,
    title: "High-End Graphics ",
    desc: "Beautiful visuals produce memorable experiences.",
  },
  {
    icon: <FaReceipt  />,
    title: "Optimized Performance-",
    desc: " Slick playing to all the machines.",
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
            <span className="green-dot badge-sec" /> Game Development Features.
          </div>

          <h2 className="partner-subheading">
          The SRC Our Game Development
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
