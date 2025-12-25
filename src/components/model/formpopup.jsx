import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import axios from "axios";
import CONFIG from "../../config/config.js";
import india from "../../assets/images/flag1.png";
import us from "../../assets/images/flag2.png";
import aus from "../../assets/images/flag3.png";
import uk from "../../assets/images/flag4.png";
import Select from "react-select";

const QuickProposalModal = ({ show, onCancel }) => {
  const countryCodes = [
    { value: "+91", label: "India", icon: india, digits: 10 },
    { value: "+44", label: "UK", icon: uk, digits: 10 },
    { value: "+61", label: "Australia", icon: aus, digits: 9 },
    { value: "+65", label: "Singapore", icon: us, digits: 8 },
  ];

  const customStyles = {
    control: (provided) => ({
      ...provided,
      border: "none",
      boxShadow: "none",
      minHeight: "40px",
      cursor: "pointer",
    }),
    valueContainer: (provided) => ({
      ...provided,
      padding: "0 6px",
    }),
    dropdownIndicator: (provided) => ({
      ...provided,
      padding: "0 6px",
    }),
    indicatorsContainer: (provided) => ({
      ...provided,
      height: "40px",
    }),
  };

  // ✅ Custom flag + label display
  const formatOptionLabel = ({ label, icon, value }) => (
    <div className="d-flex align-items-center gap-2">
      <img src={icon} alt={label} style={{ width: 20, height: 14 }} />
      <span>{value}</span>
    </div>
  );

  const [formData, setFormData] = useState({
    first_name: '',
    email: '',
    countryCode: '+91',
    contact_number: '',
    user_location: '',
    content: '',
    subject: 'Quick Proposal Submission'
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  // Function to prevent number and special character input in name field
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
    
    setFormData(prev => ({
      ...prev,
      first_name: value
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
    } else if (/\d/.test(formData.first_name) || /[^a-zA-Z\s]/.test(formData.first_name)) {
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
    const code = formData.countryCode;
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

    setErrors(newErrors);
    return isValid;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    
    // Skip name field as it has its own handler
    if (name === "first_name") return;
    
    setFormData(prev => ({
      ...prev,
      [name]: value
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
    const selectedCountry = countryCodes.find(country => country.value === formData.countryCode);
    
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
      countryCode: selectedOption.value,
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
    setErrorMessage('');

    try {
      const payload = {
        first_name: formData.first_name,
        email: formData.email.toLowerCase(),
        contact_number: `${formData.countryCode} ${formData.contact_number}`,
        subject: formData.subject,
        ...(formData.content?.trim() && { content: formData.content }),
        ...(formData.user_location?.trim() && { user_location: formData.user_location })
      };

      const response = await axios.post(`${CONFIG.BASE_URL}/contact`, payload, {
        headers: {
          'Content-Type': 'application/json',
        }
      });

      if (response.status === 200 || response.status === 201) {
        setSubmitStatus('success');
        setFormData({
          first_name: '',
          email: '',
          countryCode: '+91',
          contact_number: '',
          user_location: '',
          content: '',
          subject: 'Quick Proposal Submission'
        });
        setErrors({}); // ✅ Clear errors after successful submission
        setTimeout(() => {
          onCancel();
          setSubmitStatus(null);
        }, 2000);
      } else {
        setSubmitStatus('error');
        setErrorMessage(response.data.message || 'Submission failed');
      }
    } catch (error) {
      setSubmitStatus('error');
      if (error.response) {
        setErrorMessage(error.response.data.message || 'Server error occurred');
      } else if (error.request) {
        setErrorMessage('No response from server. Please check your connection.');
      } else {
        setErrorMessage('Request setup error. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onCancel} centered className="form-Modal">
      <Modal.Header closeButton>
        <Modal.Title>Quick Proposal</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {submitStatus === 'success' && (
          <div className="alert alert-success">
            Thank you! Your proposal has been submitted successfully.
          </div>
        )}
        {submitStatus === 'error' && (
          <div className="alert alert-danger">
            {errorMessage || 'There was an error submitting your proposal. Please try again.'}
          </div>
        )}

        <form className="reach-form" onSubmit={handleSubmit}>
          <div className="mb-2">
            <input
              type="text"
              placeholder="Name"
              name="first_name"
              value={formData.first_name}
              onChange={handleNameChange}  // Use the custom handler
              onKeyPress={handleNameKeyPress}  // Prevent number and special character input
              className={errors.first_name ? "form-control error mb-1" : "form-control mb-1"}
            />
            {errors.first_name && <span className="error-message text-danger">{errors.first_name}</span>}
          </div>

          <div className="mb-2">
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "form-control error mb-1" : "form-control mb-1"}
            />
            {errors.email && <span className="error-message text-danger">{errors.email}</span>}
          </div>

          <div className="mb-2">
            <div className="merged-phone-input">
              <Select
                options={countryCodes}
                value={countryCodes.find(
                  (opt) => opt.value === formData.countryCode
                )}
                onChange={handleCountryChange}
                styles={customStyles}
                formatOptionLabel={formatOptionLabel}
                isSearchable={false}
              />

              <input
                type="tel"
                placeholder="Phone Number"
                name="contact_number"
                value={formData.contact_number}
                onChange={handlePhoneChange}
                className={errors.contact_number ? "form-control border border-0 error" : "form-control border border-0"}
                maxLength={countryCodes.find(country => country.value === formData.countryCode)?.digits || 15}
              />
            </div>
            {errors.contact_number && <span className="error-message text-danger">{errors.contact_number}</span>}
          </div>

          <div className="mb-2">
            <input
              type="text"
              placeholder="Location"
              name="user_location"
              value={formData.user_location}
              onChange={handleChange}
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <textarea
              rows={3}
              placeholder="Message"
              name="content"
              value={formData.content}
              onChange={handleChange}
              className="form-control"
            ></textarea>
          </div>

          <input type="hidden" name="subject" value={formData.subject} />

          <Button
            type="submit"
            className="button-1 w-100"
            style={{ padding: "13px", fontSize: "16px" }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </Button>
        </form>
      </Modal.Body>
    </Modal>
  );
};

export default QuickProposalModal;