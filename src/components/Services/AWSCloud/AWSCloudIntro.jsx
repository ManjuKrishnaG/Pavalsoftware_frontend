import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/aws/2.jpg";
import img2 from "/assets/images/services/aws/3.jpg";

const AWSCloudIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Amazon Cloud
          </div>
          <h2 className="webdev-intro-heading">
            Intelligent AWS Solutions to Change Business
          </h2>
          <p className="webdev-intro-para">
              Pavalsoft harnesses the newest AWS Cloud development technologies to enable organizations to streamline operations, agility, and cut down the cost of infrastructure. Through our profound knowledge of cloud-native structures, automation and security first implementation, we will enable your company to take full advantage of AWS. As the top company in Coimbatore providing AWS cloud development services, our solutions are meant to be immensely scalable and resilient and can be accommodative to changing requirements.

            <br />
            <br />
             We can help migrate your workloads to AWS upkeep free, with better performance and cost-efficiency.
            <br />
            <br />  We align our AWS solutions to enable you to leverage automation, integration of AI and advanced analytics capabilities in making intelligent decisions.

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

export default AWSCloudIntro;
