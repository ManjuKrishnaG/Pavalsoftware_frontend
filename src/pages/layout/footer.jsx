import React from "react";
import {
  FaEnvelope,
  FaInstagram,
  FaFacebookSquare,
  FaLinkedin,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import indlag from "/assets/images/footer/ind.png";
import mail from "/assets/images/footer/Mail.png";
import aus from "/assets/images/footer/aus.png";
import uk from "/assets/images/footer/uk.png";
import us from "/assets/images/footer/us.png";
import "../../assets/css/footer.css";

const Footer = () => {
  const socialLinks = [
    {
      Icon: FaInstagram,
      url: "https://www.instagram.com/pavalsoftware/",
      label: "Visit our Instagram",
    },
    {
      Icon: FaFacebookSquare,
      url: "https://www.facebook.com/pavalsoftware",
      label: "Visit our Facebook",
    },
    {
      Icon: FaXTwitter,
      url: "https://x.com/paval_soft",
      label: "Visit our Twitter",
    },
    {
      Icon: FaLinkedin,
      url: "https://www.linkedin.com/company/paval-software/posts/?feedView=all",
      label: "Visit our LinkedIn",
    },
  ];

  return (
    <footer className="bg-dark text-light pt-5 mt-5 z-0 container-fluid p-md-5">
      <div className="ftr-sec mx-1 mx-lg-0">
        <div className="pe-md-3 px-md-2 mb-5 ">
          <div className="bg-green text-dark p-4 rounded d-flex flex-column flex-lg-row justify-content-between align-items-center gap-3 ">
            <div className="text-center text-md-start w-100 w-md-50">
              <h5 className="fw-bold">Newsletter</h5>
              <p className="mb-0">
                Be the first one to know about discounts, offers and events
              </p>
            </div>
            <div className="w-100 w-md-50">
              <div className="input-group bg-dark rounded-pill border-none p-2">
                <span className="input-group-text border border-dark bg-dark text-white">
                  <FaEnvelope />
                </span>
                <input
                  type="email"
                  className="form-control border border-dark bg-dark text-white"
                  placeholder="Enter your email"
                />
                <button className="btn btn-light rounded-pill z-0 button-2">
                  Submit
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pe-0 pe-md-4 px-md-3 px-0 mb-5 pt-5 border-bottom border-secondary">
          <div className="row d-flex justify-content-center gap-lg-5">
            <div className="col-12 col-md-6 col-lg-2 mb-3 d-flex flex-column flex-md-row gap-2">
              <span role="img" aria-label="India">
                <img src={indlag} alt="india.flag" />
              </span>
              <span>
                <p className="mb-1 fw-bold">Main Office</p>

                <p className=" fs-p">
                  S.A, H.S. Post, 1274, Mettupalayam Rd, Kuppakonam Pudur,
                  Coimbatore, Tamil Nadu 641043
                </p>

                <a href="tel:‪+916380750902‬" className="text-green">
                  ‪+91 63807 50902‬
                </a>
              </span>
            </div>

            <div className="col-12 col-md-6 col-lg-2 mb-3 d-flex flex-column flex-md-row gap-2">
              <span role="img" aria-label="India">
                <img src={indlag} alt="india.flag" />
              </span>
              <span>
                <p className="mb-1 fw-bold">Corporate office</p>

                <p className=" fs-p">
                  53-2, II Floor, 3rd Cross, MKP Colony Main St, Ganapathy,
                  Coimbatore, Tamil Nadu 641012
                </p>

                <a href="tel:‪+916380750902‬" className="text-green">
                  ‪+91 63807 50902‬
                </a>
              </span>
            </div>

            <div className="col-12 col-md-6 col-lg-2  mb-3 d-flex flex-column flex-md-row gap-2">
              <span role="img" aria-label="UK">
                <img src={uk} alt="india.flag" />
              </span>
              <span>
                <p className="mb-1 fw-bold">UK office</p>
                <p className=" fs-p">
                  47, Shaughnessy Way, Houlton, Rugby, CV23 1AU, United Kingdom
                </p>
                <a href="tel:‪+447402702107‬" className="text-green">
                  ‪+44 7402 702107‬
                </a>
              </span>
            </div>

            <div className="col-12 col-md-6 col-lg-2 mb-3 d-flex flex-column flex-md-row gap-2">
              <span role="img" aria-label="Australia">
                <img src={aus} alt="india.flag" />
              </span>
              <span>
                <p className="mb-1 fw-bold">Australia office</p>
                <p className=" fs-p">
                  5/23, Langhorne St, Dandenong, VIC - 3175, Australia.
                </p>
                <a href="tel:‪+61449840901‬" className="text-green">
                  ‪+61 449 840 901‬
                </a>
              </span>
            </div>

            <div className="col-12 col-md-6 col-lg-2 mb-3 d-flex flex-column flex-md-row gap-2">
              <span role="img" aria-label="Australia">
                <img src={us} alt="india.flag" />
              </span>
              <span>
                <p className="mb-1 fw-bold">USA office</p>
                <p className=" fs-p">
                  5782 na Reflections Way, Mason, Ohio - 45040
                </p>
                <a href="tel:‪+1 5134104560‬" className="text-green">
                  ‪+1 513-410-4560‬
                </a>
              </span>
            </div>
          </div>
        </div>

        <div className="pe-0 pe-md-3 px-md-3  px-0 text-start mb-5">
          <div className="row link-row">
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2 ms-lg-3">
              <h6 className="text-green">Our Services</h6>
              <ul className="list-unstyled small pt-3 pe-2">
                <li>
                  <a
                    href="/services/website-development"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Website Development
                  </a>
                </li>
                <li>
                  <a
                    href="/services/game-development"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Game Development
                  </a>
                </li>
                <li>
                  <a
                    href="/services/php-development"
                    className="text-white text-decoration-none list-ftr"
                  >
                    PHP Development
                  </a>
                </li>
                <li>
                  <a
                    href="/services/ios-development"
                    className="text-white text-decoration-none list-ftr"
                  >
                    iOS Development
                  </a>
                </li>
                <li>
                  <a
                    href="/services/devops"
                    className="text-white text-decoration-none list-ftr"
                  >
                    DevOps
                  </a>
                </li>
                <li>
                  <a
                    href="/services/mobile-application"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Mobile Application
                  </a>
                </li>
                <li>
                  <a
                    href="/services/e-commerce"
                    className="text-white text-decoration-none list-ftr"
                  >
                    E-Commerce
                  </a>
                </li>
                <li>
                  <a
                    href="/services/cloud-computing"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Cloud Computing
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2 ms-lg-3">
              <h6 className="text-dark">Support</h6>
              <ul className="list-unstyled small pt-3 pe-2">
                <li>
                  <a
                    href="/services/artificial-intelligence-ai"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Artificial Intelligence
                  </a>
                </li>
                <li>
                  <a
                    href="/services/internet-of-things-iot"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Internet Of Things
                  </a>
                </li>
                <li>
                  <a
                    href="/services/machine-learning"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Machine Learning
                  </a>
                </li>
                <li>
                  <a
                    href="/services/generative-ai"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Generative AI
                  </a>
                </li>
                <li>
                  <a
                    href="/services/block-chain"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Blockchain
                  </a>
                </li>
                <li>
                  <a
                    href="/services/aws-cloud"
                    className="text-white text-decoration-none list-ftr"
                  >
                    AWS Cloud
                  </a>
                </li>
                <li>
                  <a
                    href="/services/wordpress"
                    className="text-white text-decoration-none list-ftr"
                  >
                    WordPress
                  </a>
                </li>
                <li>
                  <a
                    href="/services/cyber-security"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Cyber Security
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-12 col-sm-6 col-md-4 col-lg-3 col-xl-2">
              <h6 className="text-dark">Support</h6>
              <ul className="list-unstyled small pt-3 pe-2">
                <li>
                  <a
                    href="/services/search-engine-optimization-seo"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Search Engine Optimization
                  </a>
                </li>
                <li>
                  <a
                    href="/services/crm"
                    className="text-white text-decoration-none list-ftr"
                  >
                    CRM Technologies
                  </a>
                </li>
                <li>
                  <a
                    href="/services/digital-marketing"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Digital Marketing
                  </a>
                </li>
                <li>
                  <a
                    href="/services/content-writing"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Content Writing
                  </a>
                </li>
                <li>
                  <a
                    href="/services/ui-ux-development"
                    className="text-white text-decoration-none list-ftr"
                  >
                    UI & UX Design
                  </a>
                </li>
                <li>
                  <a
                    href="/services/android"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Android Development
                  </a>
                </li>
                <li>
                  <a
                    href="/services/app-development"
                    className="text-white text-decoration-none list-ftr"
                  >
                    App Development
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-12 col-sm-6 col-md-4 col-lg-4  ms-lg-3 col-xl-2 mt-md-2">
              <h6 className="text-green">Hire</h6>
              <ul className="list-unstyled small pt-3 pe-3">
                <li>
                  <a
                    href="/hire/hire-fullstack-developers"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Full-Stack Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-mobile-developers"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Mobile Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-ui-ux-developers"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire UI/UX Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-digital-marketing"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Digital Marketing
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-quality-analyst"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Quality Analyst
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-android-ios"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Android & iOS Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-devops"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire DevOps
                  </a>
                </li>
              </ul>
            </div>
            <div className="col-12 col-sm-6 col-md-4 col-lg-4 ms-lg-1 col-xl-3 ps-lg-4 mt-md-2">
              <h6 className="text-dark">Tech</h6>
              <ul className="list-unstyled small pt-3 pe-2">
                <li>
                  <a
                    href="/hire/hire-python-developer"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Python Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-flutter-developers"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Flutter Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-java-developers"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Java Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-ai-developers"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire AI Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-data-scientist"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Data Scientist
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-native-php"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Native PHP Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-react-angular"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire React & Angular Developers
                  </a>
                </li>
                <li>
                  <a
                    href="/hire/hire-cyber-security"
                    className="text-white text-decoration-none list-ftr"
                  >
                    Hire Cyber Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="row d-flex justify-content-between gap-4 gap-md-0 mt-4">
            <div className="d-flex col-12 col-md-6 col-lg-6">
              <div>
                <img src={mail} className="me-2 mt-1" />
              </div>

              <div>
                <strong>Mail</strong>
                <br />
                <a href="mailto:info@pavalsoftware.com" className="text-green">
                  info@pavalsoftware.com
                </a>
              </div>
            </div>
            <div className="d-flex gap-2 align-items-center col-12 col-md-6 col-lg-6 justify-content-md-end gap-3 mt-md-4">
              {socialLinks.map(({ Icon, url, label }, idx) => (
                <span
                  key={idx}
                  className="border-green rounded-circle p-2 d-flex align-items-center justify-content-center"
                  style={{ width: "30px", height: "30px" }}
                >
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-light social-icon"
                    aria-label={label}
                  >
                    <Icon />
                  </a>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className=" border-top border-secondary pt-5 pb-0 text-center small">
          <div className="row text-center text-md-start gy-2 px-md-4 pe-md-4">
            <div className="col-12 col-lg-6 col-md-7 d-flex flex-wrap justify-content-center justify-content-md-start gap-3">
              <span>
                <a
                  href="/privacy-policy"
                  className="text-white text-decoration-none list-ftr"
                >
                  Privacy policy
                </a>
              </span>
              <span>
                <a
                  href="/sitemap.xml"
                  className="text-white text-decoration-none list-ftr"
                >
                  Sitemap
                </a>
              </span>
              <span>
                <a
                  href="/terms-conditions"
                  className="text-white text-decoration-none list-ftr"
                >
                  Terms and Conditions
                </a>
              </span>
            </div>
            <div className="col-12 col-lg-6 col-md-5 d-flex justify-content-center justify-content-md-end fs-tab">
              &copy; Copyright 2025 All Rights Reserved
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
