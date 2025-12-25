import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/php/5.jpg";

const steps = [
  "Requirement Analysis",
  "Technical Planning",
  "UI/UX Design",
  "Backend Development",
  "API Integrations",
  "Testing & QA",
  "Deployment",
  "Ongoing support",
];

const stepsPara = [
  "Our starting point is appreciating your vision, business goals and target audience. Being the leading company which deals with developing PHP in Coimbatore, we make sure to have all the details covered, including core features and long-term aspects of the scalability of the functions.",
  "Our staff chooses the most appropriate PHP frameworks, databases structures and hosting environment in accordance to your requirements. This is the meticulous planning that would ensure an effective basis of performance and security.",
  "Our interfaces are simple to use and eye catching. All designs are responsive and accessible with an aim of keeping the visitors active.",
  "The functionality of your site is written by our PHP developers who write clean, secure, and scalable programming. We are the top PHP development firm in Coimbatore, and have best practices in coding so that the stability is maintained in the long run.",
  "We also intertwine your PHP app with third party APIs, CRMs, payment gateways, and external software, so that your platform could survive on a par with other tools.",
  "All the functions are well tested against bugs, speed, and compatibility. We will make your PHP site flawlessly cross-browser and cross-device.",
  "After testing we go live with your web site, without any downtime, so that transition to live operations is very smooth.",
  "We do not stop working with you after launch. Our after-sales services include constant update, upgrade and review to ensure that your web site is safe, quick and ready to meet the future challenges."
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
           Our Proven Procedure to PHP Project Success
          </h2>
          <p className="workflow-para">
        Ideas to power web solutions simplified steps.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
