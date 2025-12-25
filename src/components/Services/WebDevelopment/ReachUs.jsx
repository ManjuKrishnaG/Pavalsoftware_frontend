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
                  Let’s figure out the coming big thing together.
                </h2>
                <p className="reach-para">
                  Are you ready to create your website with the trendy web
                  development business in Coimbatore? Our team helps you build
                  your upcoming website —creatively, quickly, and accurately.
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
