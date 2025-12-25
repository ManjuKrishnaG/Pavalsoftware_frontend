import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/devops/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Quicker Deployment Circles",
    desc: "Publish Without Hanging around Shorten your cycle time using continuous integration and delivery.",
  },
  {
    icon: <FaGlobe />,
    title: "Better code quality tested, trusted, reliable",
    desc: "Minimize bugs and maximize performance with the automated testing pipelines.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Improved Teamwork -Uniting into One",
    desc: "Avoid silos between the developer and operations to have an efficient workflow.",
  },
  {
    icon: <FaReceipt  />,
    title: "High Security Standards -Protect your Users",
    desc: "High Security Standards -Protect your Users",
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
            <span className="green-dot badge-sec" /> Benefits in Core DevOps

          </div>

          <h2 className="partner-subheading">
           Why iOS absolutely necessitates DevOps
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
