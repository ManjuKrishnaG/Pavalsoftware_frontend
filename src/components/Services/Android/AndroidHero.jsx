import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/AndroidDevelopment/1.jpg";

const AndroidHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
              Next Generation Android Solutions to all Infographics
            </h2>
            <p className="app-hero-para">
             The leading android application development company in Coimbatore, Pavalsoft provides efficient, scalable, and user-friendly mobile applications with which your business objectives are aligned. 
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AndroidHero;
