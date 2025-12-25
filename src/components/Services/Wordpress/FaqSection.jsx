import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/wordpress/7.jpg";

const faqData = [
  {
    question: " What are the reasons to develop WordPress at Pavalsoft?",
    answer:
      " Being the leading WordPress development company in Coimbatore, Pavalsoft has the ability to provide custom solutions, performance, and constant support.",
  },
  {
    question: "Are it possible to customize the current WordPress websites?",
    answer:
      " Yes we can update, plan and improve legacy websites to be up to date in design and performance.",
  },
  {
    question: "Do you have e-commerce WordPress sites?",
    answer:
      " Absolutely. We design WooCommerce retail stores that are rich in features, secure and scalable to optimize the e-commerce potential.",
  },
  {
    question: "What do you do to make the site secure?",
    answer:
      " To maintain your site healthy we employ top-quality security plugins, continuous updating, and performance control.",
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
