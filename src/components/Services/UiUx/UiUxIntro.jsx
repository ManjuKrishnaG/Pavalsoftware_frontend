import "../../../assets/css/services/UiUx/uiuxIntro.css";
import img1 from "/assets/images/UI&UXDesign/2.jpg";
import img2 from "/assets/images/UI&UXDesign/3.jpg";

const UiUxIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> UI/UX Development
          </div>
          <h2 className="webdev-intro-heading">
           UI/ UX Design That Turns Ideas Into Impact
          </h2>
          <p className="webdev-intro-para">
            Work With Team Who Understand your Business


            <br />
            <br />
          As the best UI/ UX design company in Coimbatore, our charge is to combine visual brilliance with functional clarity. We make immersive interfaces that make your digital presence intuitive and memorable.
            <br />
            <br />Get results that speak for themselves by partnering with the stylish UI/ UX design company in Coimbatore.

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

export default UiUxIntro;
