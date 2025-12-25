import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/ai/2.jpg";
import img2 from "/assets/images/services/ai/3.jpg";

const AIIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Artifical Intelligence
          </div>
          <h2 className="webdev-intro-heading">
           Rethinking industries through AI Innovation
          </h2>
          <p className="webdev-intro-para">
           Artificial Intelligence is not only a technology, but the core business growth in the future. We are experts in providing innovative AI-based solutions at Pavalsoft that help businesses automate processes and get meaningful insights into data, and make faster, smarter decisions. Being a leading artificial intelligence company in Coimbatore, we are strategically combining industry learning with innovation, to deliver businesses an upper hand.
            <br />
            <br />
             And our AI services can include any of them whether they are machine learning models, deep learning, natural language processing, or computer vision.
            <br />
            <br /> Regardless of the industry and sphere you work in retail, healthcare, manufacturing or finance, our AI solutions are tuned to solve your specific problems.




          </p>
          <button className="web-dev-btn-intro">
             <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
        </div>

        <div className="webdev-intro-right">
          <img src={img1} alt="intro1" className="intro-img img-top" />
          <img src={img2} alt="intro2" className="intro-img img-bottom" />
        </div>
      </div>
    </section>
  );
};

export default AIIntro;
