import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Expert Talent",
    desc: " Our data scientists have established skills in AI, ML, and high-end analytics projects.",
  },
  {
    icon: icon1,
    title: " Industry Experience",
    desc: "We have real-world expertise across industries with practical, effective data-driven solutions.",
  },
  {
    icon: icon1,
    title: "Innovative Solutions",
    desc: " Our experts use the latest technologies to address intricate business issues efficiently.",
  },
  {
    icon: icon1,
    title: "Fast Onboarding",
    desc: "We pair your project with experts promptly, facilitating quick integration and instant results.",
  },
  {
    icon: icon1,
    title: "Reliable Delivery",
    desc: "Our experts emphasize quality, precision, and quantifiable results for each client project.",
  },
];

const HireDataWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Hire Skilled Professionals
        </div>
        <h2 className="section-subheading mb-5">
       Why Choose Paval Soft Data Scientists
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

export default HireDataWhyChooseUs;
