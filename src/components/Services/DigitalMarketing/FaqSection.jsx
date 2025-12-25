import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/digitalmarketing/7.jpg";

const faqData = [
  {
    question: "Why is Pavalsoft the Top Digital marketing development company in Coimbatore?",
    answer:
      " We use innovative tactics and progressive analytics in order to make each marketing dollar become measurable ROI.",
  },
  {
    question: "What is the duration before results are manifested?",
    answer:
      " In many cases, observable changes can be identified in 3-6 months, depending on the ambitions and scope of the campaign.",
  },
  {
    question: " Do you deal with small businesses as well as enterprises?",
    answer:
      " Yes, we create tailor made plans to a startup, SME as well as large organizations.",
  },
  {
    question: " Are you able to handle all my online properties?",
    answer:
      " Indeed - including websites, social media and the whole digital ecosystem.",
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
