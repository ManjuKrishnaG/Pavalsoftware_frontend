import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/iot/2.jpg";
import img2 from "/assets/images/services/iot/3.jpg";

const IOTIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Internet Of Things
          </div>
          <h2 className="webdev-intro-heading">
            Creating Smarter, Connected Future
          </h2>
          <p className="webdev-intro-para">
            The Internet of Things is changing how the world functions transforming businesses, homes and industries into more intelligent, efficient and more connected. Being the top internet of things development firm in Coimbatore, Pavalsoft provides the superior IoT solutions that tie together devices, capture insightful data, and shape real-time decision-making. We have designed our development strategy by integrating a high level of hardware with a high level of intelligence in software so that the lines of communication get thinner and do not need as much hardware.
            <br />
            <br />
            We create IoT ecosystems which are specific to your industry and have compatibility, security and give scalability to grow in the future.
            <br />
            <br />  Whether you are sitting in an office, or on the go, our solutions allow you to have total control and visibility so that your business can always monitor, manage, and optimize its operations.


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

export default IOTIntro;
