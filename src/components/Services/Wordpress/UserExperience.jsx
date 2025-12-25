import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/wordpress/6.jpg";

const uiCards = [
  { title: "Custom Development", desc: "Made to Order" },
  { title: "Security & Updates ", desc: "Always Covered" },
  { title: "Performance Optimization", desc: "Blaze the loads fast" },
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
            Features on WordPress
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                Pavalsoft has further knowledge of WordPress beyond the basic development aspect of WordPress, we design extremely personalized, performance-optimized websites that best match your company with its own vision. 
                <br />
                <br />
                Our experience in the use of WordPress enables us to incorporate all sorts of features with ease in plug-ins and new designs that sustain future developments.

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
