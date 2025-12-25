import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/ai/7.jpg";

const faqData = [
  {
    question: "How will Artificial Intelligence assist business better?",
    answer:
      "Artificial Intelligence will provide accurate predictive analytics. Allows your business to make more intelligent decisions, streamline operations and reduce expenses and gives it a competitive edge in the marketplace.",
  },
  {
    question: "Why should you choose Pavalsoft to provide AI solutions?",
    answer:
      "As one of the best artificial intelligence organisations in Coimbatore, we combine the technology understanding and the principles of the business problems and can provide prosperous results.",
  },
  {
    question: "Which are the degrees of AI safety?",
    answer:
      " We posess high level security procedures and we ensure safety of the data and meeting the international standards.",
  },
  {
    question: "Is it possible to merge AI with existing systems?",
    answer:
      " Yes, we do design AI solutions that will integrate well on your existing software and infrastructure.",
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
