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
                <h2 className="reach-title1">Ready to transfigure Your Digital Experience?</h2>
                <p className="reach-para">
                  Let’s figure out beautiful, functional, conversion-concentrated designs together. As the best UI/ UX design company in Coimbatore, we ensure your brand shines with purpose and usability.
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
