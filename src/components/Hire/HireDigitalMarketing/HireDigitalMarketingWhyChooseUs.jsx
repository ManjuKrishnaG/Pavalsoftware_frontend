import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Data-Driven Campaigns",
    desc: " All of our decisions are based on actual data so that your marketing budget will be spent on the working strategies that bring measurable growth.",
  },
  {
    icon: icon1,
    title: "Search Engine Optimization (SEO)",
    desc: "Our goal is to rank your site on top of Google or other search engines,turn visitors into customers ensuring sustainable long-term business growth.",
  },
  {
    icon: icon1,
    title: "Customised Strategies",
    desc: " Cookie-cutter solutions are out of the question, we develop unique marketing plans depending on your business objective, business industry and the target customers.",
  },
  {
    icon: icon1,
    title: "Data Analytics & Reporting",
    desc: " Analytics and transparent reporting with clear statistics on each campaign will always make it clear to you what is working.",
  },
  {
    icon: icon1,
    title: "Campaign Management",
    desc: "The campaigns we run are best and they maintain ROI as we target the right people, optimize the ads and monitor the results regularly to see growth.",
  },
];

const HireDMWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
        From Clicks to Conversions-We make each move count!
        </h2>

        <div className="row gy-4">
          {cardData.slice(0, 3).map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="whychoose-card">
                <img src={item.icon} className="whychoose-icon" alt="" />
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}

          {cardData.slice(3).map((item, index) => (
            <div className="col-md-6" key={index}>
              <div className="whychoose-card">
                <img src={item.icon} className="whychoose-icon" alt="" />
                <h5>{item.title}</h5>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HireDMWhyChooseUs;
