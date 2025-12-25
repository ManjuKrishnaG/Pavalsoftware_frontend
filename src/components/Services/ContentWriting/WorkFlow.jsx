import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/contentwriting/5.jpg";

const steps = [
  "Technology & Software",
  "Healthcare & Wellness ",
  "Finance & Fintech",
  "E-commerce & Retail",
  "Education & E-Learning",
  "Real Estate & Construction",
  "Travel & Hospitality",
  "B2B & Professional Services",
];

const stepsPara = [
"Product explainers, software user guides, and thought-leadership blogs that simplify innovations and strengthen tech credibility",
" Patient education articles, wellness campaign content, and explainer videos that build trust and communicate with care.",
"Compliance-friendly blogs, investment guides, and financial explainer videos that support clarity and informed customer decisions.",
"Product descriptions, promotional blogs, and social media ads that highlight value, attract buyers, and boost repeat sales.",
" Course modules, training resources, and video-based lessons that create impactful learning experiences and establish authority.",
"Property showcases, project brochures, and virtual tour scripts that highlight opportunities and drive buyer interest.",
"Destination guides, promotional blogs, and experience-driven videos that inspire travel and convert interest into bookings.",
"Case studies, whitepapers, and corporate videos that build trust, position authority, and generate qualified business leads."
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
            <span className="green-dot badge-sec" /> Solutions We Deliver
          </div>
          <h2 className="workflow-heading">
          Content Solutions We Provide for Businesses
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
