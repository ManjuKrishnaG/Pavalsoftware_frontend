import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/game/1.jpg";

const GameDevelopmentHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
              Building Immersive Games To Engage Worldwide Players  
            </h2>
            <p className="app-hero-para">
           We create a visually outstanding, powerfully performing game at Pavalsoft that provides an unforgettable experience. 

            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GameDevelopmentHero;
