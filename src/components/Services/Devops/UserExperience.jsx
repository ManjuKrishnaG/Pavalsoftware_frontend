import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/devops/6.jpg";

const uiCards = [
  { title: "CI/CD Deployment", desc: " Deploy in Seconds" },
  { title: "Cloud DevOps Solutions", desc: "Good asymptotically scale out" },
  { title: "Performance Optimization", desc: "Speed up Apps" },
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
           DevOps Services Experts
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               At Pavalsoft, best DevOps development firm in Coimbatore, we design custom solutions to optimize the effectiveness, safety and scale of your iOS applications.
                <br />
                <br />
               Using the capability of automation, continuous integration/continuous delivery (CI/CD), and complex monitoring tools, we assist companies in gaining scalability, safety, and efficiency. 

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
