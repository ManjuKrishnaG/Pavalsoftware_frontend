import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/php/6.jpg";

const uiCards = [
  { title: "E-Commerce Stores", desc: "E-Commerce Stores, The Motor of Online Shopping" },
  { title: "Corporate Websites", desc: "Presentation of business credibility." },
  { title: "Custom Portals", desc: "Provision of Intelligent operations." },
];

const UserExperience = () => {
  return (
    <section className="ux-section">
      <div className="ux-container">
        <div className="ux-left">
          <img src={uxImg} alt="UX" className="ux-img" />
        </div>

        <div className="ux-right">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Optimizing User Experience
            Across Devices
          </div>

          <h2 className="ux-subtitle">
            Industries We Serve
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                Being the top php development company in Coimbatore Pavalsoft has been providing innovative php solutions to all businesses in all industries.
                <br />
                <br />
                We integrate the technical ability with the creative minds to build bespoke solutions in PHP that ensures good user experience and growth.

              </p>
            </div>

            <div className="ux-feature-cards">
              {uiCards.map((item, i) => (
                <div className="ux-feature-card" key={i}>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserExperience;
