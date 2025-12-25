import "../../../assets/css/Home/reachUs.css";
import { FaChevronDown } from "react-icons/fa";
import bgImg from "/assets/images/home/img16.png";
import QuickProposal from "../../../quickproposal/quickproposal";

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
                  Want To Hire Expert UI/UX Professionals?
                </h2>
                <p className="reach-para">
                 Hire from Paval Soft Staffing and gain access to skilled UI/UX designers who deliver user-focused, visually compelling, and business-driven digital solutions efficiently. Hire top UI/UX talent - email us at info@pavalsoftware.com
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
