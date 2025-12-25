import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/digitalmarketing/6.jpg";

const uiCards = [
  { title: "SEO Excellence ", desc: "Rank. Convert. Elevate" },
  { title: "It is a Paid Ads Strategy", desc: "Clicks That Count." },
  { title: "Social Media Development", desc: "Engage. Influence. Grow" },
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
            ROI Centric Digital Marketing
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                Each of the campaigns is prepared accurately to increase visibility, engagement levels and quantifiable outcomes.
                <br />
                <br />
                Market research, performance tracking or any other fitting digital solution could be considered the real stimulators of growth helping your brand to change, evolve, and prosper in the constantly changing digital world.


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
