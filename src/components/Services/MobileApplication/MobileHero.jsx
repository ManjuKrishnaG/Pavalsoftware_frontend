import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/mobileapplication/1.jpg";

const MobileHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Designing Mobile Apps to Win in the Modern Business
            </h2>
            <p className="app-hero-para">
             At Pavalsoft we develop mobile applications to bring the world into reality. Being the most efficient mobile application service provider in Coimbatore, we offer expertise in making high feature, scalable and simple user applications, which work flawlessly on all platforms.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileHero;
