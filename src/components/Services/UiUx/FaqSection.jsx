import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/UI&UXDesign/7.jpg";

const faqData = [
  {
    question: "What makes you the stylish UI/ UX design company in Coimbatore?",
    answer:
      "We concentrate on stoner psychology, business pretensions, and visual liar to produce high-performance designs that are measurable and scalable.",
  },
  {
    question: "Will you help us redesign our app or website?",
    answer:
      "Absolutely. If you want a complete redesign or slight changes we will bring your UX to today’s design standard.",
  },
  {
    question: "What is your approach to breaking down and planning the user journey ahead of designing?",
    answer:
      "Prior to creating visual elements, we develop low-fidelity interface sketches, along with interactive mockups, to solidify layout, flow, and the overall value proposition. This allows us to ensure that each design decision will facilitate user experience and address business objectives.",
  },
  {
    question: "Do you also handle development?",
    answer:
      "We offer design-to-law handoff support and can work alongside your dev platoon or our in-house mates for end-to-end delivery.",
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
