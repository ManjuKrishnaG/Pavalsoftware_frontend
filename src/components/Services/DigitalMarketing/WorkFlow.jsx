import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/digitalmarketing/5.jpg";

const steps = [
  "Business Analysis & Market",
  "Strategy Design",
  "Creative Campaign Development",
  "Multi-Channel Execution",
  "Enterprise Analytics",
  "Optimization & Scaling",
  "Engaging with the Customer & Retention",
  "Growth Planning",
];

const stepsPara = [
  " We begin by digging deep into your business, target audience and your competitors in order to find the untapped opportunities.",
  " There are clear goals and strategies are developed specifically around your brand needs.",
  " Whether it is persuasive advertising or going viral, we create campaigns that speak to your customers.",
  " It has used the tools of SEO, SEM, social media, email, and content marketing to reach their maximum.",
  "Advanced tracking tools are used and every campaign can be tracked in real time to have measurable success.",
  " The ongoing optimization and optimization will keep improving our ROI since we optimize the targeting and messaging.",
  " We retain your clients by offering customer rewards, special offers and consistency in correspondence.",
  " In addition to short term achievements, we will prepare long-term brand leadership in your business sector."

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
          Our Digital Marketing Excellence Process Guaranteed!
          </h2>
          <p className="workflow-para">
              A data driven inbound marketing strategy to drive your online initiatives and stay ahead of competition.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
