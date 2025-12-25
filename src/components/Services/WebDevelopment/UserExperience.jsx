import "../../../assets/css/services/WebDevelopment/userExperience.css";
import uxImg from "/assets/images/services/website/img5.jpg";

const uiCards = [
  { title: " Good UI Design", desc: "Visual thickness that builds trust." },
  {
    title: " Intuitive Navigation",
    desc: " User experience flow that convert.",
  },
  { title: "Fast cargo Times", desc: "Optimised for performance and ranking." },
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
            <span className="green-dot badge-sec" /> UX- Centric Development
          </div>

          <h2 className="ux-subtitle">
            Optimizing User Experience Across Devices
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                Being the stylish web development company in Coimbatore means
                focusing on what matters most — your druggies
                <br />
                <br />
                When you place the best web development company in Coimbatore,
                we provide seamless and intuitive digital experiences that
                operate correctly and consistently across all platforms—desktop,
                tablet and mobile.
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
