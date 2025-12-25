import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/iot/5.jpg";

const steps = [
  "Requirement Discovery ",
  "System Architecture Design",
  "Setup of device connectivity",
  " Cloud & Data Integration",
  "Custom Application Development Incorporated",
  "Testing & Optimization ",
  "Deployment & Integration ",
  " Continuous Support, Upgrades ",
];

const stepsPara = [
  
  "The process starts with what you exactly need in terms of IoT, business goals, and industry challenges. This step will serve a complete picture of your actual business processes, networking needs, and desired product outputs before proceeding to the tech blueprint.",
  "Our architects plan a customized IoT ecosystem which is robust and scalable. This would encompass a map of communication procedures, network design, levels of security and integration channels to accommodate future enlargements and technological change.",
  "We are attaching physical devices, sensors, and gateway so that we can have seamless flow of data. The hardware pieces used in our team to talk to each other in real-time and be responsive to your IoT network with instantaneous responsiveness.",
    "Data on your IoT system can only be as strong as the accessibility and security. We connect cloud platforms to store processes, and analyze your IoT data on your secure cloud platform enabling seamless device-to-device and application-to-application interoperability.",                 
  "We create user friendly applications, on the mobile to the web dashboards, enabling you to monitor, manage and automate devices effortlessly. All the apps are made using intuitive user interfaces and powerful analytics so that the control is in your hands.",
  "Our solutions are rigorously tested, benchmarked, audited on security and stress tested, before we deploy. This is to make sure that each element of your IoT systems cooperates impeccably in actual conditions.",
  "Ensure that your IoT solution is seamlessly integrated into your current infrastructure, but we also take complete responsibility for the process. This will involve the configuration of the network set ups, device on boarding, and minimal interference with operations.",
  "Your IoT system has to be scaled up as your operations continue to expand. We provide maintenance, performance adjustment, and feature enhancements so that your solution can remain competitive and up to date.",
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
       Our Proven Workflow in IoT Development of Future-Ready Solutions

          </h2>
          <p className="workflow-para">
        Bestow precise, scalable and innovative end-to-end IoT solutions to transform your business like never before.

          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
