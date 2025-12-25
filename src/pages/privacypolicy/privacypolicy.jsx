import React from "react";
import "../../assets/css/global.css";

const Privacy = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <>
      <section className=" PRIVACY py-3 mx-md-5  m-2  d-flex align-items-center justify-content-center">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <h3 className="h-text text-center mb-2 fw-bold">PRIVACY POLICY</h3>
              <p className="text-center mb-1">Paval Soft</p>
              <p className="text-center mb-4">Last Updated: {currentDate}</p>
            </div>
          </div>
        
          <div className="row justify-content-center">
            <div className="">
              <p className="text-start mb-4 text-align">
                Paval Soft is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and disclose your information when you use our website or services. In this policy, Paval Soft products, services, and websites are referred to collectively as "services."
              </p>

              <h4 className="fs-6 mb-3 fw-bold">Our Approach</h4>
              <p className="text-start mb-4 text-align">
                Transparency, privacy, and security are important to us. We are the enablers who simplify data processing and management for you. You own and control your data.
              </p>

              <h4 className="fs-6 mb-3 fw-bold">1. Information We Collect</h4>
              <p className="text-start mb-4 text-align">
                We collect information to provide and improve our services, communicate with you, and for other purposes described in this policy. The types of information we collect may include:
              </p>
              <ul className="mb-4">
                <li className="mb-2">
                  <strong>Information You Provide:</strong> This includes information you provide directly to us, such as when you:
                  <ul className="mt-2">
                    <li>Fill out forms on our website (e.g., contact forms, registration forms).</li>
                    <li>Communicate with us via email, phone, or chat.</li>
                    <li>Use our services.</li>
                  </ul>
                </li>
                <li className="mb-2">
                  <strong>Information We Collect Automatically:</strong> This includes information we collect automatically when you use our website, such as:
                  <ul className="mt-2">
                    <li>Log data (e.g., IP address, browser type, operating system).</li>
                    <li>Usage data (e.g., pages visited, time spent on site, links clicked).</li>
                    <li>Cookies and similar technologies (e.g., for tracking and analytics).</li>
                  </ul>
                </li>
                <li className="mb-2">
                  <strong>Information from Other Sources:</strong> (If applicable) This may include information we receive from third-party sources, such as social media platforms or business partners.
                </li>
              </ul>

              <h4 className="fs-5 mb-3 fw-bold">2. How We Use Your Information</h4>
              <p className="text-start mb-3">
                We use the information we collect for various purposes, including:
              </p>
              <ul className="mb-4">
                <li>To provide and maintain our services.</li>
                <li>To process your requests and transactions.</li>
                <li>To communicate with you (e.g., respond to inquiries, provide updates).</li>
                <li>To personalize your experience.</li>
                <li>To improve our website and services.</li>
                <li>To analyse website usage and trends.</li>
                <li>For marketing and advertising purposes (if applicable).</li>
                <li>To protect our rights and the rights of others.</li>
                <li>To comply with legal obligations.</li>
              </ul>

              <h4 className="fs-5 mb-3 fw-bold">3. Disclosure of Your Information</h4>
              <p className="text-start mb-3">
                We may disclose your information to third parties in the following circumstances:
              </p>
              <ul className="mb-4">
                <li className="mb-2">
                  <strong>Service Providers:</strong> We may share information with third-party service providers who assist us with various functions, such as:
                  <ul className="mt-2">
                    <li>Website hosting.</li>
                    <li>Payment processing.</li>
                    <li>Analytics.</li>
                    <li>Email marketing.</li>
                  </ul>
                </li>
                <li className="mb-2">
                  <strong>Business Partners:</strong> (If applicable) We may share information with business partners to offer co-branded services or promotions.
                </li>
                <li className="mb-2">
                  <strong>Legal Requirements:</strong> We may disclose information to comply with legal obligations, such as:
                  <ul className="mt-2">
                    <li>Responding to court orders or subpoenas.</li>
                    <li>Protecting our rights or the rights of others.</li>
                  </ul>
                </li>
                <li className="mb-2">
                  <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.
                </li>
                <li className="mb-2">
                  <strong>With Your Consent:</strong> We may share your information with your consent.
                </li>
              </ul>

              <h4 className="fs-5 mb-3 fw-bold">4. Data Security</h4>
              <p className="text-start mb-3">
                We take reasonable measures to protect your information from unauthorized access, use, or disclosure. These measures may include:
              </p>
              <ul className="mb-4">
                <li>Encryption.</li>
                <li>Firewalls.</li>
                <li>Secure data storage.</li>
                <li>Access controls.</li>
              </ul>
              <p className="text-start mb-4">
                However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.
              </p>

              <h4 className="fs-5 mb-3 fw-bold">5. Your Rights</h4>
              <p className="text-start mb-3">
                You may have certain rights regarding your information, depending on your location and applicable laws. These rights may include:
              </p>
              <ul className="mb-4">
                <li><strong>Access:</strong> The right to request access to your information.</li>
                <li><strong>Correction:</strong> The right to request that we correct inaccurate information.</li>
                <li><strong>Deletion:</strong> The right to request that we delete your information.</li>
                <li><strong>Opt-out:</strong> The right to opt-out of certain processing activities, such as marketing communications.</li>
                <li><strong>Data Portability:</strong> The right to receive your information in a portable format.</li>
              </ul>
              <p className="text-start mb-4 text-align">
                To exercise your rights, please contact us using the contact information provided below.
              </p>

              <h4 className="fs-5 mb-3 fw-bold">6. Changes to This Privacy Policy</h4>
              <p className="text-start mb-4 text-align">
                We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the updated policy on our website. Your continued use of our website or services after any changes to this Privacy Policy constitutes your acceptance of the revised policy.
              </p>

              <h4 className="fs-5 mb-3 fw-bold">7. Contact Us</h4>
              <p className="text-start mb-4 text-align">
                If you have any questions or concerns about this Privacy Policy, please contact us at:
              </p>
              <p className="text-start mb-4">
                <strong>Email:</strong> <a href="mailto:info@pavalsoftware.com" target="_blank" rel="noopener noreferrer " className="text-dark textgreen text-decoration-none">info@pavalsoftware.com</a>
              </p>

              <h4 className="fs-5 mb-3 fw-bold">8. Consent to Communications</h4>
              <p className="text-start mb-4 text-align">
                Paval Soft is hereby authorized and given consent to send, either itself or through any third-party service provider, from time-to-time various information / alerts / updates / other messages or calls or commercial communications regarding our IT services and related offerings, to the contact information provided. It is also confirmed that by providing such consent, the recipient will not hold Paval Soft. Its third-party service provider liable / institute complaint under applicable regulations.
              </p>

              <h4 className="fs-5 mb-3 fw-bold">9. Website Disclaimer</h4>
              <p className="text-start mb-4 text-align">
                The information on this website is intended for general information purposes only. Paval Soft endeavours to keep the information accurate and up to date, but we provide it on an 'as is' basis and make no representations or warranties of any kind, whether express or implied, regarding its completeness, accuracy, reliability, suitability, or availability. This includes any information, products, services, or related graphics contained on the website. You rely on this information entirely at your own risk.
              </p>
              <p className="text-start mb-4 text-align">
                In no event will Paval Soft be liable for any loss or damage, including but not limited to indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits, arising out of, or in connection with, your use of this website.
              </p>
            </div>
          </div>
        </div>
      </section>
        <style>
        {`
        // .PRIVACY{
        // margin-top:90px!important;
        // }
        `}
        </style>
    </>
  );
};

export default Privacy;