import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Quality AI Engineering Partner",
    desc: " Collaborate with AI specialists who will be able to fulfill their commitments and safe your specifications.",
  },
  {
    icon: icon1,
    title: "Personalized AIs",
    desc: " Each solution is custom-made in accordance with your business requirements to use it to full ROI.",
  },
  {
    icon: icon1,
    title: "Laboratory Experience with AI",
    desc: " Our team is as versatile as possible, with AI going all the way (NLP, predictive analytics, etc).",
  },
  {
    icon: icon1,
    title: "Skilled Professionals",
    desc: " Recruit AI engineers that have practical knowledge of the current tools and frameworks.",
  },
  {
    icon: icon1,
    title: "Scalable Secure Solutions",
    desc: " We smoothly fit into your team to achieve smooth projects. Scale AI apps with the highest levels of security.",
  },
];

const HireAIWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
       Customised.Reliable. Secure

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

export default HireAIWhyChooseUs;
