import "../../../assets/css/services/WebDevelopment/webDevelopmentIntro.css";
import img1 from "/assets/images/services/website/img1.jpg";
import img2 from "/assets/images/services/website/img2.jpg";

const WebDevelopmentIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Website Development
          </div>
          <h2 className="webdev-intro-heading">
            Pavalsoft,Your Partner in Web Innovation
          </h2>
          <p className="webdev-intro-para">
            Pavalsoft, the best web development company in Coimbatore makes
            websites that drive growth, engagement, and ROI. We combine the
            latest technologies with clean design and flawless user experience
            to produce platforms that deliver results.
            <br />
            <br />
            With over a decade of experience, our team ensures every design is
            acclimatised to business pretensions. Whether you need a static
            point, dynamic platform, or e-commerce result — we’re the trusted
            choice for businesses that demand performance.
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

export default WebDevelopmentIntro;
