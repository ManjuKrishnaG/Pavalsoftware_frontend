import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/crm/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Automation Enabled",
    desc: "Automate leads, assignments, and focus on key tasks.",
  },
  {
    icon: <FaGlobe />,
    title: "Manual Entry Reduced",
    desc: "Send quotes quickly and manage your pipeline easily.",
  },
  {
    icon: <FaShoppingBag />,
    title: "AI Lead Scoring",
    desc: "Prioritize leads efficiently with smart AI scoring insights.",
  },
  {
    icon: <FaReceipt  />,
    title: "Lead Management",
    desc: "Handle, nurture, and track all leads in one place.",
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
            <span className="green-dot badge-sec" /> Sales Optimization
          </div>

          <h2 className="partner-subheading">
           CRM Features That Simplify Your Sales Process 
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
