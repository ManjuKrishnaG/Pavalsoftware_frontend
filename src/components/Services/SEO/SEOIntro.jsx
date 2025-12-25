import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/seo/2.jpg";
import img2 from "/assets/images/services/seo/3.jpg";

const SEOIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Search Engine Optimization
          </div>
          <h2 className="webdev-intro-heading">
           Turn Your Online Presence Around with Best-Practice SEO
          </h2>
          <p className="webdev-intro-para">
           Pavalsoft added to its list of services as the most popular search engine optimization development company in Coimbatore as it also provides it to any brand to beat the competition by using the combination of on-page, off-page, and technical SEO strategies. Our aim is sustainable rankings that generate a continuous flow of traffic and ROI.

            <br />
            <br />
           First, we start our work with a thorough site audit and a competitive analysis to determine the areas of growth. We then exercise the strategic keyword targeting, site speed optimization, and write quality contents to attract the attention of both the search engine and the users.
            <br />
            <br /> Be it local SEO or international branding campaign, we make sure that each campaign is tailored to your specific business objectives and to position against competitors.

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

export default SEOIntro;
