import "../../../assets/css/services/GameDevelopment/GameDevelopmentIntro.css";
import img1 from "/assets/images/services/crm/2.jpg";
import img2 from "/assets/images/services/crm/3.jpg";

const CRMIntro = () => {
  return (
    <section className="webdev-intro-section">
      <div className="webdev-intro-container">
        <div className="webdev-intro-left">
          <div className="green-dot-label">
            <span className="green-dot badge-sec" /> Performance Management
          </div>
          <h2 className="webdev-intro-heading">
           Your All-in-One Sales and Productivity Solution
          </h2>
          <p className="webdev-intro-para">
           Several teams collaborate to increase sales, but manual coordination is time-consuming.  Automate lead nurturing, follow-ups, and workflows using our CRM to free up your team's time so they can concentrate on closing business.
            <br />
            <br />
             Create areas for collaboration for each team, maintain alignment, and monitor success using goal-setting, forecasting, and real-time data.  Every opportunity is shown as a card, and your pipeline is kept visually appealing and structured with the Kanban view. 
            <br />
            <br /> To improve strategy, spur growth, and make more informed decisions, make use of AI insights and advanced analytics.
          </p>
          <button className="web-dev-btn-intro">
             <a href="/contact-us" className="text-white text-decoration-none">Explore Us</a></button>
        </div>

        <div className="webdev-intro-right">
          <img src={img1} alt="intro1" className="intro-img img-top" />
          <img src={img2} alt="intro2" className="intro-img img-bottom" />
        </div>
      </div>
    </section>
  );
};

export default CRMIntro;
