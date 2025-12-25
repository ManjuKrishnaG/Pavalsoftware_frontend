import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Custom Web Solutions",
    desc: "Develop secure and high-performance PHP websites that are designed to achieve certain business objectives.",
  },
  {
    icon: icon1,
    title: "API Integration Expertise",
    desc: "Integrate third-party APIs seamlessly for enhanced functionality and user experience.",
  },
  {
    icon: icon1,
    title: "Performance Optimization Focus",
    desc: "Enhance website speed and performance through optimized coding techniques.",
  },
  {
    icon: icon1,
    title: "Full-Cycle Development",
    desc: "Handle everything from planning and coding to testing and deployment.",
  },
  {
    icon: icon1,
    title: "Dedicated Ongoing Support",
    desc: " Offer periodic updates, bug fixes, and enhancements for sustained success.",
  },
];

const HirePHPWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Hire Skilled Professionals
        </div>
        <h2 className="section-subheading mb-5">
       Why Choose PHP Developer from Paval Soft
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

export default HirePHPWhyChooseUs;
