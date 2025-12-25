import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/genrativeai/6.jpg";

const uiCards = [
  { title: "Expert AI Engineers.", desc: "Expert AI Engineers to build precise AI solutions." },
  { title: "End-to-End Support", desc: "End-to-End Support -Concept to launch." },
  { title: "Tested Success Rate", desc: "Quickly navigate with well-structured menus" },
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
           Why Pavalsoft?
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               Our extensive experience and ingenuity combined with excellence in precision make every Generative AI project soar.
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
