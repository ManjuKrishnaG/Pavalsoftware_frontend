import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/devops/7.jpg";

const faqData = [
  {
    question: "What is DevOps iOS?",
    answer:
      " DevOps integrates development and operational environments in order to release iOS apps with a better quality quicker and more reliable.",
  },
  {
    question: "Why select Pavalsoft as an iOS DevOps?",
    answer:
      "We are the top DevOps constructing organization in Coimbatore, which has demonstrated skill in progress, safety as well as stretchability.",
  },
  {
    question: " Why is DevOps better in improving app performance?",
    answer:
      " DevOps has a structure of continuous testing and monitoring to make sure your iOS application is fast, stable, and end-user friendly.",
  },
  {
    question: "Could DevOps support application security?",
    answer:
      " Indeed, DevSecOps practices are used to incorporate security into each phase.",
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
