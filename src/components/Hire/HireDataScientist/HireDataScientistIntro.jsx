import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/hire/img1.jpg";
import img2 from "/assets/images/hire/img2.jpg";
import img3 from "/assets/images/hire/img3.jpg";

const HireDataScientistIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire Data Scientist
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
           Hire Expert Data Scientists for Smarter Insights
          </h2>
          <p className="text-muted">
            At Paval Soft, our data scientists excel in LLMs, computer vision, and custom AI solutions, transforming complex data into actionable insights for businesses of all sizes.

            <br />
            <br />
            They assist in developing predictive models, optimizing and streamlining business processes, and driving innovation across industries, consistently delivering measurable outcomes.


            <br />
            <br />
           By leveraging advanced analytics, machine learning, and AI expertise, our team provides intelligent, practical solutions that accelerate growth, improve decision-making, and convert raw data into real business value. Partner with us to make the most of your data.

          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireDataScientistIntro;
