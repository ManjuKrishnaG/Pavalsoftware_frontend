import {useState} from "react";
import "../../assets/css/Home/aboutUs.css";
import img from "/assets/images/home/img6.png";
import user1 from "/assets/images/home/a4.png";
import user2 from "/assets/images/home/a5.png";
import user3 from "/assets/images/home/a6.png";
import user4 from "/assets/images/home/a7.png";
import{Link}from "react-router-dom";
import QuickProposalModal from "../../components/model/formpopup";

const AboutUs = () => {
   const [showModal, setShowModal] = useState(false);
  return (
    <section className="about-section-wrapper">
      <div className="about-section-outer-container">
        <div className="about-section-heading">
          <div className="about-sub-card">
            <div className="about-dot green-dot badge-sec"></div> About Us
          </div>
          <h2 className="about-title">
            Where Passion Meets Strategy,
            <br />concentrated on Growing Your Business.
          </h2>
        </div>

        <div className="about-container">
          <div className="about-left">
            <img src={img} alt="about" className="about-img" />

            <div className="stats">
              {[
                { value: "1000+", label: "Digital Solutions Delivered" },
                { value: "98%", label: "Client Satisfaction Rate" },
                { value: "15k+", label: "Client Enquiries" },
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
              <h3 className="growth-heading">Your Growth, Our Passion.</h3>
              <p className="growth-para">
               From SEO to full-mound development, PavalSoft delivers holistic results  by enabling Business with 360° IT Solutions. That’s why we're known as the leading digital results company in Coimbatore by businesses across sectors.
              </p>
            </div>
            <div>
              <h4 className="people-join">100k+ Brands Trust Us</h4>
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

              <Link className="about-btn button-3 text-decoration-none"  onClick={() => setShowModal(true)}>
               Get Started</Link>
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

export default AboutUs;
