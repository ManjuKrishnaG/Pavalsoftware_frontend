import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/contentwriting/7.jpg";

const faqData = [
  {
    question: "How will your content increase my sales or leads?",
    answer:
      "We craft content that speaks to your target audience, drives engagement, and encourages them to take action, boosting conversions.",
  },
  {
    question: "Can you handle multiple types of content at once?",
    answer:
      "Yes, our team efficiently manages blogs, website copy, social media, emails, and more, maintaining consistency across all platforms.",
  },
  {
    question: " How do you ensure the content stays relevant over time?",
    answer:
      "We incorporate trends, audience insights, and SEO updates to keep content fresh, effective, and aligned with market shifts.",
  },
  {
    question: "Will I have a dedicated point of contact?",
    answer:
      "Yes, each client gets a dedicated manager to oversee projects, provide updates, and ensure smooth communication throughout.",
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
