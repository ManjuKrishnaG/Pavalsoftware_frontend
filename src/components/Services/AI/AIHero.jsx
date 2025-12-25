import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/ai/1.jpg";

const AIHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Enhancing productivity through smart insights with Smart AI Solutions 
            </h2>
            <p className="app-hero-para">
            We make things complicated into intelligent solutions with the help of the power of Artificial Intelligence at Pavalsoft. Being the finest artificial intelligence company in Coimbatore, we develop AI-based systems that foster efficiency, streamline the workflow and innovation. 
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIHero;
