import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/AndroidDevelopment/7.jpg";

const faqData = [
  {
    question: " Why the android development with Pavalsoft?",
    answer:
      " We intertwine the elements of innovative design, progressive coding rules together with market knows and provide effective Android applications.",
  },
  {
    question: " What is the time it takes to create an app?",
    answer:
      " It all depends on the complexity but on average most projects take 8 weeks to 14 weeks.",
  },
  {
    question: "Do you provide after sales services?",
    answer:
      " Indeed, we do maintain, update and monitor performance.",
  },
  {
    question: " Are you able to combine third-party APIs?",
    answer:
      "Certainly - we are experts in aligning APIs such as payment gateways, maps and others.",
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
