import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/AndroidDevelopment/5.jpg";

const steps = [
  "Requirement Gathering",
  "UI/UX Designing",
  "Architecture Planning",
  "Development & Coding",
  "API & Integration of Features",
  "Quality Testing",
  "Deployment",
  "Post-Launch Support",
];

const stepsPara = [
  "We commence with a profound examination of your business intentions, target customers and the competitive environment. This is so that we come up with a practical and executable development roadmap within which we match the features of your app to market needs and expectations of the users.",
  "Our designers are novel and produce smooth navigable interfaces which are not only attractive but also with high functionality. All the design choices are concentrated to increase user satisfaction and maintain the experience as smooth, contemporary, and comprehensible in terms of Android concepts of usability.",
  "We create a very scalable backend structure that will be able to support growth, user traffic and upgrades in the future. Our planning is geared to making sure the app is secure, stable and scalable even as your business transforms.",
  "Our developers produce efficient, maintainable, high-performance code subscribing to Android development best practices. All features are customized according to your demands and with simplicity of use and sustainability.",
  "We are harmonizing compatible features like payment gateways, GPS tracking, push notifications, and third party APIs. This move is to see to it that your app is not just feature-rich but also had the capability of providing an interactive user experience as well.",
  "Our Q&A team takes very strict manual and automated tests to remove bugs, glitches and performance problems. Be it functionality or security, we ensure your application produces impeccable results in all Android powered devices.",
  "We do all the publishing, including publishing the app store listings and supplying Google with all the requirements to achieve compliance with Google Play. We adopt the strategy to have maximum visibility and easy launch without delays.",
  "After launch, we will continue to update, bug fix and enhance your app to remain competitive. With us to backup, your Android application will be updated, ensuring your Android app is relevant, secure and optimized to run on the latest operating systems.",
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
         Android Apps Development Proven Process

          </h2>
          <p className="workflow-para">
         Frame Concept to deployment with success
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
