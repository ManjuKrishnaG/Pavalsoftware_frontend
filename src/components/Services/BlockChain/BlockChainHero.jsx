import "../../../assets/css/services/GameDevelopment/GameDevelopmentHero.css";
import heroBg from "/assets/images/services/blockchain/1.jpg";

const BlockChainHero = () => {
  return (
    <section className="app-hero-wrapper">
      <div
        className="app-hero-card"
        style={{ backgroundImage: `url(${heroBg})` }}>
        <div className="app-hero-overlay">
          <div className="app-hero-content">
            <h2 className="app-hero-heading">
            Transforming the Digital Transactions using Blockchain Power
            </h2>
            <p className="app-hero-para">
              Being the top blockchain development firm Coimbatore, we develop safe and decentralized applications that fit businesses that wish to take up the helm in the digital market. We provide enhanced blockchain technology, in terms of concept to deployment.
            </p>
            <button className="app-hero-btn">
               <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlockChainHero;
