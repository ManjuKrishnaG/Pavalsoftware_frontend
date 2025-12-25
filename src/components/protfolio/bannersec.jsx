import React from "react";
import "../../assets/css/portfolio.css";
import "../../assets/css/global.css";

const BannerSec = () => {
  return (
    <div className=" my-3 pb-5">
      <div className="row px-md-5 pe-md-5 pt-md-3 mx-3">
        <div className="col-12 col-md-6">
          <h2 className="fs-1 fw-normal">
            Showcasing our passion with <br />
            exhilarating projects!
          </h2>
        </div>
        <div className="col-12 col-md-6 pe-md-5">
          <p className="fs-p">
            Check out our portfolio and see how we turn ideas into superb
            digital solutions. As the leading internet development company in
            Coimbatore, we are dedicated to providing clients with a custom, high
            performing website including superior design and performance.
          </p>
        </div>
      </div>

      <div className="portfolio-fan-wrapper d-flex justify-content-center ">
        <img
          src="./assets/images/portfolio/portfolio1.png"
          alt="Portfolio 1"
          className="portfolio-card card-1"
        />
        <img
          src="./assets/images/portfolio/portfolio2.png"
          alt="Portfolio 2"
          className="portfolio-card card-2"
        />
        <img
          src="./assets/images/portfolio/portfolio3.png"
          alt="Portfolio 3"
          className="portfolio-card card-3"
        />
        <img
          src="./assets/images/portfolio/portfolio4.png"
          alt="Portfolio 4"
          className="portfolio-card card-4"
        />
        <img
          src="./assets/images/portfolio/portfolio5.png"
          alt="Portfolio 5"
          className="portfolio-card card-5"
        />
      </div>
    </div>
  );
};

export default BannerSec;
