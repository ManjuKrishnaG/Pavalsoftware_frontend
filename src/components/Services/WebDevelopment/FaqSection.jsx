import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: " What is the time frame to develop a web site?",
    answer:
      "The schedule is pegged on the complexities of the project. A basic business website can cost 2-4 weeks whereas eCommerce or custom web application can require 2-3 months development. We also use an agile process so as not to delay the process of delivery at the expense of the quality.",
  },
  {
    question: "Will my site work with mobile?",
    answer:
      "Yes. All our websites are responsive, that is, they adjust easily to desktops, tablets, and mobile use. This ideal will guarantee uniform user-experience on any screen.",
  },
  {
    question: "Will you redesign my current site?",
    answer:
      "Absolutely. Your site can use either an aesthetic update, performance boost or a redesign entirely, and we can adapt it accordingly, saving valuable data and driving better SEO results.",
  },
  {
    question: "Do you provide SEO friendly site development?",
    answer:
      "Yes. Whether it is the clean code structure and streamlined speed or the metadata and schema integration, we make sure that your site is search-engine-friendly at its inception increasing your presence online.",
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
