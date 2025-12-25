import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { MdOutlineModeComment } from "react-icons/md";
import "../../assets/css/blog.css";
import CONFIG from "../../../src/config/config";
import axios from "axios";

const BlogSec = () => {
  const navigate = useNavigate();

  const createSlug = (title) => {
    return title
      .toLowerCase()
      .replace(/[^\w\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  };

  const [blogs, setBlogs] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);

  const fetchBlogs = async (page = 1, limit = 6) => {
    try {
      setLoading(true);
      const response = await axios.get(`${CONFIG.BASE_URL}/blog`, {
        params: { page, limit }
      });

      if (response.data.success) {
        setBlogs(response.data.blogData);
        setPagination(response.data.pagination);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(currentPage);
  }, [currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= pagination.totalPages && page !== currentPage) {
      setCurrentPage(page);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [day, month, year] = dateStr.split('-');
    return `${month} ${day}, ${year}`;
  };

  return (
    <>
      <div className='container-fluid py-5'>
        <div className='row px-md-4'>
          <div className="col-12 text-center text-md-start mx-lg-4">
            <span className="about-sub-card ms-md-5">
              <span className="badge-sec"></span>
              Our Blogs
            </span>
            <h2 className="mb-3 px-2 px-md-5 fw-normal fs-1 ">
              Supporting you effectively, <br />
              towards success!
            </h2>
          </div>
        </div>

        <div className="row g-4 blog-sec">
          {loading ? (
            <p className="text-center py-5">Loading blogs...</p>
          ) : blogs.length === 0 ? (
            <p className="text-center py-5">No blogs found.</p>
          ) : (
            blogs.map((blog, index) => (
              <div
                key={index}
                className="col-12 col-lg-4 col-md-6"
                onClick={() => navigate(`/blog/${createSlug(blog.title)}`)}
                style={{ cursor: 'pointer' }}
              >
                <div className="border border-muted p-4 rounded-4 h-100 d-flex flex-column justify-content-between shadow-sm">
                  <div className="mb-3">
                    <img
                      src={blog.blog_image || "/assets/images/fallback.png"}
                      alt={blog.title}
                      className="blog-all-img rounded-3 w-100"
                      style={{ objectFit: 'contain', height: 'auto' }}
                    />
                  </div>
                  <div className="mb-3">
                    <h5 className="blog-all-title">{blog.title}</h5>
                    <p className="text-muted small" dangerouslySetInnerHTML={{ __html: blog.content?.substring(0, 150) + '...' }}></p>
                  </div>
                  <div className="d-flex justify-content-between align-items-center border-top pt-3">
                    <div className="text-muted small">
                      <span className='blog-all-date'>{formatDate(blog.date)}</span> <span>by</span> {/* <span className="blog-all-author"> {blog.author}</span> */}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {pagination.totalPages > 1 && (
        <div className="d-flex justify-content-center pb-md-4 pt-5 pt-md-0">
          <ul className="pagination pagination-circle mb-0 gap-md-3 gap-2">

           
            <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
              <button
                className="page-link rounded-circle"
                onClick={() => handlePageChange(currentPage - 1)}
              >
                &lt;
              </button>
            </li>

          
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
              <li
                key={page}
                className={`page-item ${currentPage === page ? 'active' : ''}`}
              >
                <button
                  className="page-link rounded-circle"
                  onClick={() => handlePageChange(page)}
                >
                  {page}
                </button>
              </li>
            ))}

            {/* Next */}
            <li className={`page-item ${currentPage === pagination.totalPages ? 'disabled' : ''}`}>
              <button
                className="page-link rounded-circle"
                onClick={() => handlePageChange(currentPage + 1)}
              >
                &gt;
              </button>
            </li>

          </ul>
        </div>
      )}
    </>
  );
};

export default BlogSec;
