import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/blockchain/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Improved Security Measures",
    desc: "Improved encryption allows security of data and transaction integrity.",
  },
  {
    icon: <FaGlobe />,
    title: "Decentralized Data Management",
    desc: "Distributed systems keeps your information safe and on hand.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Smart Contract Automation",
    desc: " Smart Contracts are self-executing contracts that can correctly and immediately execute operations.",
  },
  {
    icon: <FaReceipt  />,
    title: "Global Transaction Efficiency",
    desc: "International transactions are much faster, inexpensive and transparent.",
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
            <span className="green-dot badge-sec" /> Blockchain benefits
          </div>

          <h2 className="partner-subheading">
          Leveraging Blockchain to make an Impact on Global Business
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
