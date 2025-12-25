import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Native & Cross-Platform Expertise",
    desc: "Our Android / IOS developers produce high-performance applications. Pick native to target one platform with more power, or cross-platform to reach more.",
  },
  {
    icon: icon1,
    title: "Engaging UX/UI design",
    desc: "Our designers build interfaces that are both intuitive and visually appealing. To offer high-quality app experiences, we focus on user-centred design.",
  },
  {
    icon: icon1,
    title: "Full-Cycle Development",
    desc: "We are taking care of the design, deployment and everything after. Our end to end app development services deal directly with applications designed and developed.",
  },
  {
    icon: icon1,
    title: "Quick and Transparent Process",
    desc: "We use Agile techniques communicating effectively. You are part of the process throughout the journey, and your vision is achieved.",
  },
  {
    icon: icon1,
    title: "Focus on Performance & Scalability",
    desc: "We develop fast, reliable scalable apps. We design our architecture to speed up your program as your base of users increases.",
  },
];

const HireMobileDevWhy = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Our Mobile App Developers?
        </div>
        <h2 className="section-subheading mb-5">
        Scalable. Collaborative. Innovative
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

export default HireMobileDevWhy;
