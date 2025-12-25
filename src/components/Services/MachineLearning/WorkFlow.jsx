import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/ML/5.jpg";

const steps = [
  "Requirement Discovery ",
  "Data Collection and Preparation",
  "Algorithm Choice and Design",
  "Model Training & Testing",
  "Integration with Applications",
  "Performance Optimization ",
  "Deployment and monitoring",
  "Ongoing support",
];

const stepsPara = [
"The stage will be focused on ensuring we map out a clear goal oriented ML strategy that is completely streamlined according to your requirements in terms of operations and future expansion plans.",
" We collect the data using valid sources, eliminate inconsistency and organize them in a form that can enhance the performance of an algorithm. This  will guarantee the quality and pertinence of datasets that have a direct influence on the accuracy of ML models.",
"On the basis of your problem set, there is a selection of a number of algorithms and the most suitable ones. We will then draw model architectures that are designed to meet your unique needs and are scalable and flexible enough to meet an emerging data pattern.",
"We train your ML using your datasets with accuracy so as to identify patterns and provide evidence. These models are then severely tested using simulated and actual environments in order to test the accuracy and reliability of the models.",
"After being validated, the ML models can be smoothly embedded in your business applications, platforms, or systems. That makes it seamlessly operate without upsetting the current workflows and create value out of your data immediately.",
" Post integration, we optimize the models to be more accurate, faster with low latencies and efficient. This continuous optimization keeps them optimized to perform optimally in spite of changes in data and business needs.",
" We implement the final ML models to your production setting, in the company of real time monitoring systems. Such constant observation aids us to identify the existence of anomalies, count performance, and insist on stabilization in the long term.",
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
             Our Expertise in Machine Learning Development Process
          </h2>
          <p className="workflow-para">
             We utilize raw data to generate actionable intelligence to make smarter decisions and develop a long term business.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
