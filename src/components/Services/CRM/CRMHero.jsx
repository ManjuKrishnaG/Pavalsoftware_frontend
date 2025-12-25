import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/crm/1.jpg";

const CRMHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Powerful CRM Solutions for Smarter Business Management
            </h2>
            <p className="app-hero-para">
            With our advanced CRM, you can manage your leads, expedite sales, and improve customer interactions. Utilize a smarter, faster, and more dependable platform to automate processes, generate accurate data, and effectively expand your company.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CRMHero;
