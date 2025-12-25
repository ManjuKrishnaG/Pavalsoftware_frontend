import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/game/5.jpg";

const steps = [
  "Idea & Conceptualization",
  "Audience/Market Research",
  "Documentation in Game Design",
  "Asset Creation, Art Design",
  " Development & Coding",
  "Quality Assurance/ Testing",
  "Deployment & Launch",
  "Support & updates During or After Launch",
];

const stepsPara = [
  "All legendary games begin with a flash. We are coming up with special ideas, developing gameplay mechanics and clarifying what vision is peculiar and will help your game stand out in the market.",
  "We follow the activities, pattern and competition games of the player to design your project to align audience expectations and make your title out of the crowd and successful.",
  "The full GDD is made, including storyline, characters, levels, UI/UX, and the flow of gameplay so that all stakeholders have the same creative idea.",
  "We have artists who build highly detailed, visually beautiful worlds, characters, and animations to enrich the world of your game design through best graphic quality.",
  "On your game, our engineers will build them using the latest engines such as Unity or Unreal so that the performance is optimized and flexible across platforms.",
  "In terms of functionality to performance, we put them through the rigor to remove all bugs, add a smooth gameplay feel and allow a user experience without any flaws.",
  "The game is ready with covered store integration and launch campaigns on the specific platforms such as mobile, PC or console.",
  "We are the topmost game development company in Coimbatore and hence we constantly update, fix bugs and add features that keep the players captivated and entertained.",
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
          An Assembler of Ideas: How we Managed to Create Our Game

          </h2>
          <p className="workflow-para">
        Our workflow at Pavalsoft as the finest game development firm in Coimbatore is tailored around building game ideas out of the ground into graphically rich performance driven and player enjoyable games.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
