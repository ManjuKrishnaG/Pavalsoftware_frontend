import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/wordpress/5.jpg";

const steps = [
  "Requirement Analysis",
  "UI/UX Planning ",
  "Development of theme",
  "Integration of Plugins",
  "Content Set up",
  " Testing - Quality Assurance-",
  "Deployment",
  " Post Launch Support",
];

const stepsPara = [
"It commences with learning about your business objectives, target market and industry. This will help us come up with a definitive project roadmap that mapping onto your goals and every design and development choice made thereafter work to your vision.",
" Our designers build easy to use, attractive and conversion-optimized interfaces. Our design focuses on user journeys, accessibility and engagement to make sure that the visitors on your site not only stick around but also implement on your site.",
" Either through developing a fully custom WordPress theme, or modifying an existing one, our design will align with your brand image, and offer great performance and device reliability.",
" When you consider increasing your site's functionality through our trusted and safe plugins, we make sure to include many SEO tools and eCommerce plug-ins to security layers and marketing automation plug-ins to make sure your site works as seamlessly as possible.",
" Your material is formatted in such a way that it is clearest, most attractive to the reader, and accessible to search engines. We also apply optimal practices of SEO as we position text, media, and image in a manner that enhances user experience and rankings.",
" All things on your site are heavily tested so that they work perfectly in different browsers, devices and screen resolutions. By doing this, it gets rid of bugs, aims at a faster load time and a well-polished final work.",
 " We manage the seamless and safe deployment of your WordPress site with no-downtime such that your visitors are exposed to a professional, functional site on the day of launch after debugging and verifying the functionality.",
 " We are not done with our partnership when the launch occurs. To ensure your site is doing as well as possible, we provide regular updates, security checks, performance-boosting speed enhancements and technical assistance, every single day."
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
            Our Productive High-Impact WordPress Development
          </h2>
          <p className="workflow-para">
                Pavalsoft supplies the  top edge WordPress solutions that are integration-free, extensible and strategically significant across conceptualization and application launching.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
