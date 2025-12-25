import React, { useState } from "react";
import "../../assets/css/Contact/contactForm.css";
import axios from "axios";
import CONFIG from "../../config/config";
import indlag from "/assets/images/footer/ind.png";
import aus from "/assets/images/footer/aus.png";
import uk from "/assets/images/footer/uk.png";
import sg from "/assets/images/footer/sgflag.png";
import "../../assets/css/footer.css";
import Select from "react-select";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    email: "",
    country_code: "+91",
    contact_number: "",
    content: "",
    subject: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const countryCodes = [
    { value: "+91", flag: indlag, digits: 10 },
    { value: "+44", flag: uk, digits: 10 },
    { value: "+61", flag: aus, digits: 9 },
    { value: "+65", flag: sg, digits: 8 },
  ];

  // Function to prevent number input in name field
  const handleNameKeyPress = (e) => {
    // Allow only letters, spaces, and special keys like backspace, delete, tab, etc.
    const charCode = e.charCode;
    if (charCode !== 0 && !/^[a-zA-Z\s]$/.test(String.fromCharCode(charCode))) {
      e.preventDefault();
    }
  };

  // Function to handle name input with paste validation
  const handleNameChange = (e) => {
    let value = e.target.value;
    
    // Remove any numbers or special characters if pasted
    value = value.replace(/[^a-zA-Z\s]/g, '');
    
    setFormData((prev) => ({
      ...prev,
      first_name: value,
    }));
    
    // Clear the error for the field being edited
    if (errors.first_name) {
      setErrors((prev) => ({
        ...prev,
        first_name: "",
      }));
    }
  };

  const validateForm = () => {
    let newErrors = {};
    let isValid = true;

    if (!formData.first_name.trim()) {
      newErrors.first_name = "Name is required!";
      isValid = false;
    } else if (
      /\d/.test(formData.first_name) ||
      /[^a-zA-Z\s]/.test(formData.first_name)
    ) {
      newErrors.first_name = "Name should only contain letters and spaces!";
      isValid = false;
    }

    const emailPattern = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required!";
      isValid = false;
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Only gmail.com addresses are accepted!";
      isValid = false;
    }

    const contact_number = formData.contact_number.trim();
    const code = formData.country_code;
    const selectedCountry = countryCodes.find(country => country.value === code);

    if (!contact_number) {
      newErrors.contact_number = "Contact number is required!";
      isValid = false;
    } else if (!/^\d+$/.test(contact_number)) {
      newErrors.contact_number = "Phone number must contain only digits!";
      isValid = false;
    } else if (contact_number.length !== selectedCountry.digits) {
      newErrors.contact_number = `Phone number must be exactly ${selectedCountry.digits} digits for this country!`;
      isValid = false;
    } else {
      switch (code) {
        case "+91":
          if (!/^[6-9]\d{9}$/.test(contact_number)) {
            newErrors.contact_number =
              "Indian number must be 10 digits starting with 6-9";
            isValid = false;
          }
          break;
        case "+44":
          if (!/^7[4-9]\d{8}$/.test(contact_number)) {
            newErrors.contact_number =
              "UK number must be 10 digits starting with 74-79";
            isValid = false;
          }
          break;
        case "+61":
          if (!/^4\d{8}$/.test(contact_number)) {
            newErrors.contact_number =
              "Australian number must be 9 digits starting with 4";
            isValid = false;
          }
          break;
        case "+65":
          if (!/^[8-9]\d{7}$/.test(contact_number)) {
            newErrors.contact_number =
              "Singapore number must be 8 digits starting with 8 or 9";
            isValid = false;
          }
          break;
        default:
          newErrors.contact_number = "Invalid country code selected";
          isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Skip name field as it has its own handler
    if (name === "first_name") return;
    
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear the error for the field being edited
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    const selectedCountry = countryCodes.find(country => country.value === formData.country_code);
    
    // Limit input to the maximum digits allowed for the selected country
    setFormData({ 
      ...formData, 
      contact_number: value.slice(0, selectedCountry.digits) 
    });
    
    // Clear the error for the phone field being edited
    if (errors.contact_number) {
      setErrors((prev) => ({
        ...prev,
        contact_number: "",
      }));
    }
  };

  const handleCountryChange = (selectedOption) => {
    // Reset phone number when country changes
    setFormData({ 
      ...formData, 
      country_code: selectedOption.value,
      contact_number: "" 
    });
    
    // Clear the error for the phone field when country changes
    if (errors.contact_number) {
      setErrors((prev) => ({
        ...prev,
        contact_number: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const payload = {
        ...formData,
        email: formData.email.toLowerCase(), 
        contact_number: `${formData.country_code} ${formData.contact_number}`,
      };

      const response = await axios.post(`${CONFIG.BASE_URL}/contact`, payload, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      setSubmitStatus({
        success: true,
        message: "Thank you! We'll contact you soon.",
      });
      setFormData({
        first_name: "",
        email: "",
        country_code: "+91",
        contact_number: "",
        content: "",
        subject: "",
      });
      // Clear all errors on successful submission
      setErrors({});
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus({
        success: false,
        message: "Failed to submit. Please try again.",
      });
      setTimeout(() => {
        setSubmitStatus(null);
      }, 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="contact-form-section">
      <div className="text-center">
        <div className="green-dot-label mx-auto mb-2">
          <span className="green-dot badge-sec" /> Contact Us
        </div>
        <h2 className="contact-form-title">
          Empowering Your Business with the Right Expertise
        </h2>
      </div>

      {submitStatus && (
        <div
          className={`alert ${
            submitStatus.success ? "alert-success" : "alert-error"
          }`}
        >
          {submitStatus.message}
        </div>
      )}

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="first_name"
              placeholder="Enter your name"
              value={formData.first_name}
              onChange={handleNameChange}  // Use the custom handler
              onKeyPress={handleNameKeyPress}  // Prevent number input
              className={errors.first_name ? "error" : ""}
            />
            {errors.first_name && (
              <span className="error-message">{errors.first_name}</span>
            )}
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "error" : ""}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              placeholder="e.g. Website Development"
              value={formData.subject}
              onChange={handleChange}
              className={errors.subject ? "error" : ""}
            />
            {errors.subject && (
              <span className="error-message">{errors.subject}</span>
            )}
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <div className="merged-phone-input">
              <Select
                options={countryCodes}
                value={countryCodes.find(opt => opt.value === formData.country_code)}
                onChange={handleCountryChange}
                getOptionLabel={option => (
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <img src={option.flag} alt={option.label} width="20" height="15" />
                    <span>{option.label} {option.value}</span>
                  </div>
                )}
                menuPortalTarget={document.body}
                styles={{
                  menuPortal: base => ({ ...base, zIndex: 9999 }),
                  control: base => ({
                    ...base,
                    border: "none",
                    boxShadow: "none",
                    backgroundColor: "transparent",
                    minHeight: "40px",
                    cursor: "pointer",
                    width: "140px",
                  }),
                  valueContainer: base => ({
                    ...base,
                    padding: "0 6px",
                  }),
                  singleValue: base => ({
                    ...base,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }),
                  option: base => ({
                    ...base,
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "0.9rem",
                  }),
                }}
                isSearchable={false}
              />

              <input
                type="tel"
                name="contact_number"
                placeholder="Enter phone number"
                value={formData.contact_number}
                onChange={handlePhoneChange}
                className={`phone-number-input ${
                  errors.contact_number ? "error" : ""
                }`}
                maxLength={countryCodes.find(country => country.value === formData.country_code)?.digits || 15}
              />
            </div>
            {errors.contact_number && (
              <span className="error-message">{errors.contact_number}</span>
            )}
          </div>
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            rows="4"
            name="content"
            placeholder="Write your message"
            value={formData.content}
            onChange={handleChange}
            className={errors.content ? "error" : ""}
          />
          {errors.content && (
            <span className="error-message">{errors.content}</span>
          )}
        </div>

        <button
          type="submit"
          className="contact-submit-btn button-1"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Submitting..." : "Submit"}
        </button>

        {/* <p className="response-time">
          We will get back to you within 24 hours.
        </p> */}
      </form>
    </section>
  );
};

export default ContactForm;