import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/crm/6.jpg";

const uiCards = [
  { title: "SMB-Focused CRM", desc: "Designed specifically for small and medium businesses, addressing unique challenges and operational limitations." },
  { title: "Essential Features", desc: "Key features chosen to help SMBs manage resources efficiently and focus on what matters most." },
  { title: "Simple & Affordable", desc: "A solution-oriented, easy-to-use CRM, ideal as the first CRM for growing businesses." },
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
            <span className="green-dot badge-sec" /> Why Choose Paval Soft CRM
          </div>

          <h2 className="ux-subtitle">
                   Manage Your Business Smarter with This CRM
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
               At Paval Soft, we recognize that every expanding company has its own set of difficulties.  For this reason, we provide smart, user-friendly solutions that support teams in maintaining organization and productivity.
                <br />
                <br />
               Our CRM streamlines everyday tasks by automating processes, handling leads, tracking sales, and keeping an eye on performance.  Your team can concentrate on what really matters—closing transactions and expanding the company—with the help of real-time analytics, collaborative tools, and seamless integration.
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
