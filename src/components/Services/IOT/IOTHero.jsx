import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/iot/1.jpg";

const IOTHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Provide The Power Of IoT-empowered Connectivity 
            </h2>
            <p className="app-hero-para">
             At Pavalsoft, the Coimbatore-based leading internet of things development company, we develop innovative internet of things that enhances the inter connection of the devices and helps to streamline the processes, explore new dimensions of possibility and smarter living. 
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IOTHero;
