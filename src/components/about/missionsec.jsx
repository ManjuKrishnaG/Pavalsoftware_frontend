import React from "react";
import "../../assets/css/about.css";
import "../../assets/css/global.css";
import { IoCaretDownCircleOutline } from "react-icons/io5";

const MissionSec = () => {
  return (
    <div className="container-fluid py-md-5 py-3">
      <div className="row align-items-center flex-column-reverse flex-md-row">
        <div className="col-12 col-md-6 text-center text-md-start px-3 px-md-5 mb-4 mb-md-0">
          <div className="about-sub-card mt-3">
            <div className="about-dot green-dot badge-sec"></div> Our Mission
          </div>

          <h2 className=" font-weight mb-3">
            Turning Ideas into Scalable Digital Experiences
          </h2>

          <p className="text-muted">
            To drive digital metamorphosis through innovative, scalable, and stoner-centric website development services. As the stylish website development company in Coimbatore, we aim to

          </p>

          <ul className="list-unstyled">
            {[
              "Deliver knitter-made websites that fuel growth.",
              "Combine strategy with design to craft high-performing results.",
              "Enable businesses to connect deeper with their cult.",
              "Prioritise performance, aesthetics, and responsiveness.",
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

        <div className="col-12 col-md-6">
          <div className="row position-relative gap-3 gap-md-0 ">
            <div className="col-md-4 col-12 d-none d-md-flex flex-column justify-content-between gap-3">
              <img
                src="./assets/images/about/grid3.jpg"
                alt="gridimg3"
                className="img-fluid rounded-4 shadow-sm gridimg3"
                style={{ height: "315px", objectFit: "cover" }}
              />
              <img
                src="./assets/images/about/grid2.jpg"
                alt="gridimg2"
                className="img-fluid rounded-4 shadow-sm gridimg2"
                style={{ height: "150px", objectFit: "cover" }}
              />
            </div>

            <div className="col-12 col-md-7 col-lg-6 position-relative">
              <div className="position-absolute d-none d-md-block bg-green z-0 bg-overlay"></div>

              <img
                src="./assets/images/about/grid1-1.svg"
                alt="gridimg1"
                className="img-fluid rounded-4 shadow-sm position-relative z-1 gridimg1"
                style={{ width: "330px", height: "500px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MissionSec;
