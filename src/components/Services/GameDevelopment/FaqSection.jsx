import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/game/7.jpg";

const faqData = [
  {
    question: "Why Pavalsoft to make your game?",
    answer:
      "Being the most outstanding game development company in Coimbatore we combine creativity, technology, and strategy to develop award-winning games.",
  },
  {
    question: "What platforms do you make games on?",
    answer:
      "We develop to mobile, PC and console so that absolutely all possible reach and interaction is ensured.",
  },
  {
    question: "Are you capable of both 2D games as well as 3D games?",
    answer:
      " Yes. Being the most successful game development company in Coimbatore, we are well versed in both 2D and 3D development.",
  },
  {
    question: "Do you offer post launch mending?",
    answer:
      " Absolutely. We provide constant updates, performance tuning and player engagement tactics.",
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
