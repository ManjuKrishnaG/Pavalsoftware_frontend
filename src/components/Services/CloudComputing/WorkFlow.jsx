import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/cloudcomputing/5.jpg";

const steps = [
  "Business Continuity Assurance",
  "Vendor Flexibility Options",
  "Optimized Workloads Efficiency",
  "Enhanced Security Protocols",
  "Innovative AI Integration ",
  "Regulatory Compliance Assurance",
  "Global Performance Optimization ",
  "Data Backup Reliability",
];

const stepsPara = [
  "Maintain operations seamlessly during outages with Paval Soft’s multi-cloud failover solutions.",
 " Prevent vendor lock-in by strategically allocating workloads across various cloud providers.",
  "Load workloads onto the most appropriate cloud platform to achieve optimal performance and minimal costs.",
  " Implement multi-layered cybersecurity protocols on various cloud environments for high-strength protection.",
  " Utilize AI services across clouds to support actionable insight and predictive analytics.",
  " Validate compliance with international and local standards through our multi-cloud expertise.",
   "Provide quicker, dependable user experiences across the globe via geographically dispersed cloud facilities.",
   "Safeguard critical business data with secure backups and disaster recovery solutions across clouds."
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
       Advanced Cloud Advantages

          </h2>
          <p className="workflow-para">
       Why Choose Paval Soft Multi-Cloud Solutions?
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
