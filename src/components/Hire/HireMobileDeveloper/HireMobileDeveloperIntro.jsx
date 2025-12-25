import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HireMobileDevelopers/2.jpg";
import img2 from "/assets/images/HireMobileDevelopers/3.jpg";
import img3 from "/assets/images/HireMobileDevelopers/4.jpg";

const HireMobileDeveloperIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire Mobile Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
           Hire the best Mobile Developers
          </h2>
          <p className="text-muted">
                 Build smarter mobile applications with experienced developers you can trust. Do you want to create fast, intuitive, and engaging mobile experiences for your users?
            <br />
            <br />
             As a leading provider of professional staffing services, we connect you with skilled developers who have the technical expertise and a business-oriented approach to deliver strong, user-friendly apps. We believe in providing the best Mobile Developers who are passionate about building innovative native Android and iOS applications. We are also known as the best IT staffing company.
            <br />
            <br />
          Hire mobile developers who proactively improve your brand and value with intelligent digital solutions, delivered on time.
          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireMobileDeveloperIntro;
