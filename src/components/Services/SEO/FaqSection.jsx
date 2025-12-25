import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/seo/7.jpg";

const faqData = [
  {
    question: "What is the time it takes before seeing SEO results?",
    answer:
      " SEO is a lengthy exercise. The improvements can generally be observed with 3- 6 months.",
  },
  {
    question: " Why is Pavalsoft a choice of SEO?",
    answer:
      " An above the box combination of creativity, technology and analytics can be combined with us being the best Search Engine Optimization development company in Coimbatore.",
  },
  {
    question: "Will you render me local SEO services?",
    answer:
      " Indeed, we plan local SEO to improve the position of the business in location-based searches.",
  },
  {
    question: "Will SEO promise you to be on the top of Google?",
    answer:
      " Nobody can assure you of your rankings but our programs give you the best because we keep you going with progressive measurable improvement.",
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
