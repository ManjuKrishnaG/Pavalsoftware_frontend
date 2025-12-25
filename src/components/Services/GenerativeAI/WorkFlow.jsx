import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/genrativeai/5.jpg";

const steps = [
  "Requirement Analysis",
  "Data Collection & Compilation",
  "Model Selection",
  "Training of an AI Model",
  " Model testing and validation",
  "Seamless Integration",
  "Optimization & Fine-Tuning",
  "Ongoing Support",
];

const stepsPara = [
  "It all starts with a thorough consultation to be aware of your business vision, specifics, and your vision of the end result.We focus on defining both pain points and opportunities early to make sure that our Generative AI solutions will be purpose-built to help you succeed.",
  "All data points are thoroughly cleaned, normalized and arranged to be precise and ready to feed such advanced AI algorithms. Rigorous preparation filters out noise, improves the quality of your datasets, and optimizes the possible application to Generative AI models.",
  "We rely on your project requirements and suggest a state-of-the-art generative model, customizable neural networks, that may meet your demands best. The strategy that we take guarantees the highest performance, scalability, and industry relevance.",
  "Trained on curated, well quality databases, Generative AI can think, create, and evolve. The training process incorporates repetitive optimization so that your AI produces contextual, inventive, highly accurate outputs or any other artistic content.",
  "Your AI is thoroughly tested in a controlled environment, to ensure it is accurate, reliable and relevant, before deployment. We recreate real-life conditions, provide stress testing and output quality to make sure your AI makes it to production without losing integrity.",
  "Our engineers integrate your AI into production platforms with no interruption to current activity. We provide easy integration with APIs, databases, and third-party systems allowing your team to exploit the forces of Generative AI as soon as possible.",
  "We optimise the algorithms, adjust parameters of the models and use user feedback to make it as accurate as possible, as fast and flexible at any given time again keeping it recent to the changing requirements.",
  " Our team offers intensive maintenance of preventive monitoring, security patches, and improvements to make your Generative AI Future-proof. Whether it is fixing bugs or upgrading features we ensure that your AI solutions stay ahead of the pack."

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
          Proven Generative AI Development Workflow of our

          </h2>
          <p className="workflow-para">
       Accuracy, novelty, and consistence at all stages.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
