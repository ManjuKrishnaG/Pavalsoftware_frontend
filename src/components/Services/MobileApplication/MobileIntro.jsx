import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/mobileapplication/2.jpg";
import img2 from "/assets/images/services/mobileapplication/3.jpg";

const MobileIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Mobile Application
          </div>
          <h2 className="webdev-intro-heading">
            Creating performing and scalable Mobile Apps
          </h2>
          <p className="webdev-intro-para">
           At Pavalsoft, mobile apps development process entails more than coding. Being the most effective mobile phone application development firm in Coimbatore, we have a lean mobile application serving as the guideline to guarantee quicker implementation, improved teamwork, and ongoing enhancements. All the steps between the idea and the implementation are streamlined with the quality and effectiveness. We are dedicated to providing both usable-as-well-as-prepared-before-time applications.
            <br />
            <br />
            We give prominence to user experience, excellent browsing, and enjoyable interfaces that offer stutter free performance on any device. With enhanced frameworks, tools and APIs, our experts realize your vision.
            <br />
            <br />  We help ensure application quality by bot automated testing and continuous integration and time-to-market, ensuring that you stay ahead of the competitors.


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

export default MobileIntro;
