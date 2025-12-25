import React from "react";
import "../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "How can I record a discussion with your platoon?",
    answer:
      "You can record a free discussion by filling out our contact form, calling us directly, or transferring us an dispatch. One of our experts will get in touch with you within 24 hours.",
  },
  {
    question: "What's the usual design reversal time?",
    answer:
      "Timelines depend on the complexity of the design. Basic websites take 7 – 10 days, while large- scale platforms or marketing juggernauts may take 3 – 6 weeks.",
  },
  {
    question: "How do I track progress once the design starts?",
    answer:
      "You will admit regular updates through dispatch or calls, and we also use design operation tools to keep you informed at every stage.",
  },
  {
    question: " What diligence do you work with?",
    answer:
      "We’ve worked with guests in real estate,e-commerce, healthcare, manufacturing, education, and more — acclimatizing results for each assiduity.",
  },
];

const FaqSection = () => {
  return (
    <div className="faq-section-wrapper">
      <div className="faq-container">
        <div className="faq-row">
          <div className="faq-left">
            <div className="faq-sub-card">
              <div className="faq-dot green-dot badge-sec"></div>  Frequently Asked Questions 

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
