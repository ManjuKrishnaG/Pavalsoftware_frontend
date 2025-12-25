import "../../../assets/css/services/AppDevelopment/yourPartner.css";
import partnerImg from "/assets/images/AppDevelopment/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Cross-Platform App Development",
    desc: "Build formerly, launch far and wide",
  },
  {
    icon: <FaGlobe />,
    title: "API Integration",
    desc: "flawless connectivity across platforms",
  },
  {
    icon: <FaShoppingBag />,
    title: "CMS- Connected Apps",
    desc: "Dynamic apps powered by content systems",
  },
  {
    icon: <FaReceipt  />,
    title: "E-Commerce operations",
    desc: "Scalable results for mobile commerce",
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
           Discover Our Range of App Development Services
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
