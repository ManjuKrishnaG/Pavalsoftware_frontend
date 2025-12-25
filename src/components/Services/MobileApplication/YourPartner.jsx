import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/mobileapplication/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Native Apps Development",
    desc: " Unparalleled speed and user satisfaction using native frameworks to build high performance iOS and Android apps.",
  },
  {
    icon: <FaGlobe />,
    title: "Cross-Platform Development",
    desc: " Develop applications to work without interruptions over various devices at minimal cost and development overhead.",
  },
  {
    icon: <FaShoppingBag />,
    title: "UI/UX App Design",
    desc: " Make mobile interfaces user friendly to increase customer retention and design it in an eye-catching manner.",
  },
  {
    icon: <FaReceipt  />,
    title: "App Maintenance & Support",
    desc: " Be able to monitor continuously, upgrade and be advised by technical support to ensure smooth performance and safety.",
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
             Customized Mobile applications to any business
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
