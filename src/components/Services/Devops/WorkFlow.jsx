import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/devops/5.jpg";

const steps = [
  " Planning & Strategy",
  "Code Development",
  "CI - Continuous Integration",
  "Automated Testing",
  "Continuous Delivery (CD)",
  "Security Integration",
  "Monitoring & Feedback",
  " Iteration & Improvement",
];

const stepsPara = [
  "It originally entails in-depth conversation in an attempt to learn your business goals and short term prospects, user anticipation and competition around the business. The objectives are clear, the time schedules are feasible, and the roles of each player are handed over.",
  "Our iOS engineers adhere to scalable and maintainable coding 5 practices including secure standards, modular architecture and clean code. All characteristics are created following the vision on efficiency enhancement, user experience, and long-term versatility.",
  "CI pipelines help us make changes made by individual developers to a common repository automatic. Each integration leads to automated builds hence the ability to be informed early enough in the integration any issue with the integration leading to no delays later in the development.",
  "Our test teams run automated test suites after every build that have expanded to include unit testing right up to U/I testing to ensure compliance with performance, security and functionality. Such proactive processing entails that any perceived bugs or regressions are identified and addressed prior to deployment being done.",
  "On each of our CD pipelines we have deployment-ready builds, they are automatically packaged and deployed to either staging or production environment without human intervention. This leads to quicker releases, less downtime and higher release quality consistency.",
  "DevSecOps best practices put security into each and every stage. We scan the vulnerabilities, introduce the code security checks and establish the threat detection tools as",
  "We have real-time monitoring tools with which we actively monitor the performance of our apps, error logs, and user activities after deployment. This iterative process will allow us to know right away where the bottlenecks are, to maximize performance and to increase the level of satisfaction of its users.",
  "We do not end at launching. At regular intervals and guided by the observations we make and the changing demands of the market, we update our releases with additional features, improvements on old ones and keeping your iOS app up-to-date and competitive."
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
            Our Proven DevOps Workflow for iOS Development

          </h2>
          <p className="workflow-para">
         From planning to delivery, our DevOps workflow ensures efficiency, security, and quality in every iOS project.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
