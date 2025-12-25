import React from 'react';
import '../../assets/css/Home/clientsScroll.css';
const clients = [
  '/assets/images/home/Clients/1.png',
  '/assets/images/home/Clients/2.png',
  '/assets/images/home/Clients/3.png',
  '/assets/images/home/Clients/4.png',
  '/assets/images/home/Clients/5.png',
  '/assets/images/home/Clients/6.png',
  '/assets/images/home/Clients/7.png',
  '/assets/images/home/Clients/8.png',
  '/assets/images/home/Clients/9.png',
  '/assets/images/home/Clients/10.png',
  '/assets/images/home/Clients/11.png',
  '/assets/images/home/Clients/12.png',
  '/assets/images/home/Clients/13.png',
  '/assets/images/home/Clients/14.png',
  '/assets/images/home/Clients/15.png',
];

const ClientsScroll = () => {
  return (
    <div className="clients-wrapper">
      <div className="scroll-row left-to-right">
        {[...clients, ...clients].map((logo, i) => (
          <img src={logo} alt={`client-${i}`} key={`ltr-${i}`} className="client-logo" />
        ))}
      </div>
      <div className="scroll-row right-to-left">
        {[...clients, ...clients].map((logo, i) => (
          <img src={logo} alt={`client-${i}`} key={`rtl-${i}`} className="client-logo" />
        ))}
      </div>
    </div>
  );
};

export default ClientsScroll;
