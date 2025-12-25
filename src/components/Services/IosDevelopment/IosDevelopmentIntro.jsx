import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/ios/2.jpg";
import img2 from "/assets/images/services/ios/3.jpg";

const IOSDevelopmentIntro= () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> IOS Development
          </div>
          <h2 className="webdev-intro-heading">
            Custom iOS Development Solution For Your Vision
          </h2>
          <p className="webdev-intro-para">
           Being the top iPhone development company in Coimbatore, Pavalsoft makes excellent applications which are not only elegant in design but also smooth in performance and secure. We put apps through the entire process of development, design and deployment, all of them bearing your brand identity and unsurpassed functionality. Our team of class A developers will apply the newest Apple technologies, Swift development language and Apple store compliance regulations, so your application would work beautifully and be visible in a sea of competitive iOS apps.
            <br />
            <br />
          Although stakeholders are still optimistic about one-way communications, it still makes a strong first impression and ends with an engaging conclusion.
           Our utmost considerations are user-centered designs that improve the experience and make navigation smooth leading to increased frequency of user engagement and retention rates.
            <br />
            <br /> Our iOS app solutions with quicker and quality delivery process ensures that we bring our services to the forefront, as the company of choice among firms in Coimbatore.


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

export default IOSDevelopmentIntro;
