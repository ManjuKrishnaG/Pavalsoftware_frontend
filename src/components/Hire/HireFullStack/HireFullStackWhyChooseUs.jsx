import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Front-End to Back-End Mastery",
    desc: "Our developers are versatile, handling both the user-facing design and the server-side logic. This gives you a seamless, cohesive application from start to finish.",
  },
  {
    icon: icon1,
    title: "Building Scalable & Reliable Apps",
    desc: "We deliver robust, high-performance applications designed to grow with your business. Our focus on clean architecture ensures your project is both reliable and scalable for the long term.",
  },
  {
    icon: icon1,
    title: "Unified Project Vision",
    desc: "As a trusted staffing company, we ensure clear and consistent communication. Our full-stack developers act as a single point of contact, keeping the project vision unified and on track.",
  },
  {
    icon: icon1,
    title: "Modern Tech Stack",
    desc: "We use the latest tools and frameworks, from React and Vue.js to Node.js and Python. Our developers are always up-to-date with the best technologies to build your project.",
  },
  {
    icon: icon1,
    title: "Strategic Partnership for Success",
    desc: "We are more than a best tech staffing company. We work as a partner, investing time to understand your goals and delivering a final product that truly impacts your business.",
  },
];

const HireFullStackChoose = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
       Why Choose Paval Soft for Your Full-Stack Needs?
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

export default HireFullStackChoose;
