import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/e-commerce/5.jpg";

const steps = [
  "Requirement Analysis",
  "Planning UX/UI",
  "Technology Selection",
  "Development Phase",
  "Hardware or software integration of features",
  "Quality Assurance & Testing",
  "Launch & Deployment",
  "Post-Launch Support",
];

const stepsPara = [
  "Our start is a profound comprehension of your business model, aims, and target audience. We examine your product categories, competitor strategies and selling propositions to establish a crystal clear development roadmap using our experts. This step is what is going to make us understand all of the processes together with your brand vision and business goals.",
  "We prepare wireframes and visual prototypes with the emphasis on delivering an easy, and immersive online shopping experience. All the design choices are made to make users happier and as many converts as possible: the layout and navigation, color schemes and typography, everything is aimed at that.",
  "Depending on your scalability requirements, performance, and safety, we find the most appropriate technology stack. Be it Magento, Shopify, WooCommerce or a custom-built one, we make sure the platform quickly supports your growth well into the future.",
  "We have highly efficient developers who develop responsive, secure and feature-rich e-commerce applications. We provide the most valuable utility to the site as it easily fits on desktops, tablets, and mobile phones without compromising on speed and data security.",
  "We also incorporate vital e-commerce features like secure payment gateways, shipping APIs, inventory management systems and advanced search filters. All the features will be well adopted to promote an efficient and obstacle-free shopping experience among your customers.",
  "Your e-commerce store is strictly tested prior to launching it. We scan them to find bugs, non-functional links, loading speed problems, mobile responsiveness so that everything works perfectly and performs highly.",
  "We’re involved in the entire deployment process working to make your online store live with fast and efficient deployment without any downtimes. We can configure servers, update DNS and set up platforms so that the launch is enjoyable.",
  "We don’t cut ties after the launch. We maintain it constantly, improve it, update it, and monitor its security, and make it retain profitability keeping with the changes in markets and consumer demands."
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
          Our Ecommerce Proven Workflow
          </h2>
          <p>
     Excellence right from concept to launch
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
