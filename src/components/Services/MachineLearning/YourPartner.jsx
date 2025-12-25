import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/ML/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Predictive Analytics",
    desc: " Anticipate market trends before, empowering smarter decisions",
  },
  {
    icon: <FaGlobe />,
    title: "Natural Language Processing ",
    desc: "Respond and comprehend like humans.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Computer Vision",
    desc: "Process visual information accurately and with more precision.",
  },
  {
    icon: <FaReceipt  />,
    title: "Recommendation Systems",
    desc: "-Provision of personalised customer experience",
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
            <span className="green-dot badge-sec" /> Smart Solution Set
          </div>

          <h2 className="partner-subheading">
         Driving Intelligence with advance learning models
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
