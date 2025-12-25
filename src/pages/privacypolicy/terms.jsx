import React from "react";
import "../../assets/css/global.css";

const TermsAndConditions = () => {
  const currentDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <>
      <section className="PRIVACY py-2 mx-md-5  m-2 mt-5 d-flex align-items-center justify-content-center">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-md-8">
              <h3 className="h-text text-center mb-2 fw-bold">TERMS AND CONDITIONS</h3>
              <p className="text-center mb-1">Paval Soft</p>
              <p className="text-center mb-4">Last Updated: {currentDate}</p>
            </div>
          </div>
        
          <div className="row justify-content-center">
            <div className=" ">
              <p className="text-start mb-4 text-align">
                These Terms and Conditions govern your use of the website (www.pavalsoftware.com) and the IT development and digital marketing services provided by Paval Soft. By accessing or using our website or Services, you agree to be bound by these Terms.
              </p>

              <h4 className="fs-5 mb-3 fw">1. Acceptance of Terms</h4>
              <p className="text-start mb-4 text-align">
                By accessing or using our website (www.pavalsoftware.com) and any related services, you agree to be bound by these Terms and Conditions. If you do not agree to these Terms, you must not access or use our website or Services.
              </p>

              <h4 className="fs-5 mb-3">2. Use of Website and Services</h4>
              <ul className="mb-4">
                <li className="mb-3 text-align">
                  <strong>Permitted Use:</strong> You may use our website and Services for lawful purposes and in accordance with these Terms. You agree not to use our website or Services:
                  <ul className="mt-2">
                    <li>In any way that violates any applicable law or regulation.</li>
                    <li>To transmit, or procure the sending of, any advertising or promotional material, including but not limited to "spam," "chain letters," or pyramid schemes, without our prior written consent.</li>
                    <li>To impersonate or attempt to impersonate Paval Soft, a Paval Soft employee, another user, or any other person or entity.</li>
                    <li>To engage in any conduct that restricts or inhibits anyone's use or enjoyment of the website or Services, as determined by us.</li>
                    <li>To introduce any viruses, Trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful to our systems or users.</li>
                    <li>To attempt to gain unauthorized access to our systems or networks.</li>
                    <li>To use any automated means (e.g., robots, spiders, scrapers) to access or collect data from our website without our express written permission.</li>
                  </ul>
                </li>
                <li className="mb-3 text-align">
                  <strong>Intellectual Property:</strong> The website and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof), are owned by Paval Soft, its licensors, or other providers of such material and are protected by copyright, trademarks, patents, trade secrets, and other intellectual property or proprietary rights laws. You must not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our website, except as follows:
                  <ul className="mt-2">
                    <li>Your computer may temporarily store copies of such materials in RAM incidental to your accessing and viewing those materials.</li>
                    <li>You may store files that are automatically cached by your Web browser for display enhancement purposes.</li>
                    <li>You may print or download one copy of a reasonable number of pages of the website for your own personal, non-commercial use and not for redistribution.</li>
                  </ul>
                </li>
                <li className="mb-3 text-align">
                  <strong>Paval Soft Specific:</strong>
                  <ul className="mt-2">
                    <li>Service Agreements: Specific service agreements, project proposals, and statements of work will be provided separately for each project or service engagement and will be governed by their own terms. These Terms and Conditions serve as a general framework, while the individual agreements will detail project-specific terms.</li>
                    <li>Project Timelines: Project timelines will be outlined in individual project proposals, statements of work, or service agreements and are subject to change based on project scope, client feedback, and unforeseen circumstances. Paval Soft will make reasonable efforts to adhere to agreed-upon timelines.</li>
                    <li>Client Responsibilities: Clients are responsible for providing accurate and timely information, feedback, and approvals as required for project completion. Delays caused by client inaction or failure to provide necessary materials may impact project timelines and costs.</li>
                  </ul>
                </li>
              </ul>

              <h4 className="fs-5 mb-3">3. Client Responsibilities</h4>
              <p className="text-start mb-3 text-align">
                Clients engaging Paval Soft for IT development and digital marketing services have the following responsibilities:
              </p>
              <ul className="mb-4">
                <li>Clients are responsible for providing accurate and complete information, materials, and assets necessary for the provision of services, including but not limited to website access credentials, content, branding guidelines, and project specifications.</li>
                <li>Clients are responsible for adhering to agreed-upon project timelines and providing timely feedback, approvals, and decisions as required for project completion.</li>
                <li>Clients are responsible for timely payment of invoices according to the agreed-upon payment schedule outlined in project proposals or service agreements.</li>
              </ul>

              <h4 className="fs-5 mb-3">4. Payment and Billing</h4>
              <ul className="mb-4">
                <li>Payment for services is due according to the schedule outlined in the project proposal, service agreement, or invoice.</li>
                <li>Payment methods, invoicing procedures, late payment fees, cancellation policies, refund policies (if applicable), and other financial terms will be specified in individual service agreements.</li>
              </ul>

              <h4 className="fs-5 mb-3">5. Disclaimer of Warranties</h4>
              <p className="text-start mb-4 text-align">
                The information on this website is intended for general informational purposes only. Paval Soft endeavours to keep the information accurate and up to date, but we provide it on an 'as is' basis and make no representations or warranties of any kind, whether express or implied, regarding its completeness, accuracy, reliability, suitability, or availability. This includes any information, products, services, or related graphics contained on the website. You rely on this information entirely at your own risk.
              </p>

              <h4 className="fs-5 mb-3">6. Limitation of Liability</h4>
              <p className="text-start mb-4 text-align">
                To the fullest extent permitted by applicable law, Paval Soft shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, use, goodwill, or other intangible losses, arising out of or in connection with your access to or use of this website or our services, or your inability to access or use this website or our services.
              </p>

              <h4 className="fs-5 mb-3">7. Governing Law</h4>
              <p className="text-start mb-4 text-align">
                All matters relating to Paval Soft shall be governed by and interpreted under the laws of our country.
              </p>

              <h4 className="fs-5 mb-3">8. Dispute Resolution</h4>
              <p className="text-start mb-4 text-align">
                Any disputes arising from or relating to your use of or access to the website or our services shall be exclusively subject to the jurisdiction of the courts located in, Coimbatore, Tamil Nadu.
              </p>

              <h4 className="fs-5 mb-3">9. Consent to Communications</h4>
              <p className="text-start mb-4 text-align">
                Paval Soft is hereby authorized and given consent to send, either itself or through any third-party service provider, from time-to-time various information / alerts / SMS / other messages or calls or commercial communications regarding our IT services and related offerings, to the contact information provided. It is also confirmed that by providing such consent, the recipient will not hold Paval Soft. Its third-party service provider liable / institute complaint under applicable regulations.
              </p>

              <h4 className="fs-5 mb-3">10. Changes to These Terms</h4>
              <p className="text-start mb-4 text-align">
                Paval Soft reserves the right to modify or replace these Terms and Conditions at any time. We will notify you of any material changes by posting the updated Terms on our website. Your continued use of our website or services after any changes to these Terms constitutes your acceptance of the revised Terms.
              </p>

              <h4 className="fs-5 mb-3">11. Contact Us</h4>
              <p className="text-start mb-4">
                If you have any questions or concerns about these Terms, please contact us at:
              </p>
              <p className="text-start mb-4">
              <strong>Email:</strong> <a href="mailto:info@pavalsoftware.com" target="_blank" rel="noopener noreferrer " className="text-dark textgreen text-decoration-none">info@pavalsoftware.com</a>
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

export default TermsAndConditions;