import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: " How quickly can I hire a PHP developer from Paval Soft?",
    answer:
      " You can get started within a few days, depending on your project requirements and developer availability.",
  },
  {
    question: "What skills do your PHP developers have?",
    answer:
      " Our developers are skilled in PHP frameworks like Laravel, CodeIgniter, and Symfony, along with MySQL, JavaScript, and API integration.",
  },
  {
    question: "Can your PHP developers work with my in-house team?",
    answer:
      " Yes, they can collaborate with your internal team and external vendors to ensure smooth project execution.",
  },
  {
    question: " How do you handle confidentiality and data security?",
    answer:
      " We sign NDAs and follow strict security measures to safeguard your code, data, and business information.",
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
