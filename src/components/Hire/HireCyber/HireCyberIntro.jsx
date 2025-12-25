import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/hire/img1.jpg";
import img2 from "/assets/images/hire/img2.jpg";
import img3 from "/assets/images/hire/img3.jpg";

const HireCyberIntro = () => {
  return (
    <section className="hire-python-intro-section">
      <div className="row align-items-center gx-md-5">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <div className="row gx-md-3">
            <div className="col-6 img-col-left d-flex flex-column gap-3">
              <img src={img1} className="img1python" alt="img1" />
              <img src={img2} className="img2python" alt="img2" />
            </div>
            <div className="col-6 img-col-right d-flex align-items-end">
              <img src={img3} className="img3python" alt="img3" />
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="d-flex align-items-center mb-3">
            <div className="green-dot-label">
              <span className="green-dot badge-sec" /> Hire Cyber Security
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
            Hire Cybersecurity Experts in Coimbatore to Safeguard Your Digital
            Assets
          </h2>
          <p className="text-muted">
            Hire cybersecurity experts in Coimbatore to actively protect your
            systems, applications and sensitive information against emerging
            cybersecurity threats. In the current environment of digital-first
            business, security breaches can run much more than dollars: they
            affect reputation, customer confidence and business continuity. We
            have the best minds that strengthen your systems with advanced
            capabilities, real-time detection and proactive protection.
            <br />
            <br />
            Fearful of information leakages and security lapses? Sick of
            responding to risks when it is too late? Suffering in your ability
            to comply, your endpoint security, or handling security manually?
            You must hire cybersecurity experts in Coimbatore that will ensure
            the evaluation, reinforcement, and future-proofing of the overall
            security systems. Our experienced team makes sure your systems are
            protected by means of end-to-end encryption, threat intelligence,
            vulnerability management and cloud security best practices.
            <br />
            <br />
            Organizations of all sizes and sectors turn to hiring cybersecurity
            talent in Coimbatore to fulfill all these needs. With us on your
            side, the protection and mitigation of risk is quantifiable.
          </p>
          <button className="custom-black-btn">
            <a
              href="/contact-us"
              className="text-white text-decoration-none button-3"
            >
              Contact Us
            </a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HireCyberIntro;
