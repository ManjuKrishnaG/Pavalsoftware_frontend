import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/wordpress/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Custom Theme Design Themes",
    desc: "Layouts that accommodate your brand with perfection.",
  },
  {
    icon: <FaGlobe />,
    title: "Sophisticated Plugin Support",
    desc: "Add functions with appropriate tools.",
  },
  {
    icon: <FaShoppingBag />,
    title: "E-commerce Solutions",
    desc: "Sell smarter with WooCommerce powered stores.",
  },
  {
    icon: <FaReceipt  />,
    title: "SEO Optimization",
    desc: "Get the most visibility, reach your target audience.",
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
            <span className="green-dot badge-sec" />  Innovative web features
          </div>

          <h2 className="partner-subheading">
            Best WordPress Websites to Boost Business to the Top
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
