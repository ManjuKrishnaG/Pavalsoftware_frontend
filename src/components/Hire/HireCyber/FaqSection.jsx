import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "What do I require to engage the cybersecurity professionals in Coimbatore?",
    answer:
      "We begin by assessing the organization current security infrastructure, auditing, exposing the vulnerability and applying the best security protection strategies.",
  },
  {
    question: "What advantage will cybersecurity bring to agreements?",
    answer:
      "It secures information, ensures that you comply with this, minimizes chances of attack and guard your reputation as well as customer confidence.",
  },
  {
    question: "Do you integrate with our current security devices?",
    answer:
      "Yes. We pair, and streamline compatibilities with your existing stack, as well as optimize your overall security posture.",
  },
  {
    question: "What is the time frame of?Considering the extent of the impact, how quickly can this be seen?",
    answer:
      "The first results of threat detection and improvements are possible within days. Security transformation may take weeks or be dependent on complexity.",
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
