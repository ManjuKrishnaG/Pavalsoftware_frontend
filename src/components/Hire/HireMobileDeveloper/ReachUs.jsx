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
                  Let's Talk About Your Mobile App Vision
                </h2>
                <p className="reach-para">
                  Ready to bring your mobile app idea to life? Don't wait to
                  launch your next big project. Our mobile developers will
                  assist you in creating a dynamic user-friendly application
                  that will keep you in touch with your clientele and propel
                  your business along.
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
