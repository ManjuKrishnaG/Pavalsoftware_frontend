import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/php/1.jpg";

const PHPDevelopmentHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
              Building PHP Sites With Executing Skills
            </h2>
            <p className="app-hero-para">
              We build strong, safe and high performing PHP applications at
              Pavalsoft that boost business productivity. Being the leader in
              PHP development as a Coimbatore based business hub, we are ready
              to make your new web sites the most successful in terms of speed
              and scalability as well as adaptability to fulfill your corporate
              objectives.
            </p>
            <button className="app-hero-btn">
              <a href="/contact-us" className="text-white text-decoration-none">
                Explore Us
              </a>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PHPDevelopmentHero;
