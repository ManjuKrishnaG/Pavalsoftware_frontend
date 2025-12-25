import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/blockchain/2.jpg";
import img2 from "/assets/images/services/blockchain/3.jpg";

const BlockChainIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Block Chain
          </div>
          <h2 className="webdev-intro-heading">
             Decentralized excellence as a Way of Changing Businesses
          </h2>
          <p className="webdev-intro-para">
            Pavalsoft is the top blockchain designing company in Coimbatore that provides secure, scalable, and futuristic blockchain solutions to all businesses globally. We cover the design of the decentralized applications (dApps) up to the building of the private and public blockchain networks, which is fully transparent, secure, and efficient.
            <br />
            <br />
            We guide the industries to integrate blockchain to remove the middlemen or third parties, improve operational efficiency, and produce the immutable digital records, which is appealing to trust.
            <br />
            <br />  Centered on blockchain, businesses will be able to transform transactions, enhance security and gain unparalleled innovation in digital transformation like never before.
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

export default BlockChainIntro;
