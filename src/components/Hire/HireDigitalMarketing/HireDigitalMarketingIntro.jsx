import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/HireDigitalMarketing/2.jpg";
import img2 from "/assets/images/HireDigitalMarketing/3.jpg";
import img3 from "/assets/images/HireDigitalMarketing/4.jpg";

const HireDigitalMarketingIntro = () => {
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
           Hire the Best Digital Marketing Professionals for your business!
          </h2>
          <p className="text-muted">
           Hire digital marketing professionals who are a combination of creativity, data, and strategy to turn your online visibility into a profit making machine.Has Your Marketing Not Been Working and Delivering the Results You Are Entitled To?You have a low amount of traffic, low engagement and conversion? Questioning yourself as to why your competitors have started to beat you despite playing all of the tricks in the book?
            <br />
            <br />
            Digital marketing in the highly competitive market today goes beyond placing ads and publishing content because it is all about ensuring that you create a strategy that will resonate with your audience to give measurable results making it better than the rest of the competitors.Hire digital marketing professionals who know the ins and outs of SEO, paid ads, social media, email marketing, and content creation to make sure that your brand doesn’t simply compete, but becomes the leading one. 
            <br />
            <br />
           Our track record spanning years of experience means that we examine your challenges, identify opportunities and run campaigns that give you a true ROI. Be it a startup that requires brand awareness, or an established business that requires growth to the next level, our top-notch digital marketers in India understand the industry very well, so you are in safe hands.
          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireDigitalMarketingIntro;
