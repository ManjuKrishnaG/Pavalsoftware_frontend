import "../../../assets/css/services/GameDevelopment/userExperience.css";
import uxImg from "/assets/images/services/ios/6.jpg";

const uiCards = [
  { title: "Expert Development Team:", desc: "Excellence-Committed Expert Development Team The University of Florida, 2002" },
  { title: "Creative Applications Solutions ", desc: "– Personalised to You" },
  { title: "Experience in the Industry taken as Gospel-", desc: "Approved by Many" },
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
            Pavalsoft is the choice Why
          </h2>

          <div className="ux-bottom-row">
            <div className="ux-para-card">
              <div className="green-line"></div>
              <p>
                At Pavalsoft, the leading iOS development company in Coimbatore we offer mobile solutions that are enhanced with creativity, technology and business strategy to provide you with an advantage.
                <br />
                <br />
                We engage innovative design, advanced technology and strategizing to create iOS solutions that make businesses shine in the competitive market.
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
