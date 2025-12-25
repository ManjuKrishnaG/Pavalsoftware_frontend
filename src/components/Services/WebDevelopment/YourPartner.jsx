import "../../../assets/css/services/WebDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/website/img3.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Web Framework Development",
    desc: "Custom results erected with Laravel, Django, Reactjs and more.",
  },
  {
    icon: <FaGlobe />,
    title: "API Integration",
    desc: "Flawless third-party connections that enhance functionality.",
  },
  {
    icon: <FaShoppingBag />,
    title: "CMS Development",
    desc: "Easy-to-manage platforms using WordPress, Drupal & custom CMS.",
  },
  {
    icon: <FaReceipt  />,
    title: "E-Commerce Development",
    desc: "Important online stores with payment, force & order systems.",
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
            <span className="green-dot badge-sec" /> Our Web Development Services
          </div>

          <h2 className="partner-subheading">
          Discover Our Full-Stack Strength

          </h2>

          <div className="partner-cards-grid">
            {services.map((item, index) => (
              <div className="partner-card" key={index}>
                <div className="icon-wrap">{item.icon}</div>
                <div>
                  <h4 className="partner-text">{item.title}</h4>
                  <p className="partner-text">{item.desc}</p>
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
