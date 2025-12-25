import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/contentwriting/2.jpg";
import img2 from "/assets/images/services/contentwriting/3.jpg";

const ContentIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Our Solution Highlights
          </div>
          <h2 className="webdev-intro-heading">
           We Deliver Strategic Content That Drives Growth
          </h2>
          <p className="webdev-intro-para">
           In order to help businesses reach the right audience and produce quantifiable results, Paval Soft offers the best content writing services in Coimbatore. Our work, which includes copywriting, blogs, articles, and website content, is based on thorough research and SEO best practices. We focus on understanding your audience, industry, and competitors in order to deliver content that is interesting and pertinent. 
            <br />
            <br />
             Our content team stays up to date on the latest search engine optimization trends and guidelines to ensure your content performs well online. 
            <br />
            <br /> As Coimbatore's top content writing company, we deliver work that is precise, reliable, and focused on meeting deadlines, increasing visibility, building trust, and promoting business growth.



          </p>
          <button className="web-dev-btn-intro">
             <a href="/contact-us" className="text-white text-decoration-none">Get Results</a></button>
        </div>

        <div className="webdev-intro-right">
          <img src={img1} alt="intro1" className="intro-img img-top" />
          <img src={img2} alt="intro2" className="intro-img img-bottom" />
        </div>
      </div>
    </section>
  );
};

export default ContentIntro;
