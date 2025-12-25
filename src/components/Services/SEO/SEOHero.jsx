import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/seo/1.jpg";

const SEOHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Increase Your Rankings through Data-Driven SEO Tactics 
            </h2>
            <p className="app-hero-para">
            The combination of technical expertise, quality creative content, and advanced analytics can be used to guarantee measurable growth as the leading development company in Search Engine Optimization in Coimbatore.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SEOHero;
