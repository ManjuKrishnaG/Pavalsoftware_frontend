import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/AndroidDevelopment/2.jpg";
import img2 from "/assets/images/AndroidDevelopment/3.jpg";

const AndroidIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Android Development
          </div>
          <h2 className="webdev-intro-heading">
            Converting Ideas to High performance Android Apps
          </h2>
          <p className="webdev-intro-para">
            Here at Pavalsoft, which is the best android development firm in Coimbatore, we are proud of the apps we create that are distinct in terms of functionality, design and performance. We build on a cycle of identifying your vision, assessing user requirements and offering a solution which exceeds your expectation. Backed by years of experience in the Android application development space, we can set up your application to make sense, be secure and be prepared to scale in the long-term.
            <br />
            <br />
             We are experts in indigenous and cross-platforms Android apps as customized to have the maximum reach, efficiency, and user perception.
            <br />
            <br /> The expertise of our team allows us to work with the most recent iPhone and Android tools, frameworks, and trends, making sure that your app is more than enough to place it on top of a competitive market.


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

export default AndroidIntro;
