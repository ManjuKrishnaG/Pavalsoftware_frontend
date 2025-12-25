import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/digitalmarketing/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Search Engine Dominance",
    desc: "Have your business noticed by the right people each and every time.",
  },
  {
    icon: <FaGlobe />,
    title: "Social Presence Engagement",
    desc: "Light up communities, entertain discussions and increase brand awareness.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Conversion-Optimized Campaigns",
    desc: "Every visit, impression and click engineered to produce an impact.",
  },
  {
    icon: <FaReceipt  />,
    title: "Data Driven Decisions",
    desc: "Decisions that do not only happen to be creative but yield results as well.",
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
            <span className="green-dot badge-sec" /> Performance-Driven Excellence
          </div>

          <h2 className="partner-subheading">
     To deliver Digital Marketing Success That Lasts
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
