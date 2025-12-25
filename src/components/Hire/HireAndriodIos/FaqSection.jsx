import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/home/img18.png";

const faqData = [
  {
    question: "What is the expertise of your Android & iOS developers?",
    answer:
      "Our programmers are well trained in native development, such as Swift (iOS) and Kotlin/Java (Android). We are also experts in cross-platform frameworks to provide flexible and strong mobile solutions.",
  },
  {
    question: "What is your process for Android & iOS app development?",
    answer:
      "Our approach is Agile development methodology that allows us to offer an open and ongoing collaboration process. We provide an end to end mobile application development process, including UI/UX design, deployment, and maintenance.",
  },
  {
    question: "How do you ensure the quality of the apps you develop?",
    answer:
      "The quality we promise is supported by testing in all our products, where unit, integration, and user acceptance testing is done. Our development emphasis is on clean, scalable code to deliver performant, safe app.",
  },
  {
    question: "What are the different engagement models to hire Android & iOS developers?",
    answer:
      "We provide agile engagement models, such as project-based contracts, dedicated teams, and staff augmentation. You are free to select the model that suits your business conditions and frame the schedule according to the plan.",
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
