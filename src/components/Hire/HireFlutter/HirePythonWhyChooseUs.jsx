import "../../../assets/css/Hire/HirePythonDev/hireWhyChooseUs.css";
import icon1 from "/assets/images/hire/star.png";


const cardData = [
  {
    icon: icon1,
    title: "Senior Flutter Migration",
    desc: "Easy migration between Flutter 2 and Flutter 3 or between native platforms and Flutter with a low-downtime and no-data-loss.",
  },
  {
    icon: icon1,
    title: "End to end Cross-Platform Development",
    desc: "Whether iOS and Android, web and desktop, our hire flutter experts team supports the entire Flutter ecosystem.",
  },
  {
    icon: icon1,
    title: " Native Technologies Experts",
    desc: "We fill in Flutter with native iOS/Android so that the app feels as native in the platform.",
  },
  {
    icon: icon1,
    title: "Dart and Flutter Packages mastery",
    desc: "Our designers use clean and efficient code in Dart and prefer use of the most excellent 3rd party packages to accelerate the build.",
  },
  {
    icon: icon1,
    title: "Variable Hiring Models",
    desc: "Select either full time, part-time or hourly recruitment to get the skill at the appropriate price and build the sites flexible.",
  },
];

const HireFlutterWhyChooseUs = () => {
  return (
    <section className="hire-whychoose-section">
      <div className="whychoose-container">
        <div className="green-dot-label mb-3">
          <span className="green-dot badge-sec" /> Why Choose Us
        </div>
        <h2 className="section-subheading mb-5">
       Strong.Coupled.Sensitive.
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

export default HireFlutterWhyChooseUs;
