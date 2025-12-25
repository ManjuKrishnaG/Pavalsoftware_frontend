import "../../../assets/css/services/UiUx/yourPartner.css";
import partnerImg from "/assets/images/UI&UXDesign/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Website UI Design",
    desc: "Visual systems that align with brand tone and stoner pretensions .",
  },
  {
    icon: <FaGlobe />,
    title: "Mobile App UX",
    desc: "Optimised design peregrinations for every screen and platform",
  },
  {
    icon: <FaShoppingBag />,
    title: "CMS Dashboard Design",
    desc: "Clarity for content generators and directors",
  },
  {
    icon: <FaReceipt  />,
    title: "E-Commerce UX",
    desc: "Paperback- centric interfaces that boost transformations",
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
      Design with Intent, crafted for Engagement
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
