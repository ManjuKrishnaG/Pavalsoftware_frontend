import "../../../assets/css/services/UiUx/userExperience.css";
import uxImg from "/assets/images/UI&UXDesign/6.jpg";

const uiCards = [
  { title: "Good UI Design", desc: "Navigation Intuitive, amicable navigation paths" },
  { title: "brand-harmonious UI", desc: "Fast cargo times,- lading, responsive layouts" },
  { title: "Fast Load Times", desc: "Availability for all types of users" },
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
            Crafting Experiences That Users Remember and Love
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                 At the best UI/ UX design company in Coimbatore, our thing is
                to make interfaces that don’t just look beautiful; they feel
                natural, are easy to use, and work impeccably.
                <br />
                <br />
                What We Concentrate On Good UI design. Clean, ultramodern,
                brand-harmonious UI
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
