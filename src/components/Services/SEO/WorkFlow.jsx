import "../../../assets/css/services/WebDevelopment/workFlow.css";
import workflowImg from "/assets/images/services/seo/5.jpg";

const steps = [
  "Requirement Analysis",
  "Keyword Research",
  "Site Audit",
  "On-Page Optimization",
  "Content Strategy",
  "Off-Page SEO",
  "Performance Tracking",
  "Ongoing Improvement",
];

const stepsPara = [
 "We start with a rich knowledge of what you want your business to accomplish.It means determining what challenges are being faced currently, setting specific SEO targets, and charting out opportunities so as to make the strategy fit into the vision of growth.",
 "our specialists choose important, high-intent, niche-relevant keywords. Our best keywords are long-tail and short-tail to ensure we get all the variety of search queries and we are highly visible and relevant.",
 "We can do a technical and content audit that will identify the problems that are affecting your SEO. This will involve page speed test, broken link check-ups, mobile friendliness test and the content quality tests in order to make your site ready to rank high.",
 "We optimize on-page factors down to meta tags and headings, URL structures and image optimization. Effective optimization of a site, so it is searched, indexed and ranked by search engines as well as improving user experience is the result of our approach.",
 "We develop content with rich keywords as well as valuable content. The approach targets audience engagement and increased organic traffic with the help of placing your company in the position of an industry leader.",
 "Our link-building campaigns are ethical, white-hat in nature and they increase your domain authority. We focus on quality and relevant sites as the source of backlinks to give your web presence more credibility and strength in ranking.",
 "Our advanced analytics and reporting mechanisms, which monitor the keyword ranking, increase in traffic and conversion enhancement. This data driven model keeps us on track to what your business wants to accomplish.",
 "SEO does not stay still. We follow the changes in engine algorithms and the shift of the market trends and develop the strategies to preserve your positions on the search engines and keep growth in a long-term perspective."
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
         Our SEO Development Process Which Provides Excellence
          </h2>
          <p className="workflow-para">
        Polished SEO process that combines analytics, creativity and technology to raise unbeaten search engine performance.
          </p>
          <img src={workflowImg} alt="workflow" className="workflow-img" />
        </div>
      </div>
    </section>
  );
};

export default WorkFlow;
