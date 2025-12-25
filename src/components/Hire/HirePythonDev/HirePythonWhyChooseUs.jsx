import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Python Programming",
    desc: "Python Programming Custom scripts, robotisation, and web sense erected for real-world performance",
  },
  {
    icon: icon1,
    title: "AI & ML Integration",
    desc: "AI & ML Integration Smart operations powered by Python libraries like TensorFlow, Keras, and Scikit-learn- learn ",
  },
  {
    icon: icon1,
    title: "Backend Solutions",
    desc: "Backend results Secure and scalable garçon-side development using Flask, Django, and FastAPI",
  },
  {
    icon: icon1,
    title: "API Development",
    desc: "API Development RESTful and GraphQL APIs for flawless third-party integrations",
  },
  {
    icon: icon1,
    title: "Django Expertise",
    desc: "Django Expertise Clean, secure, and effective law with rapid-fire deployment cycles",
  },
];

const HirePythonWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
        Reliable. Scalable. Python- powered.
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

export default HirePythonWhyChooseUs;
