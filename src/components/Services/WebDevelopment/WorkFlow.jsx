import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/website/img4.jpg";

const steps = [
  "Requirements Gathering",
  "Planning & Strategy",
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Testing & QA",
  "Deployment",
  "Maintenance & Support",
];

const stepsPara = [
  "To get started, we have extensive discovery sessions to understand your goals, challenges and vision. Our team talks to stakeholders to capture detailed requirements, to perform user research and ensure everything is in-line with business objectives. ",
  "We build a custom development roadmap that identifies the project architecture, timeframes, technology stack, risks, and resource allocation. We deliver value to your business as efficiently and predictably as possible.",
  "Our designers create interactive wireframes and high-fidelity mockups. All interfaces are designed to enhance usability, accessibility, and visual consistency with all devices - creating delightful digital experiences that are conversion oriented.",
  "Our front-end developers will design and implement the finished product by coding it. We use a mobile-first methodology to ensure your product supports complex screens across desktops, tablets, and smartphones",
  "We handle everything from user authentication and API integrations to processing business logic and designing database architecture. Every line of backend code and every function is crafted with a predetermined level of quality.",
  "Our testing includes both manual and automated testing, unit testing, integration testing, usability testing, performance testing, security testing, etc. We find bugs to place on the list of issues to deal with, so when you launch your product, it is ready.",
  "Our DevOps team will assist in deploying your app or service in a way that allows it to scale in production without disruption. Our team incorporates CI/CD pipelines, is cloud-native, and leverages containerization when possible.",
  "We provide monitoring, ongoing support, version upgrades, and new features after the production launch. Our goal is to maintain and optimize your product whenever necessary, help secure it, and increase scalability to meet user demand.",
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
            Designed for effectiveness, <br />
            erected for Growth
          </h2>
          <p className="workflow-para">
            As the stylish web development company in Coimbatore, we follow a proven 8-step
            approach to ensure every design meets prospects.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
