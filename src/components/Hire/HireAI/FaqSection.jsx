import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "Why ought I employ AI developers to my business?",
    answer:
      " By outsourcing AI developers you get the opportunity to access skills that will design, develop and optimize AI to automate work, reduce inaccuracy and innovate.",
  },
  {
    question: " What are the AI developers capable of?",
    answer:
      " When you go to hire AI developers, our team specializes in Python, TensorFlow, PyTorch, NLP, RAG, and AI integration, which makes them the most appropriate ones to choose.",
  },
  {
    question: " Would you help me hire AI developers in India?",
    answer:
      " Yes, you can employ AI programmers in India through us thus enjoying access to affordable, highly skilled AI resources.",
  },
  {
    question: "What do I need to do in order to hire AI developers?",
    answer:
      " Just message us what you would like. We will recommend the best specialists and you will speedily hire AI developers and embark on the project.",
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
