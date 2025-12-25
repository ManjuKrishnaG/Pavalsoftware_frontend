import React, { useState } from "react";
import "../../assets/css/portfolio.css";
import "../../assets/css/global.css";
 
const GridSec = () => {
  const [hoveredImg, setHoveredImg] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);
 
  const cards = [
    { src: "./assets/images/portfolio/grid1.png", title: "Luxury Website Design", texts: ["From Cluttered to Classy: Custom luxury website design, we design and develop websites that glow with elegance, trust, and sophistication."] },
    { src: "./assets/images/portfolio/grid4.png", title: "Lead-Focused Web Design", texts: ["Keep your digital presence crystal clear. We develop Lead-focused web design with smart CTAs, easy product management and secure checkout."] },
    { src: "./assets/images/portfolio/grid7.png", title: "SEO-Ready Industrial Websites", texts: ["We build rugged, responsive, and lead-generating websites, SEO-ready to target OEMs, engineers, and procurement teams."] },
    { src: "./assets/images/portfolio/grid2.png", title: "Sports Club Digital Hub", texts: ["We create powerful, engaging websites from matchday highlights to ticketing and player profiles, your club’s digital home will be just as exciting as the game itself."] },
    { src: "./assets/images/portfolio/grid5.png", title: "Luxury Hotel Booking", texts: ["Luxury UI with stunning full-screen visual. Real-time booking engine & availability checker. Boost reputation with Integrated reviews and guest stories."] },
    { src: "./assets/images/portfolio/grid8.png", title: "Photography Portfolio", texts: ["We build luxury, photo-rich, and mobile-friendly websites - Elegant, image-focused design to showcase your work with Online booking system and calendar integration."] },
    { src: "./assets/images/portfolio/grid3.png", title: "Mobile-First Service Sites", texts: ["Mobile-first website design with lightning-fast load speed. Full-screen galleries with WhatsApp chat integration & quick inquiry buttons. Service package pages with photos & prices."] },
    { src: "./assets/images/portfolio/grid6.png", title: "Industrial Product Pages", texts: ["We build industrial-grade, mobile-optimized websites, Detailed product pages with specifications, images, and PDFs."] },
    { src: "./assets/images/portfolio/grid9.png", title: "Fast Business Websites", texts: ["Design fast, mobile-first websites for businesses that help people find you quickly, trust your service, and book instantly."] },
  ];
 
  const allCards = [...cards, ...cards];
 
  const handleClick = (index) => setHoveredImg(index);
  const handleLeave = () => setHoveredImg(null);
 
  const handleViewMore = () => {
    if (visibleCount < allCards.length) {
      setVisibleCount((prev) => Math.min(prev + 6, allCards.length));
    } else {
      setVisibleCount(6);
    }
  };
 
  return (
    <div className="container pb-5 position-relative">
      <div
        style={{
          columnCount: 3,
          columnGap: "1.5rem",
        }}
        className="grid-row"
      >
        {allCards.slice(0, visibleCount).map((card, i) => (
          <div
            key={i}
            style={{ breakInside: "avoid", marginBottom: "1.5rem" }}
            className="card-wrapper fade-card"
          >
            <h3 className="card-titleprot text-center mb-2">{card.title}</h3>
            <img
              src={card.src}
              alt={`img${i + 1}`}
              className="img-fluid rounded-4 w-100"
              onClick={() => handleClick(i)}
              onMouseOut={handleLeave}
              style={{ width: "100%", display: "block" }}
            />
          </div>
        ))}
      </div>
 
      <div className="text-center mt-5">
        <button className="btn about-btn button-3 px-4 py-2" onClick={handleViewMore}>
          {visibleCount < allCards.length ? "View More" : "View Less"}
        </button>
      </div>
 
      {hoveredImg !== null && (
        <div className="hover-center-modal fade-card">
          <div
            className="hover-center-content text-white d-flex align-items-center"
            style={{
              backgroundImage: `url(${allCards[hoveredImg].src})`,
            }}
          >
            <div className="hover-overlay-text">
              <h3 className="mb-2 text-center">{allCards[hoveredImg].title}</h3>
              <p className="mb-0 fs-5 text-center">{allCards[hoveredImg].texts}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
 
export default GridSec;
 
 