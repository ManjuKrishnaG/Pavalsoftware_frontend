import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/ios/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "User-friendly UI/UX Design",
    desc: "Immersive User Experiences",
  },
  {
    icon: <FaGlobe />,
    title: "Security on Apps App",
    desc: "Robust App Security",
  },
  {
    icon: <FaShoppingBag />,
    title: "High-Performance Architecture",
    desc: "Smooth App Flow",
  },
  {
    icon: <FaReceipt  />,
    title: "Uninterrupted Cloud Integration",
    desc: "Connected Anywhere at Anytime",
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
           Unbelievable Features to Enjoy a Smooth iOS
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
