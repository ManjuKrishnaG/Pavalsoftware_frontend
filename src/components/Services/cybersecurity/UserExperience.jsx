import "../../../assets/css/services/AppDevelopment/userExperience.css";
import uxImg from "/assets/images/services/app/img5.jpg";

const uiCards = [
  { title: "Risk Assessment", desc: " Identifying vulnerabilities with precise analysis and actionable recommendations." },
  { title: "Access Control", desc: "Enforce safe user privileges to protect important business systems." },
  { title: "Network Security", desc: "Monitoring, detecting, and securing networks from external and internal attacks." },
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
            Cybersecurity Defense for Every Business Challenge
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               Paval Soft offers multilayered cybersecurity solutions tailored to organizations of any size. From data governance to business resilience, our solution keeps clients safe from the uncertainty inherent to the contemporary threat environment.
                <br />
                <br />
             Its services are accurate, forward-looking, and constructed to scale to the evolving risk.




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
