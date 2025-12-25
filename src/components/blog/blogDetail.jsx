import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MdOutlineModeComment, MdArrowBack } from "react-icons/md";
import axios from "axios";
import CONFIG from "../../config/config";
import "../../assets/css/blog.css";


const BlogDetail = () => {
  const { title } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setLoading(true);
        // Fetch all blogs and find the one with matching title
        const response = await axios.get(`${CONFIG.BASE_URL}/blog`);
        
        if (response.data.success) {
          // Find blog where title matches the URL slug
          const foundBlog = response.data.blogData.find(blog => {
            const blogSlug = blog.title
              .toLowerCase()
              .replace(/[^\w\s]/g, '')
              .replace(/\s+/g, '-')
              .replace(/-+/g, '-');
            return blogSlug === title;
          });

          if (foundBlog) {
            setBlog(foundBlog);
          } else {
            setError('Blog not found');
          }
        } else {
          setError('Failed to load blogs');
        }
      } catch (err) {
        console.error("Error fetching blog:", err);
        setError('Failed to load blog');
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [title]);
 

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const [day, month, year] = dateStr.split('-');
    return `${month} ${day}, ${year}`;
  };

  if (loading) {
    return (
      <div className="container py-5">
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger text-center">
          {error}
          <button 
            className="btn btn-link" 
            onClick={() => navigate('/blogs')}
          >
            Back to Blogs
          </button>
        </div>
      </div>
    );
  }



  if (!blog) {
    return (
      <div className="container py-5">
        <div className="alert alert-warning text-center">
          Blog not found
          <button 
            className="btn btn-link" 
            onClick={() => navigate('/blogs')}
          >
            Back to Blogs
          </button>
        </div>
      </div>
    );
  }

  const getProcessedContent = () => {
  if (!blog) return '';
  
  if (blog.blog_image_two) {
   
    let paragraphCount = 0;
    let searchPosition = 0;
    let fourthParagraphEnd = -1;
    
    while (paragraphCount < 4) {
      const nextParagraphEnd = blog.content.indexOf('</p>', searchPosition);
      if (nextParagraphEnd === -1) break;
      
      paragraphCount++;
      searchPosition = nextParagraphEnd + 4; 
      
      if (paragraphCount === 4) {
        fourthParagraphEnd = nextParagraphEnd;
      }
    }

    
    if (fourthParagraphEnd !== -1) {
      return (
        blog.content.slice(0, fourthParagraphEnd + 4) + 
        `<div class="text-center my-4">
        <a href="/" target="/blank">
          <img src="${blog.blog_image_two}" alt="${blog.title} - additional" 
               class="img-fluid rounded-3 blog-secimg" style="height:220px; width:100%; object-fit: cover; cursor:pointer; ">
               </a>
        </div>` + 
        blog.content.slice(fourthParagraphEnd + 4)
      );
    }
    
    // Fallback to marker if exists
    if (blog.content.includes('<!-- second-image -->')) {
      return blog.content.replace(
        '<!-- second-image -->',
        `<div class="text-center my-4">
          <img src="${blog.blog_image_two}" alt="${blog.title} - additional" 
               class=" rounded-3" style="max-height: 500px; height:200px;width:400px; object-fit:cover; ">
        </div>`
      );
    }
  }
  
  return blog.content;
};
  

  return (
    <div className="container-fluid py-5">
      <div className="row justify-content-center">
        <div className="col-lg-9">
          <button 
            onClick={() => navigate(-1)} 
            className="btn about-btn button-3 mb-4 d-flex align-items-center gap-2"
          >
            <MdArrowBack /> Back to Blogs
          </button>

          <article className="blog-detail">
            <h1 className="mb-4 fw-bold">{blog.title}</h1>
            
            <div className="d-flex align-items-center gap-3 mb-4">
              <span className="text-muted text-para">
                {formatDate(blog.date)}
              </span>
              {/* <span className="text-green fw-semibold text-para">
                by {blog.author}
              </span> */}
              <span className="d-flex align-items-center gap-1 text-muted text-para">
                <MdOutlineModeComment />
                <span>0 comments</span>
              </span>
            </div>

            {blog.blog_image && (
              <div className="mb-4">
                <img
                  src={blog.blog_image}
                  alt={blog.title}
                  className="img-fluid rounded-3 w-100"
                  style={{ maxHeight: '600px', objectFit: 'cover' }}
                />
              </div>
            )}

            <div 
              className="blog-content mb-5"
              dangerouslySetInnerHTML={{ __html: getProcessedContent() }}
            />

            {/* {blog.blog_image_two && (
              <div className="mb-4">
                <img
                  src={blog.blog_image_two}
                  alt={`${blog.title} - additional`}
                  className="img-fluid rounded-3 w-100"
                  style={{ maxHeight: '500px', objectFit: 'cover' }}
                />
              </div>
            )} */}

            <div className="border-top pt-4 mt-4">
              <button 
                onClick={() => navigate(-1)} 
                className="btn about-btn button-3"
              >
                <MdArrowBack /> Back to All Blogs
              </button>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;