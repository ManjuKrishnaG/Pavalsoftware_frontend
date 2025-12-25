import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/e-commerce/2.jpg";
import img2 from "/assets/images/services/e-commerce/3.jpg";

const ECommerceIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> E-Commerce
          </div>
          <h2 className="webdev-intro-heading">
             Your Online Sales Start here
          </h2>
          <p className="webdev-intro-para">
            Pavalsoft is one of the most acclaimed eCommerce development companies in Coimbatore because this company provides its customized solutions to businesses of all sizes. Whether you are opening a new company store or planning a large-scale retail site, our team of professional developers makes your e-commerce location safe, sensitive and conversion-inducing.
            <br />
            <br />
             Our online shopping sites are highly optimized in terms of speed, security, and higher user experience so that your customers are able to shop calmly.
            <br />
            <br /> Being the top eCommerce development service provider in Coimbatore, we incorporate state of the art technology stacks to ensure that you are one step ahead of your rivals.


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

export default ECommerceIntro;
