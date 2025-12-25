import heroBg from "/assets/images/HireMobileDevelopers/1.jpg";
import "../../../assets/css/Hire/HirePythonDev/hirePythonDevHero.css";

const HireMobileDeveloperHero = () => {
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

export default HireMobileDeveloperHero;
