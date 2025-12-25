import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/ios/1.jpg";

const IOSDevelopmentHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Creative Friendly iOS Apps in the Contemporary Businesses 
            </h2>
            <p className="app-hero-para">
             Pavalsoft, the leading iOS development firm based out of Coimbatore has been in the business of building high performance, user friendly and feature rich iOS applications that grow your businesses. We combine modern design and the latest technology to provide mobile solutions which will amaze users and produce measurable performance outcomes. Our iOS applications are advanced to satisfy beyond expectation whether to startups or enterprises.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IOSDevelopmentHero;
