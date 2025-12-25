import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/iot/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Smart Device Integration",
    desc: "Connecting all the devices to one network.",
  },
  {
    icon: <FaGlobe />,
    title: "Data Analytics Platforms",
    desc: "This would help unlock the potential of real-time IoT data streams.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Cloud Based IoT Solution ",
    desc: "Secure, scalable and dependable cloud connectivity.",
  },
  {
    icon: <FaReceipt  />,
    title: "Custom IoT Applications ",
    desc: "Universe-Specific business apps.",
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
            <span className="green-dot badge-sec" /> IoT Service Spectrum

          </div>

          <h2 className="partner-subheading">
           Constructing Intelligence At All Linked Touchpoints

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
