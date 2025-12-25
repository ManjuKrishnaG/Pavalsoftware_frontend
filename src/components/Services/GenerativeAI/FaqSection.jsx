import React from "react";
import "../../../assets/css/Home/faqSection.css";
import faqimg from "/assets/images/services/genrativeai/7.jpg";

const faqData = [
  {
    question: "What is Generative AI and what does it have to do with my business benefits?",
    answer:
      " Generative AI offers new content originality: a text to image, which increases efficiency, creativity, and individualization of your company operations.",
  },
  {
    question: "What makes Pavalsoft a good choice for Generative AI development?",
    answer:
      "We are the leading Generative AI development company in Coimbatore and these services are offered with the experience of delivering bespoke AI implementations to impact measurable outcomes.",
  },
  {
    question: "Do you allow me to use Generative AI in my current systems?",
    answer:
      " Yes, we make sure that we do this without disturbing your existing platforms by making it fully integrated with them.",
  },
  {
    question: "Are Generative AI solutions of Pavalsoft very safe?",
    answer:
      " We also have sophisticated security systems to ensure that your information and AI resources cannot be penetrated by unauthorized users.",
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
