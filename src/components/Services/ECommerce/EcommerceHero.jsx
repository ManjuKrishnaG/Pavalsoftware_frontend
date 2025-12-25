import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/e-commerce/1.jpg";

const ECommerceHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Construction of E-commerce Solutions which Contribute to Success
            </h2>
            <p className="app-hero-para">
             We at Pavalsoft are experts in developing innovative, scalable and high performance e-commerce platforms that enable businesses to sell smarter, grow faster, and even attain global customers in a breeze.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ECommerceHero;
