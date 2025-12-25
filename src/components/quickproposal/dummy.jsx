import React, { useState } from 'react';
import "../../assets/css/Contact/contactForm.css";
import '@fortawesome/fontawesome-free/css/all.min.css';
import axios from "axios";
import CONFIG from "../../config/config.js";

const QuickProposal = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    email: "",
    country_code: "+91",
    contact_number: "",
    content: "",
    user_location: ""
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const countryCodes = [
    { code: "+91", name: "IN" },
    { code: "+44", name: "UK" },
    { code: "+61", name: "AU" },
    { code: "+65", name: "SG" }
  ];

  const validateForm = () => {
    let newErrors = {};
    
    let isValid = true;

    // Name validation
    if (!formData.first_name.trim()) {
      newErrors.first_name = "Name is required!";
      isValid = false;
    } else if (/\d/.test(formData.first_name) || /[^a-zA-Z\s]/.test(formData.first_name)) {
      newErrors.first_name = "Name should only contain letters and spaces!";
      isValid = false;
    }

    // Email validation
    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required!";
      isValid = false;
    } else if (formData.email !== formData.email.toLowerCase()) {
      newErrors.email = "Email must be in lowercase letters!";
      isValid = false;
    } else if (!emailPattern.test(formData.email)) {
      newErrors.email = "Please enter a valid email address!";
      isValid = false;
    }

    // Phone number validation
    const contact_number = formData.contact_number.trim();
    const code = formData.country_code;

    if (!contact_number) {
      newErrors.contact_number = "Contact number is required!";
      isValid = false;
    } else {
      switch (code) {
        case "+91":
          if (!/^[6-9]\d{9}$/.test(contact_number)) {
            newErrors.contact_number = "Indian number must be 10 digits starting with 6-9";
            isValid = false;
          }
          break;
        case "+44":
          if (!/^7[4-9]\d{8}$/.test(contact_number)) {
            newErrors.contact_number = "UK number must be 10 digits starting with 74-79";
            isValid = false;
          }
          break;
        case "+61":
          if (!/^4\d{8}$/.test(contact_number)) {
            newErrors.contact_number = "Australian number must be 9 digits starting with 4";
            isValid = false;
          }
          break;
        case "+65":
          if (!/^[8-9]\d{7}$/.test(contact_number)) {
            newErrors.contact_number = "Singapore number must be 8 digits starting with 8 or 9";
            isValid = false;
          }
          break;
        default:
          newErrors.contact_number = "Invalid country code selected";
          isValid = false;
      }
    }

    // Location validation
    if (!formData.user_location.trim()) {
      newErrors.user_location = "Location is required!";
      isValid = false;
    }

    // Message validation
    if (!formData.content.trim()) {
      newErrors.content = "Message is required!";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const payload = {
        first_name: formData.first_name,
        email: formData.email,
        contact_number: `${formData.country_code} ${formData.contact_number}`,
        content: formData.content,
        user_location: formData.user_location
      };

      const response = await axios.post(`${CONFIG.BASE_URL}/contact`, payload, {
        headers: {
          "Content-Type": "application/json"
        }
      });

      setSubmitStatus({ 
        success: true, 
        message: "Thank you! We'll contact you soon." 
      });
      
      // Reset form
      setFormData({
        first_name: "",
        email: "",
        country_code: "+91",
        contact_number: "",
        content: "",
        user_location: ""
      });
      
      // Clear errors
      setErrors({});
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus({ 
        success: false, 
        message: error.response?.data?.message || "Failed to submit. Please try again." 
      });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => {
        setSubmitStatus(null);
      }, 3000);
    }
    
  };
  console.log(errors,"eeeeeeeeeeeeeeeeeee>>>>>>>>>>>>>>>>.");
  

  return (
    <div className="reach-form-card">
      <h3 className="form-heading">Quick Proposal</h3>
      {submitStatus && (
        <div className={`alert ${submitStatus.success ? 'alert-success' : 'alert-danger'}`}>
          {submitStatus.message}
        </div>
      )}
      <form className="reach-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <input 
            type="text" 
            placeholder="Name"
            name="first_name"
            value={formData.first_name}
            onChange={handleChange}
            className={`form-control ${errors.first_name ? 'is-invalid' : ''}`}
          />
          {errors.first_name && (
            <div className="error-message">{errors.first_name}</div>
          )}
        </div>
        
        <div className="form-group">
          <input 
            type="email" 
            placeholder="Enter your email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
          />
          {errors.email && (
            <div className="error-message">{errors.email}</div>
          )}
        </div>
        
        <div className="form-group phone-row">
          <div className="phone-input-container merged-phone-input">
            <select
              className={`form-select country-code ${errors.contact_number ? 'is-invalid' : ''}`}
              name="country_code"
              value={formData.country_code}
              onChange={handleChange}
            >
              {countryCodes.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.name} ({country.code})
                </option>
              ))}
            </select>
            <input
              type="tel"
              name="contact_number"
              placeholder="Enter phone number"
              value={formData.contact_number}
              onChange={handleChange}
              className={`form-control phone-input ${errors.contact_number ? 'is-invalid' : ''}`}
            />
          </div>
          {errors.contact_number && (
            <div className="error-message">{errors.contact_number}</div>
          )}
        </div>
        
        <div className="form-group">
          <input 
            type="text" 
            placeholder="Location"
            name="user_location"
            value={formData.user_location}
            onChange={handleChange}
            className={`form-control ${errors.user_location ? 'is-invalid' : ''}`}
          />
          {errors.user_location && (
            <div className="error-message">{errors.user_location}</div>
          )}
        </div>
        
        <div className="form-group">
          <textarea
            rows={3}
            name="content"
            placeholder="Write your message"
            value={formData.content}
            onChange={handleChange}
            className={`form-control ${errors.content ? 'is-invalid' : ''}`}
          ></textarea>
          {errors.content && (
            <div className="error-message">{errors.content}</div>
          )}
        </div>

        <button 
          type="submit" 
          className="button-1" 
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
              Submitting...
            </>
          ) : (
            "Submit"
          )}
        </button>
      </form>
    </div>
  );
};

export default QuickProposal;