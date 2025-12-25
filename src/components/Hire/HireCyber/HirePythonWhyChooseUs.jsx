import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Prevention, Threats & Monitors in Real Time",
    desc: "Hire cybersecurity experts in Coimbatore and prevent the threats before they do any damages. Our implementation of monitoring activity with better incident response frameworks, provide 24/7 program.",
  },
  {
    icon: icon1,
    title: "Compliance / Risk Management",
    desc: "Whether it is the GDPR, HIPAA, or PCI-DSS, our experts can help you navigate the environment of complex regulations and manage cyber risk with confidence.",
  },
  {
    icon: icon1,
    title: "Network and Items and Cloud Security",
    desc: "We have the security expertise in AWS, Azure or hybrid builds in making sure your cloud infrastructure, endpoints and data are all secured.",
  },
  {
    icon: icon1,
    title: "Penetration Testing",
    desc: "Test security breaches and portray actual attacks that would be used to undermine the security of a system in real life. Our white hat hacking services will increase your defense depths",
  },
  {
    icon: icon1,
    title: "Security Architecture that serves at scale",
    desc: "We construct security systems that grow with your business-without introducing bottlenecks and downtimes.",
  },
];

const HireCyberWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
      Regain core to cloud confidence 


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

export default HireCyberWhyChooseUs;
