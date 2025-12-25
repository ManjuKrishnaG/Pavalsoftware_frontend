import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HireJavaDevelopers/2.jpg";
import img2 from "/assets/images/HireJavaDevelopers/3.jpg";
import img3 from "/assets/images/HireJavaDevelopers/4.jpg";

const HireJavaDevIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire Java Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
        Hire Java Experts To Create High-Performance Applications
          </h2>
          <p className="text-muted">
           When you hire java experts, you need lean, clean code and on time delivery. However, most businesses experience late delivery, low performing applications and technology constraints that impede expansion. Do you relate to this struggle and can not accomplish the expectations with the pursuance of your Java development projects?
            <br />
            <br />
          Hire java experts within our team, you will do it with people who not only have technical excellence, but who also have a business sense. Our programmers are well trained in Java Programming, object oriented programming, data structures and algorithms. They also have practical Java frameworks such as Spring and Hibernate experience, are able to work with databases, work with new web technologies, and efficiently handle codes in terms of using version control systems.

            <br />
            <br />
            We have realized that it is imperative that in addition to coding, one needs effective problem-solving, communication, and collaboration skills to complete successful projects. Hire java experts concerning enterprise applications, complicated integrations to provide  high quality, secure and scalable solutions.

          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireJavaDevIntro;
