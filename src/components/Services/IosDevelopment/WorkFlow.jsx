import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/ios/5.jpg";

const steps = [
  "Requirement Analysis",
  "UI/UX Design",
  "App Architecture Planning",
  "Core Development",
  "API and Feature Integration",
  "Quality Testing",
  "App Store Deployment",
  "Post-Launch Support",
];

const stepsPara = [
  "We begin by carrying out a detailed consultation to get a good idea about your business aims, target customers, and functionality needs. This process makes your app fit your expectations and goals as well as user expectations.",
  "The interface must be intuitive, attractive, and easy to use; designers we work with do it perfectly. All the items are deliberately planned to give the non-obstructive movements, brand familiarity and a compelling user encompassing user.",
  "We study the most effective technology stack, frameworks and architecture patterns in order to develop a highly scalable, secure, and future-ready iOS application. This planning phase guarantees the best functioning and future updates would be easy.",
  "The latest Apple frameworks – Swift and SwiftUI applied by our talented iOS developers ensure the implemented designs and plans are turned into an amazing app. All features are made accurately to provide fluent operation and outstanding performance.",
  " We use a strong and beneficial third party API, payment gateway, location services and other features which can help your app to extend its capabilities and lead to a more rich user experience.",
  "Your app would be strictly tested, functionality, performance, security and compatibility would be taken care of before launching. We make sure the app is bug-free, completely secure, and performs regularly no matter which iOS device and version you use.",
  "We handle the entire submission to the Apple app store to make sure your app complies with all of the Apple standards and can successfully pass through the review stage without any hiccups ensuring a straightforward deployment.",
  "After launching, as we monitor and update your apps, fix bugs and improve new features, we are able to ensure your app remains lean, secure, and continues addressing the needs of users.",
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
           Our iOS Development Process Which Makes It Successful

          </h2>
          <p className="workflow-para">
        Efficient hard-quality steps of iOS app delivery.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
