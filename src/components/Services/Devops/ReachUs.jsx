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
                <h2 className="reach-title">
                  {" "}
                  DevOps is Excellent to Transform Your iOS Development
                </h2>
                <p className="reach-para">
                  With Pavalsoft, the leading DevOps development firm in Coimbatore, we can speed up your iOS apps lifecycle and mitigate today, minimize the risk and create an exceptional user experience. Together, we can build quicker, smarter, more secure.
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
