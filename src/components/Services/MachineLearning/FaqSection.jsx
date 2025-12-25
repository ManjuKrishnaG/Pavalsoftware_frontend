import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/ML/7.jpg";

const faqData = [
  {
    question: "Which industries are using Machine Learning?",
    answer:
      " Being the finest Machine learning development firm in Coimbatore, we are extending our ML solutions to the industries such as healthcare, retail, finance, manufacturing, and logistics.",
  },
  {
    question: "What is the time that is required to build an ML model?",
    answer:
      "The timeframes of custom development are a variable factor depending on the application being developed but with Pavalsoft, production-ready ML can be delivered in 612 weeks.",
  },
  {
    question: "Do you offer continual ML model maintenance?",
    answer:
      "Yes, being the best company providing Machine learning development expertise in Coimbatore, we give continuous updates, performance checks, and optimization of the same.",
  },
  {
    question: " Is Machine Learning able to integrate with current business systems?",
    answer:
      "Absolutely. Pavalsoft subsumes the smooth integration of ML to your existing ERP, CRM and cloud structure.",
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
