import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/seo/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "On-Page Optimization",
    desc: "Creating perfectly built-in search engine friendly pages.",
  },
  {
    icon: <FaGlobe />,
    title: "Off-Page Authority Building",
    desc: "Building brand trust using heavy backlinks.",
  },
  {
    icon: <FaShoppingBag />,
    title: "Technical SEO Mastery",
    desc: "Pinpointing and correcting problems with the site to ensure maximum crawling performance.",
  },
  {
    icon: <FaReceipt  />,
    title: "Local Search Domination",
    desc: "We will assist you gain higher ranking on local searches.",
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
            <span className="green-dot badge-sec" />The Main SEO Services
          </div>

          <h2 className="partner-subheading">
           Smart Digital Strategies to Realize Long-term Sustainability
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
