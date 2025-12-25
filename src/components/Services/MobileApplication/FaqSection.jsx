import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/mobileapplication/7.jpg";

const faqData = [
  {
    question: "What should one consider when deciding on Pavalsoft, as a mobile app development firm?",
    answer:
      "Since we are the leading mobile App development company at Coimbatore with end to end solutions that offered successful results.",
  },
  {
    question: "Do you create Android and iOS applications?",
    answer:
      "Yes we are specialists in native mobile applications and cross platform mobile applications.",
  },
  {
    question: "What is the time taken on the development of an app?",
    answer:
      " It is fairly complex and can take anywhere between 2 and 6 months.",
  },
  {
    question: "Is my app going to be secure?",
    answer:
      " Absolutely. There are stringent security measures, and encryption of user data.",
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
