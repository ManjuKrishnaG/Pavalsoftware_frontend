import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/iot/6.jpg";

const uiCards = [
  { title: "Track Record of success", desc: "Proven performance" },
  { title: "Secure by Design", desc: "Security in all layers" },
  { title: "Future-Ready Solutions", desc: "Built for tomorrow" },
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
           Why Us
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               We are the most innovative, accurate and business focused IoT development company in Coimbatore, Pavalsoft.
                <br />
                <br />
                Every single one of our apps are built to be friendly by increasing retention and engagement.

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
