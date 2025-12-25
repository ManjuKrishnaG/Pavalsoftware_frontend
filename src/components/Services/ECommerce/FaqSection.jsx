import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/e-commerce/7.jpg";

const faqData = [
  {
    question: "Why is Pavalsoft so far my e-commerce store?",
    answer:
      " Surpassing the expectations of our clients, we at BizWitKnow technologies provide safe, expandable and superior performance as the leading eCommerce development firm in Coimbatore..",
  },
  {
    question: "Are you B2B, and B2C e-commerce developer?",
    answer:
      " Sure, our specialty is development of custom solutions to B2B and B2C markets.",
  },
  {
    question: "What are your development technologies?",
    answer:
      " Our technologies are Magento, Shopify, Woocommerce, Laravel and custom-built.",
  },
  {
    question: "Do you have the ability to plug in your own payment gateways",
    answer:
      " Absolutely! We incorporate safe and multiple payment gateways to make it handy to the customers.",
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
