import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/AppDevelopment/7.jpg";

const faqData = [
  {
    question: " What platforms do you make websites on?",
    answer:
      "We work with WordPress, React, Laravel, and custom CMS platforms grounded on your requirements.",
  },
  {
    question: " How long does a website design take?",
    answer:
      "Introductory websites take 7 – 10 days. Custom doors and e-commerce spots may take 3 – 5 weeks.",
  },
  {
    question: "Can you redesign my website?",
    answer:
      "Yes! As the stylish web development company in Coimbatore, we specialise in redesigns that ameliorate UX and SEO.",
  },
  {
    question: "Will my website be mobile responsive?",
    answer:
      "Absolutely. Every point we make is optimised for mobile, tablet, and desktop.",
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
