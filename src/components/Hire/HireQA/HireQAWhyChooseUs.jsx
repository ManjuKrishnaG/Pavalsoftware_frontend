import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "End to End Quality Insurance",
    desc: "Our quality analysts professionals handle the complete QA lifecycle including the planning, designing of the test and its execution and maintenance all without letting a single defect slip through.",
  },
  {
    icon: icon1,
    title: "Time tested industry experience",
    desc: "Our quality analysts have years of experience in spheres such as fintech, healthcare, e-commerce, and SaaS and can use their corresponding industry expertise to produce precise, relevant, and compliant solutions.",
  },
  {
    icon: icon1,
    title: "High-level Testing Technologies",
    desc: "We integrate the manual testing precision and automated testing speed to test functionality, performance, security and usability in the most efficient manner possible.",
  },
  {
    icon: icon1,
    title: "Forward-looking Risk Discovery",
    desc: "We are pursuing a strategy of an early detection of possible problems and thus avoiding expensive mistakes after the deployment and providing the users with an optimized experience on the very first day.",
  },
  {
    icon: icon1,
    title: "Integration of Teams Frictionless",
    desc: "Need a dedicated resource or simply an expansion of your in-house QA team our hire quality analyst professionals who are able to integrate into your processes, tools, and schedules to achieve the highest outcomes.",
  },
];

const HireQAWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
      Quality. User-friendly. Market ready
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

export default HireQAWhyChooseUs;
