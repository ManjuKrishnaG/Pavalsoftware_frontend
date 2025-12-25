import React, { useState } from "react";
import "../../assets/css/Home/testimonials.css";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import img1 from "/assets/images/home/a8.png";
import img2 from "/assets/images/home/a9.png";
import img3 from "/assets/images/home/a10.png";

const allTestimonials = [
  {
    image: img1,
    text:
      "Because we worked with the best app development company in Coimbatore, we were able to get our real estate app out in 6 weeks! Great team and great post completion support!",
    name: "Arjun Rao,",
    designation: "PropertyLink",
  },
  {
    image: img2,
    text:
      "Their digital marketing and web development helped us increase leads by 250. They’re the leading digital results company in Coimbatore, no question!",
    name: "Rajiv M",
    designation: "CEO, GreenEdge Tech",
  },
  {
    image: img3,
    text:
      "Working with PavalSoft was a game-changer. As the leading digital solutions company in Coimbatore, they understood our goals and delivered beyond expectations.",
    name: "Meera Thomas",
    designation: "Founder, CraftNest",
  },
];

const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleSwap = (newIndex) => {
    if (newIndex === activeIndex) return;

    const updatedTestimonials = [...allTestimonials];
    const temp = updatedTestimonials[activeIndex];
    updatedTestimonials[activeIndex] = updatedTestimonials[newIndex];
    updatedTestimonials[newIndex] = temp;

    setActiveIndex(newIndex);
  };

  const nextIndex = (activeIndex + 1) % allTestimonials.length;
  const secondNextIndex = (activeIndex + 2) % allTestimonials.length;

  return (
    <section className="testi-section">
      <div className="testi-container">
        <div className="testi-left">
          <div>
            <div className="testi-sub-card">
              <div className="testi-dot green-dot badge-sec"></div> Testimonials
            </div>
            <h2 className="testi-heading">What Our 
 <br /> Clients Say</h2>
          </div>

          <div className="testi-controls">
            <div className="nav-buttons">
              <button
                onClick={() => handleSwap(nextIndex)}
              >
                <FaArrowLeft />
              </button>
              <button
                onClick={() => handleSwap(secondNextIndex)}
              >
                <FaArrowRight />
              </button>
            </div>
            <div className="testi-avatars">
              {[nextIndex, secondNextIndex].map((i) => (
                <img
                  key={i}
                  src={allTestimonials[i].image}
                  onClick={() => handleSwap(i)}
                  className="testi-avatar"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="testi-right">
          <div className="testi-card">
            <img src={allTestimonials[activeIndex].image} alt="main" className="testi-img" />
            <div className="testi-content">
              <p className="testi-text">{allTestimonials[activeIndex].text}</p>
              <div className="testi-person">
                <h4>{allTestimonials[activeIndex].name}</h4>
                <p>{allTestimonials[activeIndex].designation}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
