import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import "../../assets/css/navbar.css";
import "../../assets/css/global.css";
import QuickProposalModal from "../../components/model/formpopup";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [showHire, setShowHire] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 992);
  const [showModal, setShowModal] = useState(false);
  const dropdownRef = useRef();
  const location = useLocation();

  const isServicesActive =
    location.pathname.startsWith("/services") ||
    location.pathname === "/design";
  const isHireActive = location.pathname.startsWith("/hire");

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    setShowServices(false);
    setShowHire(false);
    setIsMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    const handleResize = () => setIsDesktop(window.innerWidth >= 992);

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowServices(false);
        setShowHire(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className={`main-navbar ${scrolled ? "sticky" : ""}`}>
      <div className="row align-items-center justify-content-center justify-content-md-between justify-content-lg-center main-navbar-content-container">
        <div className="col-lg-2 col-md-3 col-6 mb-3 d-flex justify-content-start">
          <div className="logo">
            <Link to="/">
              <img
                src="/assets/images/navbar/Paval Soft - LOGO 8.svg"
                alt="logo"
                className="img-fluid"
                style={{ height: "45px", objectFit: "contain" }}
              />
            </Link>
          </div>
        </div>

        <div className="d-lg-none col-6 text-end ">
          <button 
            className="menu-toggle-btn"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        <nav
          className={`col-lg-6 col-xl-7 col-md-6 navbar ${
            isMenuOpen ? "d-block" : "d-none"
          } d-lg-flex align-items-start align-items-lg-center justify-content-center mt-3 mt-lg-0`}
          ref={dropdownRef}
        >
          <ul className="navlinks list-unstyled d-flex flex-lg-row flex-column justify-content-evenly gap-4 gap-lg-4 gap-xl-5 gap-md-4 ps-2 ps-lg-0 ps-md-3 mt-3">
            <li className="nav-item">
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/about-us"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                About Us
              </NavLink>
            </li>

            <li
              className="nav-item mt-1 dropdown"
              onMouseEnter={() => isDesktop && setShowServices(true)}
              onMouseLeave={() => isDesktop && setShowServices(false)}
            >
              <a
                className={`nav-link dropdown-toggle ${
                  isServicesActive ? "active" : ""
                } text-black`}
                href="#"
                role="button"
                onClick={(e) => {
                  if (!isDesktop) {
                    e.preventDefault();
                    setShowServices(!showServices);
                  }
                }}
              >
                Services
              </a>
              {showServices && (
                <ul className="dropdown-menu-custom">
                  <NavLink
                    to="/services/website-development"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Web Development
                  </NavLink>
                  <NavLink
                    to="/services/app-development"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    App Development
                  </NavLink>
                  <NavLink
                    to="/services/ui-ux-development"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    UI/UX Design
                  </NavLink>
                  <NavLink
                    to="/services/game-development"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Game Development
                  </NavLink>

                  <NavLink
                    to="/services/search-engine-optimization-seo"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    SEO
                  </NavLink>
                  <NavLink
                    to="/services/php-development"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    PHP Development
                  </NavLink>

                  <NavLink
                    to="/services/ios-development"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    IOS Development
                  </NavLink>

                   

                  <NavLink
                    to="/services/devops"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    DevOps
                  </NavLink>

                  <NavLink
                    to="/services/mobile-application"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Mobile Application
                  </NavLink>

                  <NavLink
                    to="/services/e-commerce"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    E-Commerce
                  </NavLink>
                  <NavLink
                    to="/services/artificial-intelligence-ai"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Artificial Intelligence
                  </NavLink>

                  <NavLink
                    to="/services/internet-of-things-iot"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Internet-Of-Things
                  </NavLink>
                  <NavLink
                    to="/services/crm"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    CRM Technologies
                  </NavLink>
                  <NavLink
                    to="/services/machine-learning"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Machine Learning
                  </NavLink>
                  <NavLink
                    to="/services/block-chain"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Block Chain
                  </NavLink>
                  <NavLink
                    to="/services/aws-cloud"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    AWS Cloud
                  </NavLink>
                  <NavLink
                    to="/services/android"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Android Development
                  </NavLink>
                  <NavLink
                    to="/services/generative-ai"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Generative AI
                  </NavLink>
                  <NavLink
                    to="/services/wordpress"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    {" "}
                    Wordpress
                  </NavLink>

                  <NavLink
                    to="/services/digital-marketing"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Digital Marketing
                  </NavLink>

                  <NavLink
                    to="/services/content-writing"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Content Writing
                  </NavLink>

                  <NavLink
                    to="/services/cloud-computing"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Cloud Computing
                  </NavLink>

                  <NavLink
                    to="/services/cyber-security"
                    onClick={() => !isDesktop && setShowServices(false)}
                  >
                    Cyber Security
                  </NavLink>
                </ul>
              )}
            </li>

            <li
              className="nav-item  mt-1 dropdown"
              onMouseEnter={() => isDesktop && setShowHire(true)}
              onMouseLeave={() => isDesktop && setShowHire(false)}
            >
              <a
                className={`nav-link dropdown-toggle ${
                  isHireActive ? "active" : ""
                } text-black`}
                href="#"
                role="button"
                onClick={(e) => {
                  if (!isDesktop) {
                    e.preventDefault();
                    setShowHire(!showHire);
                  }
                }}
              >
                Hire
              </a>
              {showHire && (
                <ul className="dropdown-menu-custom1">
                  <NavLink
                    to="/hire/hire-python-developer"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Python Developer
                  </NavLink>

                  <NavLink
                    to="/hire/hire-java-developers"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Java Developer
                  </NavLink>

                  <NavLink
                    to="/hire/hire-fullstack-developers"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire FullStack Developer
                  </NavLink>
                  <NavLink
                    to="/hire/hire-mobile-developers"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Mobile Developer
                  </NavLink>
                  <NavLink
                    to="/hire/hire-devops"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire DevOps Engineer
                  </NavLink>
                  <NavLink
                    to="/hire/hire-digital-marketing"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Digital Marketing
                  </NavLink>
                  <NavLink
                    to="/hire/hire-ui-ux-developers"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire UI/UX Developer
                  </NavLink>

                  <NavLink
                    to="/hire/hire-ai-developers"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire AI Developer
                  </NavLink>

                  <NavLink
                    to="/hire/hire-quality-analyst"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Quality Analyst
                  </NavLink>

                  <NavLink
                    to="/hire/hire-android-ios"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Andriod/iOS Developer
                  </NavLink>
                  <NavLink
                    to="/hire/hire-data-scientist"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Data Scientist
                  </NavLink>
                  <NavLink
                    to="/hire/hire-flutter-developers"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Flutter Developer
                  </NavLink>

                  <NavLink
                    to="/hire/hire-react-angular"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire React/Angular Developer
                  </NavLink>

                  <NavLink
                    to="/hire/hire-native-php"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Native PHP Developer
                  </NavLink>

                  <NavLink
                    to="/hire/hire-cyber-security"
                    onClick={() => !isDesktop && setShowHire(false)}
                  >
                    Hire Cyber Security
                  </NavLink>
                </ul>
              )}
            </li>

            <li className="nav-item">
              <NavLink
                to="/blog"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Blog
              </NavLink>
            </li>

           {/*  <li className="nav-item">
              <NavLink
                to="/portfolio"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Portfolio
              </NavLink>
            </li> */}

            <li className="nav-item">
              <NavLink
                to="/contact-us"
                className={({ isActive }) => (isActive ? "active" : "")}
              >
                Contact Us
              </NavLink>
            </li>
          </ul>

          <div className="d-lg-none mt-5 text-start">
            <Link
              className="btn btn-dark rounded-pill px-4 p-1 py-2 button-1"
              onClick={() => setShowModal(true)}
            >
              Let’s Chat
            </Link>
          </div>
        </nav>

        <div className="col-lg-2 col-md-3 col-6 d-none d-lg-block text-end d-flex justify-content-start">
          <Link
            className="btn btn-dark rounded-pill px-4 p-1 py-2 button-1"
            onClick={() => setShowModal(true)}
          >
            Let’s Chat
          </Link>
        </div>
      </div>

      <QuickProposalModal
        show={showModal}
        onCancel={() => setShowModal(false)}
      />
    </div>
  );
};

export default Navbar;
