import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/game/2.jpg";
import img2 from "/assets/images/services/game/3.jpg";

const GameDevelopmentIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Development of games
          </div>
          <h2 className="webdev-intro-heading">
            Creating Second Level Deeper Interactive Gaming Experiences
          </h2>
          <p className="webdev-intro-para">
            Gaming is not a kind of entertainment, it is a global business with
            the motive of innovation, technology, and creativity. At Pavalsoft
            we take the ideas and develop exciting, immersion games that reach
            out to globally located players. Being the best game development
            company in Coimbatore we are performance oriented, our game needs to
            have a story behind it and we engage the user so that the experience
            is memorable among the many games available in the market.
            <br />
            <br />
            Our development process guarantees amazing graphics, easy to use
            controller systems and optimized fun, all in games as simple as
            mobile games to the more advanced games like full 3D games.
            <br />
            <br />
            Be it as a startup or a huge studio, our experience will ensure that
            your game is geared towards success and scalability.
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

export default GameDevelopmentIntro;
