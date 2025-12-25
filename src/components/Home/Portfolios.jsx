import {useState} from "react";
import "../../assets/css/Home/portfolios.css";
import img1 from "/assets/images/home/img11.png";
import img2 from "/assets/images/home/img17.png";
import img3 from "/assets/images/home/img11.png";
import img4 from "/assets/images/home/img12.png";
import { FaArrowDown } from "react-icons/fa";
import QuickProposalModal from "../../components/model/formpopup";





const Portfolios = () => {
    const [showModal, setShowModal] = useState(false);
  return (
    <section className="portfolio-section">
      <div className="portfolio-container">
        <div className="portfolio-sub-card">
          <div className="portfolio-dot green-dot badge-sec"></div> Portfolios
        </div>

        <div className="portfolio-grid">
          <div className="portfolio-left">
            <div className="left-top-col">
              <div className="portfolio-img-home-card left-img-small">
                <img src={img1} alt="img1" className="portfolio-img-home" />
              </div>

              <div className="portfolio-img-home-card left-stats-card">
                <div>
                  <h3>
                    <span className="highlight">86M+</span>
                  </h3>
                  <p className="text-center">systems Completed</p>
                </div>
                <div className="port-start-card">
                  <span className="port-start-card-text">
                    Focused on Growth
                  </span>
                  <button className="port-start-card-button">
                     <a  onClick={() => setShowModal(true)} className="text-black text-decoration-none">Join Now</a>
                    </button>
                </div>
              </div>
            </div>

            <div className="portfolio-img-home-card left-large-img overlay-box">
              <img src={img2} alt="img2" className="portfolio-img-home" />
              <div className="overlay-content">
                <h4 className="overlay-title">Smart Solutions 

                </h4>
                <p className="overlay-desc">
                  Seamless Execution.  <br /> Lasting Value.
                </p>
                <div className="learn-more-wrapper">

                  <a href="/portfolio" className="text-white">View Portfolio</a>

                  <div className="learn-more-icon">
                    <FaArrowDown />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="portfolio-right">
            <div className="portfolio-img-home-card right-top-card content-card">
              <div className="portfolio-img-home-card-wrapper">
                <h4>
                 Strategising Innovation.
                  <br />   Planning into Viable Impact.
                </h4>
                <p>
                  Trust your growth to the leading digital results company in Coimbatore.
                </p>
                <div className="learn-more-wrapper2">
                   <a href="/portfolio" className="text-black">View Portfolio</a>
                  <div className="learn-more-icon2">
                    <FaArrowDown />
                  </div>
                </div>
              </div>
            </div>

            <div className="right-bottom-row">
              <div className="portfolio-img-home-card right-img-60 content-card content-60">
                <h4>Social Media Growth </h4>
                <p>
                  Adding engagement and reach
                </p>
                <div className="learn-more-wrapper">
                   <a href="/portfolio" className="text-white">View Portfolio</a>
                  <div className="learn-more-icon">
                    <FaArrowDown />
                  </div>
                </div>
              </div>

              <div className="portfolio-img-home-card right-img-40">
                <img src={img4} alt="img4" className="portfolio-img-home2" />
              </div>
            </div>
          </div>
        </div>
      </div>
       <QuickProposalModal
        show={showModal}
        onCancel={() => setShowModal(false)}
      />
    </section>
  );
};

export default Portfolios;
