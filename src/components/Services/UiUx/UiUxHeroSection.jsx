import "../../../assets/css/services/UiUx/UiUxHero.css";
import heroBg from "/assets/images/UI&UXDesign/1.jpg"; 

const UiUxHeroSection = () => {
  return (
    <section className="uiux-hero-wrapper">
      <div className="uiux-hero-top align-items-start">
        <h2 className="uiux-hero-heading">
              Design That Feels Right. Looks Right. Works Right.
        </h2>
        <div className="uiux-hero-right">
          <p className="uiux-hero-para">
             As the best UI/ UX design company in Coimbatore, our charge is to combine visual brilliance with functional clarity. We make immersive interfaces that make your digital presence intuitive and memorable.
          </p>
          <button className="uiux-hero-btn">
           <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
        </div>
      </div>

      <div
        className="uiux-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="uiux-hero-overlay"></div>
      </div>
    </section>
  );
};

export default UiUxHeroSection;
