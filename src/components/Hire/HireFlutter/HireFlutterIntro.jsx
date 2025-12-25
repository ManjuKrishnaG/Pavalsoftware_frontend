import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HireFlutterDevelopers/2.jpg";
import img2 from "/assets/images/HireFlutterDevelopers/3.jpg";
import img3 from "/assets/images/HireFlutterDevelopers/4.jpg";

const HireFlutterIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire Flutter Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
            Hire Flutter Experts Where Innovation and Execution Meet
          </h2>
          <p className="text-muted">
            Hire flutter experts who not only have mastered the technical part
            but also have mastered ways to think about business to develop apps
            that not only work but are a winner in the market.Finding it hard
            getting developers that know cross-platform issues, deadlines and
            are cost-effective? Imagine having the possibility to engage the
            services of developers who have made a career of developing
            high-performance apps on iOS, Android, web, and desktop?
            <br />
            <br />
            Hire flutter developers who have a deep understanding of Flutter,
            Dart, native iOS/Android, and modern frameworks. Our team is fast,
            accurate and inventive; whether it is migrating legacy applications
            to flutter 3, developing secure, scalable and beautiful
            cross-platform apps right out of their drawing boards, or anything
            in between.
            <br />
            <br />
            We also have a rich experience in working with Panache, Codemagic,
            Visual Studio Code, and simply integrate APIs, databases, and native
            modules. Our flexible hiring models mean that you will only be
            charged what you want; whether full-time, part-time or on a project
            basis, you get the most out of our work styles.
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

export default HireFlutterIntro;
