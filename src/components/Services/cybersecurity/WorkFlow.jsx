import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/website/img4.jpg";

const steps = [
  "Healthcare Security",
  "Financial Protection",
  "Retail Defense",
  "Manufacturing Safety",
  "Government Resilience",
  "Education Safeguard",
  "Telecom Security",
  "Energy Protection",
];

const stepsPara = [
  "Protecting patient information and hospital infrastructure from breaches to maintain the continuity of healthcare delivery.  ",
  " Delivering advanced fraud prevention, compliance security, and transaction monitoring for trusted banking environments.",
  " Protecting e-commerce platforms from payment fraud, data theft, and evolving customer-targeted cyber risks.",
  " Protecting industrial systems, IoT devices, and supply chains against disruption or data theft.",
  "Enhancing national data security through compliance-driven, scalable, and resilient defenses.",
  "Enabling safe learning environments by protecting institutional data and online education platforms effectively.",
  "Securing communication networks from espionage, fraud, and large-scale distributed denial-of-service attacks.",
  " Protecting energy grids, smart meters, and utilities from cyber disruption and system compromise.",
];

const WorkFlow = () => {
  return (
    <section className="workflow-section">
      <div className="workflow-container">
        <div className="workflow-left">
          {steps.map((step, index) => (
            <div className="workflow-card" key={index}>
              <h2 className="step-number">{String(index + 1).padStart(2, "0")}.</h2>
              <h4 className="step-title">{step}</h4>
              <p className="step-desc">{stepsPara[index]}</p>
            </div>
          ))}
        </div>

        <div className="workflow-right">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Work Flow
          </div>
          <h2 className="workflow-heading">
          Advanced Cybersecurity Across Diverse Industries Worldwide


          </h2>
          <p className="workflow-para">
       Paval Soft powers industries with specialised cybersecurity, driving safe digital transformation and risk-free business growth.

          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
