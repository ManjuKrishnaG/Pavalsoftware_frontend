import "../../../assets/css/Home/reachUs.css";
import { FaChevronDown } from "react-icons/fa";
import bgImg from "/assets/images/home/img16.png";
import QuickProposal from "../../quickproposal/quickproposal";

const ReachUs = () => {
  return (
    <div className="reach-wrapper">
      <div
        className="reach-section"
        style={{ backgroundImage: `url(${bgImg})` }}
      >
        <div className="reach-card">
          <div className="reach-container">
            <div className="reach-left">
              <div>
                <div className="reach-sub-card">
                  <div className="reach-dot green-dot badge-sec"></div> Reach Us
                </div>
                <h2 className="reach-title1">
                 Let's Talk About Your Full-Stack Vision
                </h2>
                <p className="reach-para">
                  Ready to bring your project to life from idea to deployment? Don't let your business vision stay on the drawing board. Our full-stack experts are ready to build a dynamic front-end and a robust back-end, creating a seamless and powerful digital product for your business.
                </p>
              </div>
            </div>

          <QuickProposal />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReachUs;
