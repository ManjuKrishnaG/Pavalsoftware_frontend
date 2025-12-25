import {useState} from "react";
import "../../assets/css/Home/service.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { FaArrowRight } from "react-icons/fa";
import {Link} from "react-router-dom";
import QuickProposalModal from "../../components/model/formpopup";

import img1 from "/assets/images/home/seo.png";
import img2 from "/assets/images/home/wordpress.png";
import img3 from "/assets/images/home/ios.png";
import img4 from "/assets/images/home/uiux.png";
import img5 from "/assets/images/home/e-commerce.png";
import img6 from "/assets/images/home/php.png";
import img7 from "/assets/images/home/website.png";
import img8 from "/assets/images/home/game.png";
import img9 from "/assets/images/home/devops.png";
import icon1 from "/assets/images/home/icon1.png";

const serviceData = [
  {
    img: img1,
    title: "SEO Services",
    desc: "Rank advanced and grow briskly with strategic optimisation.",
     link: "/services/search-engine-optimization-seo"
  },
  {
    img: img2,
    title: "Wordpress",
    desc: "Custom, flexible and SEO-friendly sites that perform.",
     link: "/services/wordpress"
  },
  {
    img: img3,
    title: "iOS",
    desc: "Intuitive, user-friendly, and mighty iOS apps that create pleasant experiences to Apple fans.",
     link: "/services/ios-development"
  },
  {
    img: img4,
    title: "UI/ UX Design",
    desc: "Clean, intuitive interfaces erected to enhance experience.",
     link: "/services/ui-ux-development"
  },
  {
    img: img5,
    title: "E-commerce  development",
    desc: "Launch, manage, and gauge your online store efficiently.",
     link: "/services/e-commerce"
  },
  {
    img: img6,
    title: "PHP Development",
    desc: "Scalable, robust and efficient customized to your needs.",
     link: "/services/php-development"
  },
  {
    img: img7,
    title: "Web Development",
    desc: "Fast, responsive, and secure websites that align with you.",
     link: "/services/website-development"
  },
  {
    img: img8,
    title: "Game Development",
    desc: "Interactive, immersive, high-performance games which interest all the gamers.",
     link: "/services/game-development"
  },
  {
    img: img9,
    title: "DevOps",
    desc: "Quick safe deployments, yet streamlined and reliable pipelines.",
     link: "/services/devops"
  },
];

const Service = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <section className="service-section">
      <div className="service-container">
        <div className="service-top">
          <div className="service-sub-card">
            <div className="green-dot badge-sec"></div> Services
          </div>
          <h2 className="service-heading">
           Transforming Ideas into <br></br>
           Scalable Digital Success
          </h2>
        </div>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          speed={2000}
          centeredSlides={true}
          loop={true}
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {serviceData.map((item, i) => (
            <SwiperSlide key={i}>
              <div className="service-card">
                <div className="service-img-wrap">
                  <img src={icon1} alt="icon1" className="icon1" />
                  <img
                    src={item.img}
                    alt={item.title}
                    className="service-card-img"
                  />
                  <Link className="arrow-container1" to={item.link} >
                    <FaArrowRight className="faarrow"/>
                  </Link>
                  <div className="overlay"></div>
                  <div className="slide-content">
                    <h4 className="title">{item.title}</h4>
                    <Link className="get-started-btn text-decoration-none"  onClick={() => setShowModal(true)}>
                      Get Started{" "}
                      <FaArrowRight
                        style={{
                          marginLeft: "10px",
                          transform: "rotate(320deg)",
                          fontSize: "20px",
                        }}
                      />
                    </Link>
                    <p className="desc">{item.desc}</p>
                  </div>
                </div>
                <div className="static-title">{item.title}</div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
       <QuickProposalModal
        show={showModal}
        onCancel={() => setShowModal(false)}
      />
    </section>
  );
};

export default Service;
