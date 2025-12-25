import {useState} from "react";
import "../../assets/css/Home/heroSection.css";
import img1 from "/assets/images/home/img1.png";
import img2 from "/assets/images/home/img4.jpg";
import img3 from "/assets/images/home/img3.jpg";
import bg from "/assets/images/home/left-bg.png";
import user1 from "/assets/images/home/a1.png";
import user2 from "/assets/images/home/a2.png";
import user3 from "/assets/images/home/a3.png";
import user4 from "/assets/images/home/a1.png";
import gif from "/assets/images/home/gif.gif";
import img4 from "/assets/images/home/img5.png";
import { FaStar } from "react-icons/fa";
import{Link}from "react-router-dom";
import QuickProposalModal from "../../components/model/formpopup";


const HeroSection = () => {

  const [showModal, setShowModal] = useState(false);

  return (
    <div className="hero-wrapper">
      <img src={bg} alt="bg" className="hero-left-bg" />
      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-left-content">
            <div className="sub-heading-wrapper">
              <div className="sub-card black-dot-card">
                <div className="dot black-dot"></div> Growth
              </div>
              <div className="sub-card green-dot-card">
                <div className="dot green-dot"></div> Marketing
              </div>
            </div>

            <h1 className="hero-heading">
             Innovative  
              <br />
           Tech Services
              <br />
           For Growth.

            </h1>
            <p className="hero-subtext">    
Pavalsoft, best  IT company in Coimbatore  design technology outcomes that can maximize performance, online visibility and can enable your business to scale with confidence.
            </p>
            <Link className="hero-btn button-3 text-decoration-none" onClick={() => setShowModal(true)}>Get Started</Link>

            <div className="hero-cards-wrapper">
              <div className="hero-card">
                12
                <br />
                <span>Years of Expertise</span>
              </div>
              <div className="hero-card">
                98%
                <br />
                <span>Project Completion Rate</span>
              </div>
              {/* <div className="hero-card">
                <div className="rating-row">
                  <span className="rating-text">5.0</span>
                  <div className="stars">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} size={16} color="#FFC107" />
                    ))}
                  </div>
                </div>
                <div className="user-imgs">
                  {[user1, user2, user3, user4].map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt="user"
                      className="user-img"
                      style={{ left: `${i * 40}px` }}
                    />
                  ))}
                </div>
              </div> */}
            </div>
          </div>
        </div>

        <div className="hero-right">
          <img src={gif} alt="gif" className="gif" />

          <div className="top-img">
            <div className="img-box">
              <img src={img1} alt="top" />
              <p className="img-text">
                Upgrade Your <br /> Digital Presence
              </p>
              <div className="img4container">
                <img src={img4} alt="img4" className="img4" />
                <div className="img4-overlay"></div>
                <div className="img4-text">
                  <p>Maximize</p>
                  <p className="img4-text-center">Marketing</p>
                  <p>ROI</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bottom-imgs">
            <div className="img-box">
              <img src={img2} alt="bottom-left" />
              <div className="img-overlay"></div>
              <p className="img-text2">
               Advanced AI Solutions <br /> for Business
              </p>
            </div>
            <div className="img-box">
              <img src={img3} alt="bottom-right" />
              <div className="img-overlay"></div>
              <p className="img-text3">
                Web Solutions  <br />for Businesses
              </p>
            </div>
          </div>

          <div className="start-card">
            <p className="start-card-text">Scale Online</p>
            <Link className="start-card-button text-decoration-none" onClick={() => setShowModal(true)}>
              Start !</Link>
          </div>
        </div>
      </div>
        <QuickProposalModal
        show={showModal}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
};

export default HeroSection;
