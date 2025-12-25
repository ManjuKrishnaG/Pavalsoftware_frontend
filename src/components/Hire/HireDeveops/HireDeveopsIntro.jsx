import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HireDevOps/2.jpg";
import img2 from "/assets/images/HireDevOps/3.jpg";
import img3 from "/assets/images/HireDevOps/4.jpg";

const HireDeveopsIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire DevOps
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
             Hire DevOps Experts & speed up Software Delivery
          </h2>
          <p className="text-muted">
           Speed and stability are diplomatic in a competitive market. Hire DevOps experts who streamline the entire development and deployment process. By automation and CI/CD pipelines, we help make your releases safer, faster and more reliable through monitoring and cloud optimizations.
            <br />
            <br />
           Still Waiting on Sluggish Releases and Inefficient Processes? Have a hard time with sluggish releases, continual mistakes and weak development/operations work collaboration? Wasting time, money on manual processes and time-consuming releases? You need to hire DevOps experts on board who can rethink your software delivery pipeline, speed up, and guarantee perfect releases.Our team of highly experienced professionals in the field of cloud technologies, containerization, and automation of infrastructure can provide unique solutions to your business. 
            <br />
            <br />
            Organizations in different sectors employ DevOps specialists to gain an increment in time-to-market, decreasing in downtime, and efficiency. We have the best DevOps specialists in India who can provide tangible results keeping you on top.
          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireDeveopsIntro;
