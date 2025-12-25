import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/mobileapplication/6.jpg";

const uiCards = [
  { title: "Expert App Team", desc: "Expert App Team Developers Clinched App Experts" },
  { title: "Custom-Tailored", desc: "Custom-Tailored Solutions-Did on Your Behalf" },
  { title: "Guaranteed On", desc: "Guaranteed On-Time Delivery- Delivery Every Time" },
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
            Why choose Pavalsoft?
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
              Pavalsoft offers something specific by the choice of a trusted mobile application development company to combine novelty, experience, and the most advanced technologies to create effective digital solutions. 
                <br />
                <br />
              We are concentrating on developing scalable and secure Android solutions which are compatible on all devices and OS versions. Whether it is planning, developing or deploying, our strategy makes your app to provide a competitive advantage by being attractive to the user and a growth to your business.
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
