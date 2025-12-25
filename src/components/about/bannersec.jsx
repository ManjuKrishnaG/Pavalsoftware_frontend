import React from "react";
import "../../assets/css/about.css";
import "../../assets/css/global.css";

const BannerSec = () => {
  return (
    <div className="banner-main  about-us-hero-wrapper">
      <div
        className="banner-sec position-relative text-white d-flex align-items-center justify-content-center"
        style={{ minHeight: "420px" }}
      >
        <div
          className="position-absolute top-0 start-0 w-100 h-100 rounded-4"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex:1 }}
        ></div>

        <div className="position-relative z-2 text-center px-0 p-md-5 p-lg-0">
          <h1 className="fw-bold banner-text1">About Us</h1>
          <p className="mt-3 text-center">
          We create web development solutions focused on performance, strategy,<br></br>
          speed, and user experience in order to drive digital growth
          </p>
        </div>
      </div>
    </div>
  );
};

export default BannerSec;
