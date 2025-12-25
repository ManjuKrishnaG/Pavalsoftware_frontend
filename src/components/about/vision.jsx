import React from "react";
import "../../assets/css/about.css";
import "../../assets/css/global.css";
import { IoCaretDownCircleOutline } from "react-icons/io5";

const VisionSec = () => {
  return (
    <div className="container-fluid py-md-5 py-3">
      <div className="row align-items-center px-lg-5 pe-lg-5 px-md-5 pe-md-0 gap-3 gap-md-0  ">
        <div className="col-12 col-md-6">
          <div className="row position-relative gap-3 gap-md-0 ">
            <div className="col-12 col-md-7 col-lg-6 position-relative">
              <div className="position-absolute d-none d-md-block bg-green z-0 bg-overlay-1"></div>

              <img
                src="./assets/images/about/visiongrid1-1.svg"
                alt="gridimg1"
                className="img-fluid rounded-4 shadow-sm position-relative z-1 gridimg1"
                style={{ width: "330px", height: "550px", objectFit: "cover" }}
              />
            </div>
            <div className="col-md-5 col-12 d-none d-md-flex flex-column justify-content-between gap-3">
              <img
                src="./assets/images/about/visiongrid3.jpg"
                alt="gridimg3"
                className="img-fluid rounded-4 shadow-sm gridimg3"
                style={{
                  height: "365px",
                  objectFit: "cover",
                  objectPosition: "68%",
                }}
              />
              <img
                src="./assets/images/about/visiongrid2.jpg"
                alt="gridimg2"
                className="img-fluid rounded-4 shadow-sm gridimg2"
                style={{ height: "150px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>

        <div className="col-12 col-md-6 text-center text-md-start px-3 px-md-5 mb-4 mb-md-0">
          <div className="about-sub-card mt-3">
            <div className="about-dot green-dot badge-sec"></div> Our vision
          </div>

          <h2 className="font-weight mb-3">
           Advancing Coimbatore's Digital Future Responsive customer friendly websites
          </h2>

          <p className="text-muted">
          To be the stylish website development company in Coimbatore that businesses turn to for dependable, user-ready web results. We fantasise about a digital ecosystem where our work drives invention, creates impact, and scales businesses beyond prospects. Our uninterrupted presence among the top web designing companies in Coimbatore proves our fidelity to this vision.
          </p>

          <ul className="list-unstyled">
            {[
              "Offering scalable and environmentally sustainable digital solutions to any business.",
              "Create new standards in quality, innovation, and user experience.",
              "Establish long rituals with customers based upon trust and transparency.",
              "Ensure we are still one of the top web designing companies in Coimbatore by results, delivery and customer satisfaction."
            ].map((item, index) => (
              <li key={index} className="d-flex align-items-start mb-2">
                <span className="text-green fs-5 me-2 mt-1">
                  <IoCaretDownCircleOutline />
                </span>
                <p className="mb-0 text-start mt-2">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VisionSec;
