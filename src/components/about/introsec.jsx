import { useState } from "react";
import "../../assets/css/Home/aboutUs.css";
import img from "/assets/images/home/img6.png";
import user1 from "/assets/images/home/a4.png";
import user2 from "/assets/images/home/a5.png";
import user3 from "/assets/images/home/a6.png";
import user4 from "/assets/images/home/a7.png";
import QuickProposalModal from "../../components/model/formpopup";
import { Link } from "react-router-dom";

const IntroSec = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <section className="about-section-wrapper">
      <div className="about-section-outer-container">
        <div className="about-section-heading">
          <div className="about-sub-card">
            <div className="about-dot green-dot badge-sec"></div> About Us
          </div>
          <h2 className="about-title">
            Where Creativity Meets law
            <br /> concentrated on Growing Your Business .
          </h2>
        </div>

        <div className="about-container">
          <div className="about-left">
            <img src={img} alt="about" className="about-img" />

            <div className="stats">
              {[
                { value: "18+", label: "Countries Served" },
                { value: "90+", label: "Projects Launched" },
                { value: "98%", label: "Client Satisfaction Rate" },
              ].map((stat, i) => {
                const [num, symbol] = stat.value.match(/^(\d+)(.*)$/).slice(1);
                return (
                  <div className="stat-card" key={i}>
                    <h3>
                      {num}
                      <span className="stat-suffix">{symbol}</span>
                    </h3>
                    <p>{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="about-right">
            <div>
              <h3 className="growth-heading">Your Website, Our Mission.</h3>
              <p className="growth-para">
                Partner with the stylish website development company in
                Coimbatore to turn your vision into reality. Whether you are an
                incipient or an enterprise, our commitment to design-led
                development positions us among the top web designing companies
                Coimbatore has to offer.
              </p>
            </div>
            <div>
              <h4 className="people-join">80+ People Join</h4>
              {/* <div className="about-users">
                {[user1, user2, user3, user4].map((img, i) => (
                  <img
                    src={img}
                    alt="user"
                    key={i}
                    className="about-user-img"
                    style={{ left: `${i * 40}px` }}
                  />
                ))}
              </div> */}

              <Link
                className="about-btn button-3 text-decoration-none"
                onClick={() => setShowModal(true)}
              >
                Get Started
              </Link>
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

export default IntroSec;
