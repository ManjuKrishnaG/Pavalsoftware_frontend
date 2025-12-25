import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/ai/6.jpg";

const uiCards = [
  { title: "Custom Developed AI", desc: "Customized to the nines" },
  { title: "AI-Powered Automation", desc: "Mass efficiency" },
  { title: "Data-Driven Insights", desc: " Better deals of business" },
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
           Expert AI Knowledge

          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               Our AI services are designed in a very specific way guaranteeing a measurable impact to business. Being the top-rated artificial intelligence company in Coimbatore, Pavalsoft provides AI competence that alters industries.
                <br />
                <br />
              Change the game with the best artificial intelligence company in Coimbatore, Pavalsoft and be the force behind the revolution in innovation.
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
