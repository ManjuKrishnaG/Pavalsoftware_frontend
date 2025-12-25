import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "What are the skills of your mobile developers?",
    answer:
      "Our mobile specialists can work with both native technologies, such as Swift on iOS and Kotlin on Android, and cross-platform platforms, Flutter and React Native.",
  },
  {
    question: "Do you build native or cross-platform apps?",
    answer:
      "We are specialists in both. We can develop high-performance native applications or low cost cross-platform applications that suit your project needs.",
  },
  {
    question: "What does your mobile app development process look like?",
    answer:
      "We have an Agile process for creating mobile applications. We emphasize open communication and include you throughout, in designing and deployment.",
  },
  {
    question: "How can I hire a mobile developer from your company?",
    answer:
      "All you have to do is to get in touch with our team of experts through the project details. We will pair you with contractors that fit your needs.",
  },
];

const FaqSection = () => {
  return (
    <div className="faq-section-wrapper">
      <div className="faq-container">
        <div className="faq-row">
          <div className="faq-left">
            <div className="faq-sub-card">
              <div className="faq-dot green-dot badge-sec"></div> Constantly Asked Questions

            </div>
            <div className="faq-img-wrap">
              <img src={faqimg} alt="faq" />
            </div>
          </div>

          <div className="faq-right">

            <div className="accordion" id="faqAccordion">
              {faqData.map((item, idx) => (
                <div key={idx} className="accordion-item faq-accordion-item">
                  <h2 className="accordion-header">
                    <button
                      className={`accordion-button fw-semibold ${
                        idx !== null ? "collapsed" : ""
                      }`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#faq${idx}`}
                    >
                      {item.question}
                    </button>
                  </h2>
                  <div
                    id={`faq${idx}`}
                    className={`accordion-collapse collapse ${
                      idx === null ? "show" : ""
                    }`}
                    data-bs-parent="#faqAccordion"
                  >
                    <div className="accordion-body">{item.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FaqSection;
