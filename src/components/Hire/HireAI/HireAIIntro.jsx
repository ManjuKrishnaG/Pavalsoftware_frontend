import "../../../assets/css/Hire/HirePythonDev/hirePythonDevIntro.css";
import img1 from "/assets/images/hire/img1.jpg";
import img2 from "/assets/images/hire/img2.jpg";
import img3 from "/assets/images/hire/img3.jpg";

const HireAIIntro = () => {
  return (
    <section className="hire-python-intro-section">
      <div className="row align-items-center gx-md-5">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <div className="row gx-md-3">
            <div className="col-6 img-col-left d-flex flex-column gap-3">
              <img src={img1} className="img1python" alt="img1" />
              <img src={img2} className="img2python" alt="img2" />
            </div>
            <div className="col-6 img-col-right d-flex align-items-end">
              <img src={img3} className="img3python" alt="img3" />
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="d-flex align-items-center mb-3">
            <div className="green-dot-label">
              <span className="green-dot badge-sec" /> Hire Artificial Intelligence
            </div>
          </div>
          <h2 className="fw-medium display-6 mb-3">
           Hire AI Developers for Next-Gen Innovations
          </h2>
          <p className="text-muted">
            When you choose AI developers in our team, you will reach experts who will unite technical savviness with the business-oriented manner of thinking. Our AI developers are experts in machine learning, natural language processing (NLP), computer vision and automation- using the best frameworks such as Python, TensorFlow, PyTorch and OpenAI.
            <br />
            <br />
             It might be difficult to get the appropriate AI talent, particularly in case your project requires innovation, scalability, and precision. What really you need are specialists who get what you specifically want and provide it in an expeditious manner. From creating smart chatbots, to developing predictive models, and automating routine processes, our team makes sure that every AI-solution is flexible, safe, and customized to your purposes.
            <br />
            <br />
            Ideation to deployment we collaborate with your team to transform intractable AI problems into highly successful, value generative solutions.By selecting to work with our AI developers, you are working with a team that has both the drive and belief in providing innovation, quality and quantifiable success to your organization.
          </p>
          <button className="custom-black-btn"><a href="/contact-us" className="text-white text-decoration-none button-3">Contact Us</a></button>
        </div>
      </div>
    </section>
  );
};

export default HireAIIntro;
