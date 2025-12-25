import heroBg from "/assets/images/hire/bg.jpg";
import "../../../assets/css/Hire/HirePythonDev/hirePythonDevHero.css";

const HireDataScientistHero = () => {
  return (
    <div className="hire-python-hero">
      <div
        className="card text-white border-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "2rem",
          minHeight: "400px",
        }}
      >
      </div>
    </div>
  );
};

export default HireDataScientistHero;
