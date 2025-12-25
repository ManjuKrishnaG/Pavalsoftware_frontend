import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/QualityAnalyst/2.jpg";
import img2 from "/assets/images/QualityAnalyst/3.jpg";
import img3 from "/assets/images/QualityAnalyst/4.jpg";

const HireQAIntro = () => {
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
            Hire Quality Analyst Experts You Can Trust
          </h2>
          <p className="text-muted">
            Hire quality analyst experts to ensure your software meets the
            highest performance, functionality, and security standards. Get to
            work with Quality Analyst Experts You Trust The only thing you need
            to get right is quality analysts who can make your software one of
            the most performance friendly, functional and secure so that you
            could have very high standards in it. Whether it is to detect the
            bugs in an early stage to ensure the perfect user interactions, our
            QA specialists predispose accuracy, fast-paced, and detail-oriented
            competencies thus assisting you to provide services and products
            that deliver impeccable customer satisfaction.Quality has become not
            an option but a requirement. Get competent analyst-experts that can
            enable you find the causes of errors before it affects your end
            users.
            <br />
            <br />
            We have a crew of certified quality assurance specialists with a
            focus on manual and automated, usability inspections, performance
            monitoring and compliances. Obtain skilled analyst professionals who
            will work hand in hand with your development cycle so that your
            application is tested throughout its development stages. We
            concentrate on product reliability enhancement, decreased time of
            downtime, and customer satisfaction without controlling costs too
            much.
            <br />
            <br />
            Quality is not an option-it is a necessity. Employ good quality
            analyst professionals that can assist you identify mistakes before
            they reach your end customers.You achieve in delivering a flawless
            product and our QA professionals make it happen.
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

export default HireQAIntro;
