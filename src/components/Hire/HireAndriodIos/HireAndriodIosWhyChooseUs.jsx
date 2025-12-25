import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Dual-Platform Expertise",
    desc: "We are experts in both Android and iOS. We build high-performance native apps and cross-platform solutions.",
  },
  {
    icon: icon1,
    title: "Seamless UX/UI Design",
    desc: "We prioritize creating intuitive, beautiful interfaces that deliver an exceptional user experience, driving user engagement and retention.",
  },
  {
    icon: icon1,
    title: "Full-Cycle Development",
    desc: "We handle your entire app development, from concept and design to deployment and post-launch support. This provides a single point of contact for a seamless project.",
  },
  {
    icon: icon1,
    title: "Agile and Transparent Process",
    desc: "We use Agile development methodologies, that is you're involved and informed every step of the way. This cooperation ensures your vision is accurately realized and the final product meets your expectations.",
  },
  {
    icon: icon1,
    title: "Performance and Scalability",
    desc: "We use the approach of creating apps that are performance and future-oriented. Our architecture will make your application fast, reliable, and able to sustain an increasing number of users without compromising quality.",
  },
];

const HireAndroidWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
          Intuitive Adaptable Performan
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

export default HireAndroidWhyChooseUs;
