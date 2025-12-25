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
                  Are you Ready to Revolutionize Your Pipeline Delivery?
                </h2>
                <p className="reach-para">
                  Your DevOps Success Story begins here.As a young company or as
                  a large company, by employing DevOps professionals at our
                  team, you will have faster releases, reduced number of
                  mistakes and easy-going operations. Now your software delivery
                  can be stepped up a notch.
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
