import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/cloudcomputing/7.jpg";

const faqData = [
  {
    question: " What cloud services does Paval Soft provide?",
    answer:
      " We offer comprehensive cloud solutions across AWS, Azure, GCP, and Multi-Cloud platforms, including migration, deployment, infrastructure management, analytics, and AI services.",
  },
  {
    question: "How can cloud adoption benefit my business?",
    answer:
      " Cloud adoption helps businesses scale resources, reduce operational costs, enhance collaboration, and accelerate innovation, while ensuring secure and reliable infrastructure.",
  },
  {
    question: "What is Multi-Cloud, and why is it important?",
    answer:
      " Multi-Cloud means using multiple cloud providers for workloads. It improves performance, avoids vendor lock-in, ensures redundancy, and strengthens security.",
  },
  {
    question: "How does Paval Soft ensure data security?",
    answer:
      " We implement advanced security measures, encryption, access controls, and compliance standards to protect your data across all cloud platforms.",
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
