import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: " What cybersecurity services does Paval Soft provide?",
    answer:
      "Paval Soft offers advanced services including threat detection, data protection, cloud security, and incident response, ensuring comprehensive protection for businesses across industries.",
  },
  {
    question: "Why should my business choose Paval Soft for cybersecurity?",
    answer:
      "We combine proven expertise, enterprise-grade tools, and proactive monitoring to deliver reliable, scalable solutions that safeguard business operations without compromising growth.",
  },
  {
    question: "How does Paval Soft ensure data security and compliance?",
    answer:
      "Our solutions align with global standards, ensuring encrypted data protection, regulatory compliance, and ongoing audits to maintain business integrity and trust.",
  },
  {
    question: "Can cybersecurity services be customized for my industry?",
    answer:
      "Yes. We design industry-specific solutions for sectors such as healthcare, finance, retail, government, and manufacturing, addressing unique risks and regulatory requirements.",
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
