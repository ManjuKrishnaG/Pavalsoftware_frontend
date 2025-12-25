import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/blockchain/7.jpg";

const faqData = [
  {
    question: "List the industries which can have blockchain development value?",
    answer:
      "Blockchain presents an efficient, transparent, and secure system that can be used in the field of finance, healthcare, supply chain, and real estate among others.",
  },
  {
    question: "Is blockchain technology in a secure place?",
    answer:
      "Blockchain is Secure in nature since it uses cryptographic encryption, distributed data and immutable ledgers, thereby preventing unauthorized revisions.",
  },
  {
    question: "Does Pavalsoft have the capability to implement blockchain to my systems?",
    answer:
      "Of course, being the leading blockchain development firm in Coimbatore, we guarantee seamless integration of blockchain with existing infrastructures.",
  },
  {
    question: "What is the time duration of blockchain development?",
    answer:
      " The time scale of the development ranges between weeks and months depending on complexity, features and the required customization.",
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
