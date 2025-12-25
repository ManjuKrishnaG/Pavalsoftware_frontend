import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/ML/1.jpg";

const MLHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Providing Smart, Scalable Machine Learning Apps to the World
            </h2>
            <p className="app-hero-para">
             Pavalsoft designs revolutionary Machine Learning capabilities that drive smarter decisions, automation and competitive growth.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MLHero;
