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
               Looking to Enhance Your Cyber Security?


                </h2>
                <p className="reach-para">
               Hire CyberSecurity Experts in Coimbatore and safeguard your valuable digital assets.Be it a fledgling or a large company, recruit cybersecurity experts and enjoy proactive defense, quick threat detection, and no disruption in business processes. The future of our digital world is safer if we do it together.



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
