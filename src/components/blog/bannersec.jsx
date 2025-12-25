import React from "react";
import "../../assets/css/blog.css";

const BannerSec = () => {
  return (
    <div className="container-fluid my-3">
      <div className="row px-md-5 pe-md-5 pt-md-3">
        <div className="col-12 col-md-6">
          <h2 className="fs-1 fw-normal mx-lg-4">
            Bridging Innovation with <br></br>
            Impact!
          </h2>
        </div>
        <div className="col-12 col-md-6 pe-md-5">
          <p className="fs-p">
            Discover ideas, trends, and strategies for your business to prosper.
            We offer you only insightful content including expert opinions,
            valuable tips, and industry news dedicated to your continued growth.
          </p>
        </div>
      </div>

      <div className="row pt-3">
        <div className="col-12 col-md-12 px-md-5 pe-md-5 d-flex justify-content-center">
          <img
            src="./assets/images/blog/bannersec.png"
            alt="blogimg"
            className="img-fluid blog-img-banner"
            style={{ backgroundRepeat: "no-repeat" }}
          />
        </div>
      </div>
    </div>
  );
};

export default BannerSec;
