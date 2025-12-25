import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/wordpress/1.jpg";

const WordPressHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Designing Dynamic WordPress sites that Work 
            </h2>
            <p className="app-hero-para">
             Being the leading WordPress development company in Coimbatore, we plan based on functionality, scalability, and creativity so that your site is ready to engage, convert, and expand your brand.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WordPressHero;
