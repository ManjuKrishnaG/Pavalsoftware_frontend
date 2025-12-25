import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/mobileapplication/5.jpg";

const steps = [
  "Requirement Analysis",
  "User Interface/User Experience Wireframing",
  "Prototype Development",
  "Agile Code Process",
  "APIs integration",
  "Quality Testing",
  "Deployment & Launch",
  "Ongoing support",
];

const stepsPara = [
   "Our process begins with an in-depth consultation in order to ensure we grasp what your business does to achieve its objectives, the demographic you are interested in, and how we can make it functional.",
   "Creative designers interpret the ideas into a specific wireframe to provide a map of the navigation flow and the hierarchy of the app interface. The step will provide an intuitive user flow, better accessibility, and appealing graphics even before the development ensues.",
   "We create interactive prototypes which pretend a true user experience so that you can investigate the appearance and feel of the application quite early. This is to enable immediate feedback and rectification and save the costly modification at the later development stages.",
   "Our programmers operate in short agile sprints, aiming at small, and manageable short-term deliverables. It provides greater efficiency and flexibility and gives you greater control as you can review progress intermittently.",
   "We integrate your app to third-party services including payment gateways, location tracking, CRM systems and so on, which are essential. Such combinations extend the ability, work power, and user satisfaction.",
   "Functional, usability and performance tests are performed by our QA professionals on a variety of devices to make sure the product is resistant on numerous platforms. This makes the app free of bugs, safe and streamlined to ensure the user experience is smooth.",
   "Once accepted, we release your application on respective app stores according to all platform requirements being followed to make the launch successful. We also do configurations, submission and version control to effortless release.",
   "We do not stop after launching your project, we offer round-the-clock monitoring, improvement, speed up improvements, and feature extensions. This makes sure that your application remains current, safe and competitive within the dynamic digital world."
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
           Seamless Mobile Development from Concept to Launch

          </h2>
          <p className="workflow-para">
       Turning Ideas into Feature-Rich Mobile Experiences
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
