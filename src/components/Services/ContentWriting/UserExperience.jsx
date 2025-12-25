import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/contentwriting/6.jpg";

const uiCards = [
  { title: "In-House Expertise", desc: "Dedicated teams deliver content with precision and consistent quality." },
  { title: "SEO-Integrated Content", desc: "Content optimized to rank higher and attract audiences." },
  { title: "Data-Driven Strategy", desc: "Content developed using research, insights, and advanced analytics." },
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
           Promises That Define Our Content Services
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               We at Paval Soft are known for providing the best content writing services in Coimbatore for quantifiable business growth, and we offer premium SEO content writing services.  Our internal teams guarantee quality, consistency, and scalability in all formats, including article and website content writing.
                <br />
                <br />
            With data-driven research, trend-aware content, and advanced SEO tactics, we help brands engage with consumers, increase visibility, and produce results.  Professionalism, communication, and on-time delivery are the guiding principles of our projects.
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
