import React, { useEffect, useState } from "react";
import "../../assets/css/Home/blog.css";
import { FaArrowRight } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import CONFIG from "../../../src/config/config";

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  const createSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(`${CONFIG.BASE_URL}/blog`);
        if (res.data.success && Array.isArray(res.data.blogData)) {
          setBlogs(res.data.blogData);
        }
      } catch (err) {
        console.error("Error fetching blogs:", err);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <section className="blog-section">
      <div className="blog-container">
        <div className="blog-top">
          <div className="blog-heading">
            <div className="blog-sub-card">
              <div className="blog-dot green-dot badge-sec"></div> Blog
            </div>
            <h2 className="blog-main-title">
              Your Partner in Digital Excellence
            </h2>
          </div>

          <div className="blog-right">
            <p className="blog-para">
              We publish deep perceptivity to help brands grow smarter, faster.
              Stay updated with expert advice from the leading digital
              results company in Coimbatore.
            </p>
            <div className="blog-view-wrapper">
              <a href="/blog" className="text-dark text-decoration-none">View All Blog</a>
              <span className="view-arrow">
                <FaArrowRight />
              </span>
            </div>
          </div>
        </div>

        <div className="blog-slider-wrapper">
          {blogs.length > 0 ? (
            <Swiper
              modules={[Autoplay]}
              breakpoints={{
                320: { slidesPerView: 1, spaceBetween: 15 },
                768: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
              }}
              loop={true}
              autoplay={{
                delay: 2000,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
              }}
              centeredSlides={true}
              speed={800}
            >
              {blogs.map((blog, i) => (
                <SwiperSlide key={blog._id || i}>
                  <div 
                    className="blog-card"
                    onClick={() => navigate(`/blog/${createSlug(blog.title)}`)}
                  >
                    <div className="blog-image-container">
                      <img
                        src={blog.blog_image}
                        alt={blog.title}
                        className="blog-image"
                        onError={(e) => {
                          e.target.src = 'https://via.placeholder.com/400x250'; // fallback image
                        }}
                      />
                    </div>
                    <div className="blog-card-content">
                      <h3 className="blog-title">{blog.title}</h3>
                      <div className="blog-card-footer">
                        <FaArrowRight className="blog-arrow-icon" />
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          ) : (
            <div className="blog-loading">Loading blogs...</div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Blog;