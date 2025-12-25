import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/cloudcomputing/1.jpg";

const CloudComputingHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Scalable Growth Through Innovative Cloud Technology
            </h2>
            <p className="app-hero-para">
           At Paval Soft, we deliver end-to-end cloud services on AWS, Azure, GCP, and Multi-Cloud platforms. Our offerings enhance scalability, improve performance, and provide security, while also minimizing operational expenditure for businesses and ensuring sustainable growth.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CloudComputingHero;
