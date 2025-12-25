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
                  Hire Flutter Experts- Faster, Smarter
                </h2>
                <p className="reach-para">
                  By employing flutter specialists you are hiring a team that is
                  a combination of speed, dexterity, and tactics. You may have
                  one developer or an entire team, we bring high quality that
                  can match your ambitions. Become one of our future clients
                  today and see your app vision implemented in perfection,
                  creativity, and speed with our team of hire flutter experts.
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
