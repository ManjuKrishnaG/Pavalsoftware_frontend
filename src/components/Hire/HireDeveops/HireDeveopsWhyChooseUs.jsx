import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "End-to-End Automation",
    desc: " Creating automatisms of monotonous processes so that your team could concentrate on the innovation but at the same time remain fast and efficient.",
  },
  {
    icon: icon1,
    title: "Smooth CI/CD Application",
    desc: " Hire DevOps experts and incur solid pipelines which guarantee steady integration and continuous delivery.",
  },
  {
    icon: icon1,
    title: "Cloud & Container Solutions",
    desc: " AWS-based, Azure-based, GCP-based, and container-based deployment environments (e.g.Kubernetes, Docker, and others).",
  },
  {
    icon: icon1,
    title: "Scalable Infrastructure",
    desc: " We create infrastructure which scales with your business with no performance bottlenecks and have collective accountability.",
  },
  {
    icon: icon1,
    title: "Proactive Monitoring",
    desc: "Monitor and fix problems before they affect your customers using state-of-the- art monitoring tools.",
  },
];

const HireDevOpsWhy = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
         From Code Commit to Customer Faster, Smarter, Better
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

export default HireDevOpsWhy;
