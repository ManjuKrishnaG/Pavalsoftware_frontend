import "../../../assets/css/services/AppDevelopment/appDevelopmentIntro.css";
import img1 from "/assets/images/services/app/img1.jpg";
import img2 from "/assets/images/services/app/img2.jpg";

const  CybersecurityIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Cyber Security
          </div>
          <h2 className="webdev-intro-heading">
           Why Paval Soft Excels in Cybersecurity?

          </h2>
          <p className="webdev-intro-para">
            Cybersecurity is no longer optional; it is a necessity in today’s digital world. At Paval Soft, we provide intelligent, adaptive solutions that detect, prevent, and respond to threats in real time, ensuring your organization stays protected.

            <br />
            <br />
           Businesses trust us because we merge deep expertise, innovation, and proactive monitoring. This combination builds a strong defense against constantly evolving cyber risks and secures business continuity without disruption.

            <br />
            <br /> Using cutting-edge tools, proven frameworks, and expert teams, Paval Soft safeguards operations while empowering growth without compromise.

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

export default  CybersecurityIntro;
