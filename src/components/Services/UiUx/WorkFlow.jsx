import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/UI&UXDesign/5.jpg";

const steps = [
  "Discovery & Research",
  "Experience Strategy",
  "UI/UX Mapping",
  "Visual UI Design",
  "Frontend Alignment",
  "UX Testing",
  "On-going support",
  "Nonstop Advancements",
];

const stepsPara = [
  " We make sense of all the insights we gather during market research, stakeholder interviews and competitor research, to overall define user goals.",
  "We organize the content through a clear information architecture that meets the goals of your business and aligns with your users' behavior.",
  "We create wireframes, and layout structures that can be used as blueprints for the visual designs help us focus on usability, functionality and flow.",
  "As the best UI/UX design company in Coimbatore, we create visual systems that are cohesive, accessible, and visually stunning that represent your brand.",
  "The developer friendly design files are structured to allow for easy transitions between styles and seamless design implementation.",
  "Testing the designs, usability tests, and analyzing user feedback will validate the designs and guide further improvements long after their launch. ",
  "During the execution of the project we will work with your internal or external team of developers to create a final product as close to the intended user experience.",
  "User experience doesn't end with deployment, and evolves. After deployment we will conduct user feedback, session recordings, and performance analytics. ",
];

const WorkFlow = () => {
  return (
    <section className="workflow-section">
      <div className="workflow-container">
        <div className="workflow-left">
          {steps.map((step, index) => (
            <div className="workflow-card" key={index}>
              <h2 className="step-number">
                {String(index + 1).padStart(2, "0")}.
              </h2>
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
            From Vision to Interaction: Our UI/ UX Design Process
          </h2>
          <p className="workflow-para">
            We understand your business pretensions and define specialised
            specs.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
