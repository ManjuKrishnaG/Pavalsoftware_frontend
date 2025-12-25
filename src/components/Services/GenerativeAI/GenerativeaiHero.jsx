import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/genrativeai/1.jpg";

const GenerativeaiHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Reposition Excellence Through Generative AI
            </h2>
            <p className="app-hero-para">
               Pavalsoft is amongst the finest Generative AI development firms in Coimbatore, creating impressive AI-powered solutions that create content, automate operations, and open up new imaginative and working opportunities that have never been seen before. We have knowledge of the latest AI models that can help you innovate more quickly, create personal experiences to customers and make decisions about your data confidently.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GenerativeaiHero;
