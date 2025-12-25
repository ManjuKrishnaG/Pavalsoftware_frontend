import "../../../assets/css/services/GameDevelopment/yourPartner.css";
import partnerImg from "/assets/images/services/contentwriting/4.jpg";
import { FaCode,FaGlobe,FaShoppingBag ,FaReceipt   } from "react-icons/fa";

const services = [
  {
    icon: <FaCode />,
    title: "Content for Authority & Online Visibility",
    desc: "Blogs optimized with SEO boost rankings, engage targeted readers, and highlight expertise. Whitepapers and articles enhance credibility through research-backed insights.",
  },
  {
    icon: <FaGlobe />,
    title: "Copywriting with a Conversion Focus",
    desc: "Website and landing page copy merge storytelling with persuasive UX messaging. Email campaigns nurture leads, increase conversions, and foster long-term loyalty.",
  },
  {
    icon: <FaShoppingBag />,
    title: " Engagement-Driven Social & Video Content",
    desc: "Platform-specific social posts, captions, and reels build community and drive engagement. Video scripts capture attention instantly, inspiring audiences to take action.",
  },
  {
    icon: <FaReceipt  />,
    title: "Engaging and Educational Activities",
    desc: "Immersive AR/VR campaigns create impactful digital marketing experiences. Structured e-learning modules deliver engaging corporate training and effective skill-building content.",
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
            <span className="green-dot badge-sec" /> Core Strength Focus
          </div>

          <h2 className="partner-subheading">
           Expertise That Delivers High-Impact Content 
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
