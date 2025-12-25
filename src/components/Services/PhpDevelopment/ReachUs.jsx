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
                  Let’s figure out the coming big thing — together.
                </h2>
                <p className="reach-para">
                  Are you willing to embark on a journey to create a high-
                  performing and scalable PHP web site with the most capable PHP
                  development firm in Coimbatore?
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
