import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/digitalmarketing/1.jpg";

const DigitalMarketingHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Creating Brands powered by Next-Gen Digital Marketing
            </h2>
            <p className="app-hero-para">
            We are the top ranked Digital marketing development company in Coimbatore with an integrated system of creativity followed by data and technology to transform the digital existence of your venture into a growth machine.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DigitalMarketingHero;
