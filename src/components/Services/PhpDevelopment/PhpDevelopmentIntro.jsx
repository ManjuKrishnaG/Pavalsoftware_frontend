import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/php/2.jpg";
import img2 from "/assets/images/services/php/3.jpg";

const PHPDevelopmentIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> PHP Development
          </div>
          <h2 className="webdev-intro-heading">
            Practical PHP Solutions to Any Business
          </h2>
          <p className="webdev-intro-para">
            Businesses trust Pavalsoft when it comes to developing fast,
            flexible and future ready web applications. We are the top php
            development company in Coimbatore, and we specialize in design and
            development of functionality, security and a pleasurable user
            experience.From small business websites to enterprise platforms, our
            PHP development service is scalable to meet your needs.
            <br />
            <br />
            Our php developers have different levels of experience, with
            frameworks, coding standards and database integration, and so your
            project is strong and scalable.
            <br />
            <br /> Be it a new site or desire to revamp an old site, our agile
            model can achieve this at a faster rate without compromising
            quality.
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

export default PHPDevelopmentIntro;
