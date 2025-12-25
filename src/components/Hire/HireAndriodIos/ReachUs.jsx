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
                  Let’s Talk About Your Mobile App Vision
                </h2>
                <p className="reach-para">
                  Ready to bring your mobile app idea to life? Don't wait. Hire
                  our expert Android and iOS developers and turn your app
                  concept into a business advantage. Speak With Our Experts
                  today at info@pavalsoftware.com.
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
