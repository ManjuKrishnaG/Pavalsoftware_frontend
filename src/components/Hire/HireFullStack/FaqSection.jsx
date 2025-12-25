import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "What technologies are your Full Stack Developers skilled in?",
    answer:
      "Our developers are proficient in a wide range of technologies, including front-end frameworks like React and Angular, and back-end languages such as Node.js, Python, and Java.",
  },
  {
    question: "What are the engagement options for hiring?",
    answer:
      "We offer flexible hiring models to fit your project, including full-time, part-time, and project-based contracts. You can hire on an hourly, monthly, or fixed-cost basis.",
  },
  {
    question: "How do you ensure clear communication and project updates?",
    answer:
      "Our developers work in a transparent process, providing regular updates and working closely with your team. We use standard project management tools to ensure everyone is on the same page.",
  },
  {
    question: "How do you ensure the quality of your developers?",
    answer:
      "We have a rigorous vetting process that includes technical assessments and interviews to ensure all our Full Stack Developers possess the expertise and experience to deliver high-quality work.",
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
