import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/AppDevelopment/5.jpg";

const steps = [
  "Requirement Gathering",
  "Planning & Strategy",
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Testing & QA",
  "Deployment",
  "Ongoing support",
];

const stepsPara = [
  "We  gather as many requirements and record every technical requirement so that your vision can be mapped into a strong plan that can be executed.",
  "As the best app development company in Coimbatore, we create a roadmap for the project with a ledger of achievements, timelines, resources and success measurements.",
  "Our designers are committed to creating the most modern and accessible UI's possible. We always strive to make navigation intuitive that encourages user journeys.",
  "We create mobile and desktop optimized, cross platform interfaces that are performant, highly interactive, and load fast to ensure the best user experience.",
  "Our team wants to engineer architecture for features, security of data, and allow the app to integrate with third-party applications for payment transactions.",
  "We conduct extensive functional and compatibility testing on all the components and features to make sure we deliver a stable and bug free application.",
  "We will take care of all your store submissions, track your app's performance, and provide you with continual updates to give you ongoing success.",
  "ongoing updates and support to ensure your app stays performing.",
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
           Step-by-Step Mobile App Development Process 
demand Gathering

          </h2>
          <p className="workflow-para">
         We understand your business pretensions and define specialised specs.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
