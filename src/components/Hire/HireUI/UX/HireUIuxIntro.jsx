import "../../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css"
import img1 from "/assets/images/HireUIUXDevelopers/2.jpg";
import img2 from "/assets/images/HireUIUXDevelopers/3.jpg";
import img3 from "/assets/images/HireUIUXDevelopers/4.jpg";

const HireUIuxIntro = () => {
  return (
    <section className="hire-python-intro-section">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <div className="row">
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
              <span className="green-dot badge-sec" />  Hire UI/UX Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
           Hire Expert UI/UX Designers for Business Projects
          </h2>
          <p className="text-muted">
           Paval Soft Staffing connects businesses with highly skilled UI/UX designers who specialize in building intuitive, engaging, and visually appealing interfaces for web and mobile applications. 

            <br />
            <br />
            Our designers combine creative vision with technical expertise, leveraging industry-standard tools and established design practices to deliver solutions that enhance user experience and drive business results. 
            <br />
            <br />
            With a focus on usability, functionality, and aesthetics, our UI/UX professionals ensure that every digital product is user-centric, efficient, and aligned with your organization’s objectives.

          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireUIuxIntro;
