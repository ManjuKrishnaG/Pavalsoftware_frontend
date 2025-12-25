import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/aws/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "AWS Cloud Migration",
    desc: "Moving seamlessly without any disturbances to the old system.",
  },
  {
    icon: <FaGlobe />,
    title: "Serverless computing",
    desc: "Learn to develop applications and focus on logic, not infrastructure.",
  },
  {
    icon: <FaShoppingBag />,
    title: "AWS DevOps Solutions ",
    desc: "Automation of work flows, accelerates work, consistent deployment.",
  },
  {
    icon: <FaReceipt  />,
    title: "Cloud Security & Compliance",
    desc: "Ensuring the security of your cloud environment all the time.",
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
            <span className="green-dot badge-sec" /> Basics of AWS

          </div>

          <h2 className="partner-subheading">
            AWS Expertise driving the Cloud Excellence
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
