import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/cloudcomputing/2.jpg";
import img2 from "/assets/images/services/cloudcomputing/3.jpg";

const CloudComputingIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" />  Cloud Services Overview
          </div>
          <h2 className="webdev-intro-heading">
          Comprehensive Insights for Cloud Computing Services
          </h2>
          <p className="webdev-intro-para">
           Paval Soft delivers flexible, scalable, and cost-effective cloud computing solutions designed to meet business needs.
            <br />
             We provide services across AWS, Azure, and GCP, covering infrastructure, analytics, and AI capabilities, while our Multi-Cloud strategies ensure redundancy, improved performance, and vendor independence.
            <br /> By leveraging these solutions, businesses can efficiently manage workloads, optimize costs, enhance collaboration, and accelerate innovation, gaining a competitive edge while maintaining business continuity and data security.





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

export default CloudComputingIntro;
