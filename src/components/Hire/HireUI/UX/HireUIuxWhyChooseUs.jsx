import "../../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Digital Branding",
    desc: "Deliver brand strategies and identity designs that leave a strong, lasting impression on users.",
  },
  {
    icon: icon1,
    title: "MVP Prototyping",
    desc: "Guide products from concept to validation using structured, client-focused prototyping methods and insights.",
  },
  {
    icon: icon1,
    title: "UX Design",
    desc: "Improve usability, navigation, and interaction design to meet users’ needs and business objectives.",
  },
  {
    icon: icon1,
    title: "Data Dashboards",
    desc: "Provide clear, intuitive dashboards that allow quick understanding of complex data for decision-making.",
  },
  {
    icon: icon1,
    title: "UI Design",
    desc: "Apply modern UI practices with layouts, typography, and color schemes that engage audiences.",
  },
];

const HireUIWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
        Top UI/UX Staffing Solutions For Growth.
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

export default HireUIWhyChooseUs;
