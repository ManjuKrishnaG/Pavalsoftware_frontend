import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "What are the reasons to employ quality analyst professionals?",
    answer:
      "They can assist in recognizing defects ahead of time, saving time, and cutting costs and delivering separating user experience.",
  },
  {
    question: "How are automated testing and manual testing provided?",
    answer:
      "Yes we provide test, manual and automated testing services on all sorts of applications.",
  },
  {
    question: "Will your QA team work along with my current developers?",
    answer:
      "Absolutely. We collaborate with your team in order to offer seamless collaborative testing.",
  },
  {
    question: " What do you do to assure application security?",
    answer:
      "All our security testing is rigorous and we make sure to protect sensitive information prior to deployment of the information.",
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
