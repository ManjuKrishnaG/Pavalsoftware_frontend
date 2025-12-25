import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HireAndroid&iOSDevelopers/2.jpg";
import img2 from "/assets/images/HireAndroid&iOSDevelopers/3.jpg";
import img3 from "/assets/images/HireAndroid&iOSDevelopers/4.jpg";

const HireAndriodIosIntro = () => {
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
              <span className="green-dot badge-sec" /> Hire Andriod /IOS Developers
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
            Hire Expert Mobile Developers
          </h2>
          <p className="text-muted">
            Build smarter mobile applications with experienced developers you can trust. Do you want to create fast, intuitive, and engaging mobile experiences for your users?
            <br />
            <br />
           Find skilled Android & iOS Developers who have the technical expertise and a business-oriented approach to deliver robust, user-friendly apps. For startups, growing businesses, or enterprises, our developers build innovative native apps for Android and iOS.
            <br />
            <br />
           Hire Android & iOS Developers who will proactively improve your brand presence and value through intelligent digital solutions, delivered on time and within budget.
          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireAndriodIosIntro;
