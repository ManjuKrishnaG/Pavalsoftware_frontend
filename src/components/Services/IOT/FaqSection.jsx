import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/iot/7.jpg";

const faqData = [
  {
    question: "The industries that gain through IoT solutions are?",
    answer:
      " Nearly every industry, including manufacturing and healthcare, retail, and logistics can use IoT to introduce efficiency, insights and automation.",
  },
  {
    question: "What is the security of your IoT?",
    answer:
      "Being the top internet of things development company in Coimbatore, Pavalsoft applies multilevel security mechanisms and secure communications.",
  },
  {
    question: "Is it possible to integrate IoT with the current ones?",
    answer:
      "Yes, our Internet of Things solutions will easily fit the existing infrastructure of yours without significant redesigns.",
  },
  {
    question: "How long does it take to develop on the IoT?",
    answer:
      "IoT projects may take as little as 6 weeks to several months of development, testing and deployment depending on their complexity.",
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
