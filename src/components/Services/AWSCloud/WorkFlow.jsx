import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/aws/5.jpg";

const steps = [
  "Requirement Analysis",
  "Cloud Architecture Planning",
  "Migration & Deployment",
  "Application Development",
  "Automation & DevOps",
  "Security Implementation",
  "Testing & Optimization",
  "Post-Launch Support",
];

const stepsPara = [
  "We start with a comprehensive evaluation of your business needs, work loads and shape AWS architecture that compliments your operational requirements and evolution goals. The step guarantees a distinct goal in cloud adoption and strategic migration plan.",
  "Our team will plan an enhanced and scalable AWS infrastructure where performance, security, and cost-effectiveness are our main concerns. We make sure the architecture is capable of growth of future business without compromising stability.",
  "We perform smooth application, database and workload migrations onto AWS at the least amount of downtime. Our deployment techniques have been tested and proven to ensure data integrity, compatibility and business operations not interrupted.",
  "We develop cloud-native applications that are built to be ultra-fast, agile, and scalable utilising the enormous service ecosystem that AWS offers. Every application is constructed in a way that will allow its efficiency in the usage of the resources and uplifting the experience of the user.",
  " We use CI/CD pipelines, automated scaled deployments, and infrastructure-as-code as we strive to speed up the deployment process and limits human control. This eliminates delays in the release of features and a stable infrastructure maintenance.",
  "Security is incorporated at each level using AWS Identity and Access Management, high level encryption, firewalls and twenty-four seven monitoring. Data protection and trust in the industry are complied to.",
  " We perform testing, load testing and vulnerability scanning to tune your AWS environment. This ensures that there is an optimum uptime and production of resources as well as optimum performance of the application.",
  " Our team of AWS professionals offers ongoing management, active updates, security patches and cloud cost optimization plans so that you can ascertain that your infrastructure is operating at full productivity and well prepared to face the future."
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
          The AWS Cloud Development Process Our Proven AI
          </h2>
          <p className="workflow-para">
       Providing the best end-to-end AWS cloud solutions that integrate speed, security and scalability to achieve a level of business growth like never before.

          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
