import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/cloudcomputing/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Scalable Infrastructure",
    desc: "Paval Soft facilitates elastic scaling, varying computing capacity up or down depending on your business requirements.",
  },
  {
    icon: <FaGlobe />,
    title: "High Security",
    desc: "We use advanced encryption, access control, and compliance features to safeguard your confidential data.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Global Accessibility",
    desc: "Access your applications and services securely from any location using our cloud offerings.",
  },
  {
    icon: <FaReceipt  />,
    title: "Cost Optimization ",
    desc: "We assist in lowering operational costs by making you pay only for the resources consumed.",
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
            <span className="green-dot badge-sec" />  Core Cloud Features


          </div>

          <h2 className="partner-subheading">Essential Benefits of Top Cloud Platforms
 Smart AI Solutions to All Companies
  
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
