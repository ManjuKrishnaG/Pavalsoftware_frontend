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
                 Start boosting the power of visibility 
                </h2>
                <p className="reach-para">
                  Navigate us ,through a professional SEO plan customized to offer a matchless search engine presence to your brand. To become the best Search Engine Optimization development firm in Coimbatore, you need to connect with us immediately and begin your march to the highest rank in search results.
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
