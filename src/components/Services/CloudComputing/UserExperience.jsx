import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/cloudcomputing/6.jpg";

const uiCards = [
  { title: "Seamless Migration Support", desc: " Move workloads securely without disrupting your operations." },
  { title: "Performance Optimization Tools", desc: "Enhance efficiency and maximize cloud resource utilization." },
  { title: "24/7 Cloud Monitoring", desc: "Continuous monitoring ensures proactive issue resolution." },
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
            <span className="green-dot badge-sec" /> Cloud Deployment Solutions

          </div>

          <h2 className="ux-subtitle">
          Cloud Deployment Solutions

          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
              Paval Soft eases cloud adoption through migration, deployment, and continuous administration on AWS, Azure, GCP, and Multi-Cloud platforms.
                <br />
                <br />
             With reduced downtime, performance optimized, and security guaranteed, we enable businesses to harness cloud technology for expansion, innovation, and operational agility, enabling teams to concentrate on strategic priorities instead of infrastructure upkeep.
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
