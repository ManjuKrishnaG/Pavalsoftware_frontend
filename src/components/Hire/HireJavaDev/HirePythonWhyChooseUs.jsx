import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "The Core Java proficiency",
    desc: "Hire java experts who use clean, effective and clean code that ensures your applications run most efficiently and last many years away.",
  },
  {
    icon: icon1,
    title: "Knowledge in Frameworks",
    desc: "Best Java frameworks such as Spring, Hibernate, etc. to achieve shorter development cycles, sound application structure and improved functionality.",
  },
  {
    icon: icon1,
    title: "Quality in Data Structures & Algorithms",
    desc: "Have great performance through data structures and algorithms and make software effective, scalable, and ready to be run in a convoluted business scenario.",
  },
  {
    icon: icon1,
    title: "Integrating Database & Web Technology",
    desc: "We can unify Java apps with relational, NoSQL databases and contemporary web technologies easily and deliver them as safe, fast and highly productive.",
  },
  {
    icon: icon1,
    title: "Version Control / Force/ Collaboration",
    desc: "Industry-standard version control systems such as Git maintain code integrity and assist in smooth teamwork, where every update is tracked, tested, and safe to use.",
  },
];

const HireJavaWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
       Structured.Effective.competitive 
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

export default HireJavaWhyChooseUs;
