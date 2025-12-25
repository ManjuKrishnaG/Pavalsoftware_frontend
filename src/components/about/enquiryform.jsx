import "../../assets/css/Home/reachUs.css";
import { FaChevronDown } from "react-icons/fa";
import bgImg from "/assets/images/home/img16.png";
import QuickProposal from "../quickproposal/quickproposal";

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
                <h5 className="reach-title1">
                  Let’s Talk About Your Coming Big Idea
                </h5>
                <p className="reach-para">
                 Partner with the stylish website development company in Coimbatore and witness what working with one of the top web designing companies Coimbatore truly feels like.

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
