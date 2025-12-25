import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/devops/1.jpg";

const DevopsDevelopmentHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Smooth DevOps Solutions in the development of iOS
            </h2>
            <p className="app-hero-para">
            At Pavalsoft, the leading DevOps-outsourcing development company, in Coimbatore, we provide next-gen iOS apps at speed, security and scalability. Our approach that is based on DevOps guarantees an efficient, rapid deployment, error-free, and optimum performance.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DevopsDevelopmentHero;
