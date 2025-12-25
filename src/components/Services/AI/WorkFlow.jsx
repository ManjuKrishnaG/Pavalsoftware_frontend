import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/ai/5.jpg";

const steps = [
  "Requirement Analysis",
  "Data Collection and Preparation",
  "AI Model Design",
  "Prototype Development",
  "System Integration",
  "Testing & Optimization",
  "Deployment",
  "On-going Support & Training",
];

const stepsPara = [
  "We regimentally analyse your business goals, challenges around operational processes and industry specific requirements to frame a road-map, that is personalised around AI.",
 "We collect quality datasets related to our area of interest that is available in any which way. We clean, arrange and format them to make it fit and accurate. This phase is particularly important to train AI models capable of giving consistent, actionable outputs.",
 "We can make intelligent decisions about algorithms, neural network architectures and machine learning techniques to ensure a result that meets your performance requirements, scalability requirements and budgets. To be suitable in real-world applications, speed and accuracy are of importance to our designs.",
  "We develop a working proof-of-concept prior to rolling out the actual capability on a full basis. This enables stakeholders to understand the affect and can make the decisions early in the project based on data.",
  "We manage to perfectly integrate AI solutions into your current tools, platforms, and workflows without interrupting current operations. Such integration allows combining the human and AI teams to cooperate effectively.",
  "AI engineers in WiLab thoroughly validate the system, test its accuracy and do stress simulations to ensure it is not prone to breakdowns under various conditions. Our tuning of algorithms also allows us to make them more efficient and cut processing time.",
  " We implement the AI solution by a zero-downtime solution so that your personnel could have their adjustment period calmly. This deployment plan is low-risk, high-adoption and high-early-productivity.",
  "We offer 24/7 monitoring, continuous performance updates and retraining on models when needed. Also, we provide training to the staff so that your employees can fully utilize the capabilities of AI to bring prolonged successes."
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
          Proven AI Success Workflow

          </h2>
          <p className="workflow-para">
         Data to Intelligence- We provide excellence
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
