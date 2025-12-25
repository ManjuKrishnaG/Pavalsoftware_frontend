import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/AndroidDevelopment/6.jpg";

const uiCards = [
  { title: "Getting Dramatic", desc: "Speed & Efficiencies in Performance Optimization." },
  { title: "Scalable Architecture", desc: "Future Ready Apps." },
  { title: "Intelligent Insights", desc: "Data- Driven Decisions Always." },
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
           Specialized services Selling Highlights
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                 Given that Pavalsoft is the leading android development company in Coimbatore, we provide custom services using the latest tools and advanced proficiency to provide your app with a competitive advantage.
                <br />
                <br />
                Convert your concepts into powerful android applications that users will love just as businesses will thrive on any of the devices.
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
