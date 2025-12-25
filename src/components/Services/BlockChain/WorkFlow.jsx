import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/blockchain/5.jpg";

const steps = [
  "Requirement Analysis",
  "Blockchain Consultation",
  "Architecture Planning",
  "UI/UX",
  "Smart Contract Development",
  "Integration Services",
  "Testing & Optimization",
  " Deployment & Support",
];

const stepsPara = [
  "The first step is a thorough knowledge of your business model and processes as well as objectives. Our specialists provide a roadmap of how blockchain would help address your specific challenges and opportunities to optimize, remain compliant and transparent.",
  "Our experts demonstrate the potential of blockchain in your sector and guide you to select the most appropriate type of it -public/private/consortium to make your solution perfectly fit the operational necessity and the long-term scalability.",
  "We produce a powerful technical roadmap that will outline the structure of nodes, consensus protocols, and smart contract frameworks. This makes your blockchain network fast, safe and interoperable.",
  "Simplicity is the requirement to operate it as a user. Our UI/UX developers will create the most intuitive dashboards, easiest data presentation, and, at the same time, simple navigation so that neither technical nor non-technical can ever become lost or unable to interact with your blockchain system.",
  "We write self-executing, tamper-resistant contracts that automatically undertake arrangements minimizing work and the vulnerability of risks. All contracts are performance and security verified prior to being put into operation.",
  "Our team also makes sure your blockchain solution will work coherently with your current business software and APIs as well as third-party platforms to build a connected and streamlined digital ecosystem.",
  "We carry out comprehensive security tests, load tests and compliance tests before any implementation goes live so that the blockchain solution fits the industry standards and can be error-free.",
  "We roll out your blockchain network with accuracy, offer real-time oversight, offer ongoing maintenance upgrades and troubleshooting to ensure that your business is on top of the changes in the technological environment.",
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
           Our Blockchain Development Stages Which Dispense Perfection
          </h2>
          <p className="workflow-para">
        Composition innovation to secure and scalable blockchain propositions
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
