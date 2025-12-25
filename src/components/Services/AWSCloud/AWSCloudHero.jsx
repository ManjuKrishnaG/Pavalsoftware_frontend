import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/aws/1.jpg";

const AWSCloudHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
             Finding the Speed: Innovation Using AWS Cloud Practices 
            </h2>
            <p className="app-hero-para">
           Being the most outstanding AWS cloud development Company in Coimbatore, We support business growth at Pavalsoft with the help of AWS Cloud by enabling businesses to scale, innovate and get ahead of their competitors.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AWSCloudHero;
