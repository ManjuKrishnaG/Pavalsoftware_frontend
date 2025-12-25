import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/hire/img1.jpg";
import img2 from "/assets/images/hire/img2.jpg";
import img3 from "/assets/images/hire/img3.jpg";

const HireNativePHPIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire Native PHP Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
            Hire Skilled Native PHP Developers for Web Solutions
          </h2>
          <p className="text-muted">
            Employ skilled Native PHP Developers from Paval Soft to build dependable and efficient web applications for your business. Our developers focus on clean coding, smooth integration, and high performance to deliver top-quality results
            <br />
            <br />
          Whether you need custom development, API integrations, or continuous project support, our experts ensure timely completion with strong technical standards. They bring experience and expertise to every project, helping your business run smoothly and efficiently.

            <br />
            <br />
           Accelerate your digital growth and achieve your business goals with PHP professionals dedicated to creating effective, reliable, and user-friendly applications. Their work enhances user experience and drives measurable success for your organization.

          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireNativePHPIntro;
