import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/digitalmarketing/2.jpg";
import img2 from "/assets/images/services/digitalmarketing/3.jpg";

const DigitalMarketingIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Digital Marketing
          </div>
          <h2 className="webdev-intro-heading">
            Measurable Growth in the Digital Age Driving Measurable Growth in the Digital Era
          </h2>
          <p className="webdev-intro-para">
            In the modern world of global online competition, the goal must be more than designing a site, but rather engaging the senses with measurable important contacts utilizing the web building abilities of the firm. The finest Digital marketing development Company in Coimbatore is the Pavalsoft which creates strategies that completely integrate the latest advances in marketing technologies, aspects of creative story telling and pinpointed targeting. 
            <br />
            <br />
           Whether it is SEO and PPC, social media or content marketing, we manage each of our campaigns in such a way that that session leads to a level of engagement and conversion and, ultimately, long-term brand loyalty. We are sure that the brand has a story and we ensure that your story should be heard, memorised and acted.
            <br />
            <br />  We support our campaigns with analytics, and in this way, all decisions we make increase ROI and improve your position in the market.

          </p>
          <button className="web-dev-btn-intro">
             <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
        </div>

        <div className="webdev-intro-right">
          <img src={img1} alt="intro1" className="intro-img img-top" />
          <img src={img2} alt="intro2" className="intro-img img-bottom" />
        </div>
      </div>
    </section>
  );
};

export default DigitalMarketingIntro;
