import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HireFull-StackDevelopers/2.jpg";
import img2 from "/assets/images/HireFull-StackDevelopers/3.jpg";
import img3 from "/assets/images/HireFull-StackDevelopers/4.jpg";

const HireFullStackIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire FullStack Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
            Front-End to Back-End, Your Full-Stack Expert!
          </h2>
          <p className="text-muted">
            Develop innovative web solutions with full-stack experts who understand your vision. We build high-performance applications from the ground up, customized for your specific needs. Hire a skilled full-stack developer in Coimbatore now, with the skills and knowledge to handle your project from start to finish. your developers are passionate about creating dynamic front-end interfaces and secure back-end technologies for your business success.
            <br />
            <br />
            A full-stack web developer is a versatile resource who can handle your entire application. That is all parts of the application work together seamlessly and are delivered on time. They offer a unified and scalable solution by controlling both the user interface and the server logic.
            <br />
            <br />
             Our full-stack developers have the expertise to take your projects to the next level. We deliver efficient, on-time, and on-budget results that turn your concepts into powerful, intelligent digital products.
          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireFullStackIntro;
