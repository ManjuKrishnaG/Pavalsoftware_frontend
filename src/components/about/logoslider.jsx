import React from 'react';
// import '../../assets/css/Home/clientsScroll.css';
const logosec = [
  './assets/images/about/Logo Ipsum 1.png',
  './assets/images/about/Logo Ipsum 2.png',
  './assets/images/about/Logo Ipsum 3.png',
  './assets/images/about/Logo Ipsum 4.png',
  './assets/images/about/Logo Ipsum 5.png',
  './assets/images/about/Logo Ipsum 6.png',
  './assets/images/about/Logo Ipsum 7.png',
  './assets/images/about/Logo Ipsum 8.png',
  './assets/images/about/Logo Ipsum 9.png',
  './assets/images/about/Logo Ipsum 9.png',
];
 
const LogoSlider = () => {
  return (
    <div className="container-fluid clients-sec p-md-3 mb-md-5">
      <div className="scroll-row left-to-right">
        {[...logosec, ...logosec].map((logo, i) => (
          <img src={logo} alt={`client-${i}`} key={`ltr-${i}`} className="client-logo" />
        ))}
      </div>
      <div className="scroll-row right-to-left">
        {[...logosec, ...logosec].map((logo, i) => (
          <img src={logo} alt={`client-${i}`} key={`rtl-${i}`} className="client-logo" />
        ))}
      </div>
    </div>
  );
};
 
export default LogoSlider;