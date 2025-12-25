import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/devops/2.jpg";
import img2 from "/assets/images/services/devops/3.jpg";

const DevopsDevelopmentIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> DevOps
          </div>
          <h2 className="webdev-intro-heading">
             DevOps to iOS Success
          </h2>
          <p className="webdev-intro-para">
             DevOps not only refers to a methodology- it is a culture of collaboration, automation, and continuous improvement. At Pavalsoft, the finest DevOps development firm in Coimbatore, we integrate our development and operations into a flow of work output, and the faster approach is not to compromise the quality. The given methodology allows companies to attain high performing iOS apps capable of responding to dynamic requirements in the market. 
            <br />
            <br /> 
                 We are fast and reliable and used to innovating every aspect of our DevOps process, all the way from planning to deployment. We strive to implement the latest technology tools and processes to automate builds, simplify test processes and provide secure deployment.
            <br />
            <br /> DevOps culture helps to bring transparency, shortens the loop between receipt of feedback and action, and minimizes downtime of your iOS apps.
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

export default DevopsDevelopmentIntro;
