import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/aws/7.jpg";

const faqData = [
  {
    question: "Why is Pavalsoft the topmost AWS cloud development company in Coimbatore?",
    answer:
      "The delivery of secure, scalable and business-centric solutions is guaranteed because of the deep technical knowledge by our AWS-certified engineers.",
  },
  {
    question: "Is it possible to migrate over to AWS without downtime to my existing infrastructure?",
    answer:
      " Yes, we deploy tried and tested migration strategies that will minimize disruptions.",
  },
  {
    question: "Are you an AWS cost optimization company?",
    answer:
      " Absolutely. We will assist you to control costs and to enhance good performance.",
  },
  {
    question: "How safe are the solutions that you develop at AWS?",
    answer:
      " We use AWS best practices; IAM and encryption and continuous monitor to offer the best-in-class security.",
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
