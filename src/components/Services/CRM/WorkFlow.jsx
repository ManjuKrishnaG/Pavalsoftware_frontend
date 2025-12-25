import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/crm/5.jpg";

const steps = [
  "Website Tools",
  "Sales Management",
  "Financial Operations",
  "Manufacturing & Inventory",
  "Human Resources",
  "Automation in Marketing",
  "Service Administration",
  "Productivity Suite",
];

const stepsPara = [
"Create websites, sell products online, supervise forums, write blogs, offer eLearning, and use live chat to ensure smooth visitor engagement and communication.",
"With the help of all-inclusive CRM systems, you can effectively manage point-of-sale, subscriptions, rentals, quotes, invoicing, and leads.",
"Streamline, track, and optimize all financial activities precisely and securely by managing accounting, invoicing, employee spending, documents, spreadsheets, and online signatures.",
"For streamlined, effective, and dependable operational management, supervise inventories, production orders, product lifecycle, procurement procedures, maintenance, and quality control.",
"Streamline and improve workforce management every day by centralizing personnel data, tracking hiring, paid time off, appraisals, referrals, and fleet operations.",
"Organize automated marketing campaigns using social media, email, SMS, events, and surveys to efficiently and successfully reach, interact with, and convert audiences.",
"Project management, timesheet tracking, field service, helpdesk, planning, and appointment scheduling are all necessary to guarantee prompt, accurate, and effective service.",
"Increase team productivity, cooperation, and efficiency throughout operations by managing approvals, IoT, VOIP, knowledge libraries, and chat and mail communication."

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
            <span className="green-dot badge-sec" /> All-in-One Tools
          </div>
          <h2 className="workflow-heading">
            Smart Solutions Across Every Business Function
          </h2>
          <p className="workflow-para">
                From website and sales to finance, HR, marketing, and services, manage every department efficiently with one unified platform.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
