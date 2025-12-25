import "../../../assets/css/services/AppDevelopment/userExperience.css";
import uxImg from "/assets/images/AppDevelopment/6.jpg";

const uiCards = [
  { title: "Attractive UI Design", desc: "Appealing user interface that satisfies layout balance" },
  { title: "Fast Loading Times", desc: "Compress and optimize the images for fast loading" },
  { title: "Easy to Move Around", desc: "Quickly navigate with well-structured menus" },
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
            Services focused on responsive design and seamless experience
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                As the best app development company in Coimbatore, we focus on
                providing an engaging and smooth stoner experience across mobile
                devices. Attractive UI Design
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
