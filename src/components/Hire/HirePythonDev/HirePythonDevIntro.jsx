import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HirePythonDevelopers/2.jpg";
import img2 from "/assets/images/HirePythonDevelopers/3.jpg";
import img3 from "/assets/images/HirePythonDevelopers/4.jpg";

const HirePythonDevIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire Python Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
            Partner with Experts Who Put Your Business First!
          </h2>
          <p className="text-muted">
            Build Smarter Software with Python Developers You Can Rely On Do you
            want to move fast, drive security, and embark on scalability for
            your product?
            <br />
            <br />
            Find a stylish Python developer that has a
            business mind and experience that can deliver robust, ready-to-use
            results. Whether you're looking for a startup, or an enterprise
            platform, our developers love building mission-critical backend
            infrastructure, AI integrations, dynamic web operations, and more.
            <br />
            <br />
            Hire stylish Python developers who will spontaneously
            increase, and value, your thinking into intelligent digital results,
            on-time and on-budget.
          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HirePythonDevIntro;
