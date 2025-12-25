import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/e-commerce/6.jpg";

const uiCards = [
  { title: "Development Team of Expert", desc: "Innocence motivated by innovation" },
  { title: "E-commerce Solutions", desc: "Future-ready growth" },
  { title: "Success Track Record", desc: "What counts are results" },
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
          The Reason to Pavalsoft
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                 Our expertise in online stores has made us the most reliable eCommerce development company in Coimbatore that clients can turn to as their association with innovative technology, reliability and dedication make us their first choice in online stores development.
                <br />
                <br />
                Our solutions will allow smooth navigation, safe payment gateway and optimized performance to increase customer satisfaction.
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
