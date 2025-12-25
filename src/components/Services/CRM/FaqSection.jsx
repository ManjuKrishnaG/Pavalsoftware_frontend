import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/crm/7.jpg";

const faqData = [
  {
    question: "What makes this CRM different from others?",
    answer:
      " It combines AI-driven insights, automation, and an intuitive interface to give your team everything they need to work smarter, not harder.",
  },
  {
    question: " Can the CRM integrate with my existing tools?",
    answer:
      " Yes. It integrates seamlessly with email, accounting software, e-commerce platforms, and other popular business tools to keep all your work connected.",
  },
  {
    question: "Is it easy to set up and use?",
    answer:
      " Absolutely. With a guided onboarding process, you can get started quickly—no technical expertise required.",
  },
  {
    question: " How can CRM help in customer retention?",
    answer:
      "By tracking interactions, preferences, and purchase history, CRM enables personalized follow-ups that strengthen relationships and keep customers coming back.",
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
