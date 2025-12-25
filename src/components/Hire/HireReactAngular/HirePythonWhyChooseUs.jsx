import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Expert Framework Knowledge",
    desc: "Our developers possess hands-on expertise in React and Angular, enabling them to deliver high-quality, scalable web applications.",
  },
  {
    icon: icon1,
    title: "Custom Web Solutions",
    desc: "We create and develop customized applications that fit exactly into your specific business needs.",
  },
  {
    icon: icon1,
    title: "Seamless API Integration",
    desc: "Our team seamlessly integrates APIs, adding functionality, speed, and performance to applications.",
  },
  {
    icon: icon1,
    title: "Agile Development Process",
    desc: "We adopt agile methodologies for quicker iterations, minimized risks, and better project delivery timelines.",
  },
  {
    icon: icon1,
    title: "Ongoing Support Services",
    desc: "We provide continuous maintenance, updates, and optimization, ensuring your applications run smoothly long-term.",
  },
];

const HireReactWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Hire Experienced Experts
        </div>
        <h2 className="section-subheading mb-5">
     Why Hire React and Angular Developers from Paval Soft?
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

export default HireReactWhyChooseUs;
