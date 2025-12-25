import React from 'react'
import "../../assets/css/portfolio.css";
import "../../assets/css/global.css";

const ProjectsSec = () => {
  return (
  <div className='portfolio-partner '>
  <div className="row align-items-center px-md-5 pe-md-5">
   
    <div className="col-12 col-md-6 text-center text-md-start feature">
      <span className="about-sub-card">
        <span className="badge-sec"></span>
        Our Projects
      </span>

      <h2>
       Converting ideas into actionable results.
      </h2>
    </div>


    {/* <div className="col-12 col-md-6 d-flex justify-content-center justify-content-md-end mt-3 mt-md-0 mb-5 mb-md-0">
      <button className='about-btn button-1'>
      <a href="/contact-us" className="text-white text-decoration-none button-3">Work With Us</a>
      </button>
    </div> */}
  </div>

  <div className='row g-4 p-md-5'>
  <div className='col-12 col-md-3 col-lg-3 col-sm-3 feature'>
    <div className='p-4 rounded-4 projects-col shadow-sm text-start d-flex flex-column align-items-md-start align-items-center justify-content-md-start justify-content-center h-100'>
      <div
        className='d-flex align-items-center justify-content-center rounded-circle mb-3 projects-icon'
      >
        <img
          src="/assets/images/portfolio/brush-ruler.png"  
          alt="Icon"
          style={{ width: '30px', height: '30px' }}
        />
      </div>
      <h6 className='mb-0'>Graphic Design</h6>
    </div>
  </div>

  <div className='col-12 col-md-3 col-lg-3 col-sm-3 feature'>
     <div className='p-4 rounded-4  projects-col shadow-sm text-start d-flex flex-column align-items-md-start align-items-center justify-content-md-start justify-content-center h-100'>
      <div
        className='d-flex align-items-center justify-content-center  rounded-circle mb-3 projects-icon' 
      >
        <img
          src="/assets/images/portfolio/brush-ruler.png"  
          alt="Icon"
          style={{ width: '30px', height: '30px' }}
        />
      </div>
      <h6 className='mb-0'>UI UX Design</h6>
    </div>
  </div>

  <div className='col-12 col-md-3 col-lg-3 col-sm-3 feature'>
     <div className='p-4 rounded-4  projects-col shadow-sm text-start d-flex flex-column align-items-md-start align-items-center justify-content-md-start justify-content-center h-100'>
      <div
        className='d-flex align-items-center justify-content-center  rounded-circle mb-3 projects-icon'
      >
        <img
          src="/assets/images/portfolio/brush-ruler.png"  
          alt="Icon"
          style={{ width: '30px', height: '30px' }}
        />
      </div>
      <h6 className='mb-0'>Web App Development</h6>
    </div>
  </div>

  <div className='col-12 col-md-3 col-lg-3 col-sm-3 feature'>
    <div className='p-4 rounded-4  projects-col  shadow-sm text-start d-flex flex-column align-items-md-start align-items-center justify-content-md-start justify-content-center h-100'>
      <div
        className='d-flex align-items-center justify-content-center  rounded-circle mb-3 projects-icon'
      >
        <img
          src="/assets/images/portfolio/brush-ruler.png"  
          alt="Icon"
          style={{ width: '30px', height: '30px' }}
        />
      </div>
      <h6 className='mb-0'>Mobile App Development</h6>
    </div>
  </div>
</div>

</div>

  )
}

export default ProjectsSec