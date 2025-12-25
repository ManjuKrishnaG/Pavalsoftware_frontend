import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/AndroidDevelopment/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Custom UI/UX Design",
    desc: "Customer-Focused visible interfaces.",
  },
  {
    icon: <FaGlobe />,
    title: "Advanced App Security",
    desc: "the Credible, Assured Protection.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Cross-Platform ",
    desc: "Cross-Platform compatibility has the benefit of accessing every user easily.",
  },
  {
    icon: <FaReceipt  />,
    title: "Integration with API",
    desc: "Integration with API Seamlessly API integration - featured-rich app power.",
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
            <span className="green-dot badge-sec" /> What we do Best

          </div>

          <h2 className="partner-subheading">
            Groundbreaking Functionalities that make Apps successful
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
