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
                 Are you prepared to Revolutionize Your Java Projects?
                </h2>
                <p className="reach-para">
                Your Java Success Story Starts Here.Lets hire java experts from our team and make your next project be delivered timely, cost-effective and out of the box. We are willing to offer the knowledge, experience and commitment you require.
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
