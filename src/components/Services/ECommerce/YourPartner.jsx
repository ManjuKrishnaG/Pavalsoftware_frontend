import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/e-commerce/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Custom-made Solutions",
    desc: " Just the right layouts that are especially designed keeping in tune with your brand's style and vision.",
  },
  {
    icon: <FaGlobe />,
    title: "Vaulted Payment Gateways",
    desc: "Strong, secure systems that will provide customer transaction safety and fluency.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Mobile-Optimized Interfaces",
    desc: "Easy to navigate designs that help shop anywhere with any device.",
  },
  {
    icon: <FaReceipt  />,
    title: "Integrated Advanced Analytics",
    desc: " Intuitive reports and insights that power intelligent decisions and profitability.",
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
            <span className="green-dot badge-sec" /> Features on Our E-commerce
          </div>

          <h2 className="partner-subheading">
            Stores with All the Features You That You Need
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
