import "../../../assets/css/services/AppDevelopment/appDevelopmentIntro.css";
import img1 from "/assets/images/AppDevelopment/2.jpg";
import img2 from "/assets/images/AppDevelopment/3.jpg";

const AppDevelopmentIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> App Development
          </div>
          <h2 className="webdev-intro-heading">
            Partner with Experts Who Put Your Business First!
          </h2>
          <p className="webdev-intro-para">
            We’re the best app development company in Coimbatore, offering
            robust mobile app solutions across Android, iOS, hybrid, and
            cross-platform environments. With our agile development process, we
            turn ideas into feature-rich, user-friendly mobile apps that solve
            real business problems. Native and Hybrid Mobile Apps, Android & iOS
            App Development, Flutter, React Native, and Kotlin Expertise,
            Enterprise-Grade Security & Architecture.
            <br />
            <br />
            Native and Hybrid Mobile Apps Android & iOS App Development Flutter,
            Reply Native, and Kotlin Expertise Enterprise-Grade Security &
            Architecture
            <br />
            <br /> Choose the best app development company in Coimbatore to
            turn your digital vision into an important product that delivers
            results.
          </p>
          <button className="web-dev-btn-intro">
            <a href="/contact-us" className="text-white text-decoration-none">
              Explore Us
            </a>
          </button>
        </div>

        <div className="webdev-intro-right">
          <img src={img1} alt="intro1" className="intro-img img-top" />
          <img src={img2} alt="intro2" className="intro-img img-bottom" />
        </div>
      </div>
    </section>
  );
};

export default AppDevelopmentIntro;
