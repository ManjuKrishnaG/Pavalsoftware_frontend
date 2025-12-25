import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/game/6.jpg";

const uiCards = [
  { title: "Immersive World Design ", desc: "The design of worlds in games that seem real." },
  { title: "Adaptive AI Systems", desc: "NPCs that are smart enough." },
  { title: "High Impact Visuals", desc: "FX- Eye-catching graphics that are nowadays simply stunning." },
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
            <span className="green-dot badge-sec" /> Our speciality

          </div>

          <h2 className="ux-subtitle">
            Game Development Specialties
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                We work outside the box with new methods, gripping narrative and state of the art tools.
                <br />
                <br />
               We try to bring out games that are remembered by players and made in the best game development company in Coimbatore, at Pavalsoft.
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
