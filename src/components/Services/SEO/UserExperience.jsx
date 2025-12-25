import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/seo/6.jpg";

const uiCards = [
  { title: "Technical SEO Fixes", desc: "Make Website Healthful" },
  { title: "Local SEO", desc: "Boost With a focus on your City" },
  { title: "E-Commerce SEO", desc: "Optimize Web Sales" },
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
           Special provider SEO Services
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                The key to contemporary online success is search engine optimization that will give your company a competitive edge in a crowded online environment.
                <br />
                <br />
                We can do even more than SEO keywords; we are paying attention to the technical accuracy, relevance of the content, and user experience in order to obtain sustainable development. 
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
