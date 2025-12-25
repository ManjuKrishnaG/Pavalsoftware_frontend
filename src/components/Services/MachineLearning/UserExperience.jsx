import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/ML/6.jpg";

const uiCards = [
  { title: "Artificial Intelligence", desc: "quicker performance." },
  { title: "Data Insights Platform ", desc: "Unlock value in raw data." },
  { title: "Custom Model Development", desc: "Models created to suit your requirement." },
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
            Specialized ML Services
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               Pavalsoft offers outstanding services in the domain of Machine Learning with a sole focus on the most valuable domains of growth by providing exclusive solutions to unique business with the help of industry-altered solutions.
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
