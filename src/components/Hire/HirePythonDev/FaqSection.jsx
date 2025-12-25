import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "Why should I hire a stylish Python inventor in Coimbatore?",
    answer:
      "Because original gift understands both your time zone and your business culture — delivering effective, custom-made results with global norms.",
  },
  {
    question: "Do your Python inventors have experience with Django and Flask?",
    answer:
      "Yes. Our platoon includes Django-certified inventors and Beaker experts for presto, scalable backend delivery.",
  },
  {
    question: "Can I hire on a yearly or hourly basis?",
    answer:
      "Absolutely. We offer flexible hiring models to match your design needs — whether it’s part-time, full-time, or corner-grounded.",
  },
  {
    question: "Do you give NDA and law power?",
    answer:
      "Yes. 100 per cent power of law is transferred to you, and NDAs are part of our standard onboarding process.",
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
            <p className="text-muted">
            </p>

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
