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
                  Find Trusted React and Angular Developers With Us
                </h2>
                <p className="reach-para">
                  Hire from Paval Soft Staffing and get access to highly skilled
                  React and Angular developers who build scalable, responsive,
                  and business-focused web applications with precision. Hire top
                  React & Angular talent – email us at info@pavalsoftware.com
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
