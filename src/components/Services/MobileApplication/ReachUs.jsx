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
                  It is time to build your mobile App

                </h2>
                <p className="reach-para">
                 Being the most popular mobile app developing firm in Coimbatore, Pavalsoft is willing to turn your app idea into a market ready product. Interested in starting the development of innovative, scalable, and interesting mobile applications to move your business to the next level? Write to us today and build applications that transform your business.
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
