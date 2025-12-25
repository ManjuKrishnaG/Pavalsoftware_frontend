import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/hire/img1.jpg";
import img2 from "/assets/images/hire/img2.jpg";
import img3 from "/assets/images/hire/img3.jpg";

const HireReactAngularIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire React/Angular Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
          Hire Expert React and Angular Developers 
          </h2>
          <p className="text-muted">
           Hire professional React and Angular developers at Paval Soft to accelerate your web application development with skill and efficiency. Our team brings expertise in building scalable, high-performance, and user-focused solutions tailored to your business needs.

            <br />
            <br />
           With deep knowledge of modern frameworks, we ensure robust architecture, seamless integration, and faster delivery without compromising quality. Every project is handled strategically to meet both technical and business objectives effectively.

            <br />
            <br />
          Partner with us to transform your ideas into live digital products that stand out in today’s competitive market, combining innovation, reliability, and measurable results.

          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireReactAngularIntro;
