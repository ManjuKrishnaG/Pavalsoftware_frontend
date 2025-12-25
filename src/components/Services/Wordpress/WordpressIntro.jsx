import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/wordpress/2.jpg";
import img2 from "/assets/images/services/wordpress/3.jpg";

const WordPressIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> WordPress
          </div>
          <h2 className="webdev-intro-heading">
           Powering Businesses through Outstanding WordPress Developments
          </h2>
          <p className="webdev-intro-para">
            Pavalsoft offers high quality WordPress development services to the developing needs of the modern companies. We develop not only exquisite looking websites, but also performance based, search engine optimized and user-friendly web sites. Our professional team makes sure all parts of the execution including the design and backend code work in tandem, to provide your customers with the most flawless digital experience possible.
            <br />
            <br />
            Being the superior WordPress development company in Coimbatore, we specialize in custom built sites that allow your brand to have its own identity, only to deliver the highest speeds and responsiveness.
            <br />
            <br />  Be it an online shop, a business web site or a creative portfolio, Pavalsoft has the experience in creating your ideas.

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

export default WordPressIntro;
