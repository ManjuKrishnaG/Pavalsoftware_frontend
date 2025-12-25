import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "How to be the best iOS development firm in Coimbatore?",
    answer:
      " Pavalsoft has the expertise of delivering complete end to end iOS solutions based on quality, performance, and impacting the business with experienced developers and quality processes.",
  },
  {
    question: "What are the iOS technologies that you employ?",
    answer:
      " Our production apps are constructed with Swift, SwiftUI, Objective-C, Core Data, and most recent Apple SDKs to produce contemporary, high-performance apps.",
  },
  {
    question: " What is the timeframe to create an iOS application?",
    answer:
      " The work on the project is regulated by its complexity, yet the majority of the developed applications are realized within 8 16 weeks.",
  },
  {
    question: "Do you do App Store submission?",
    answer:
      "Yes, we make your app comply with the guidelines of Apple and deal with the entire process of submission.",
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
