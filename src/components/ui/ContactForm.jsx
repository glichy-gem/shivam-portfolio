import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle, FaSpinner } from 'react-icons/fa';
import { formFields } from '../../data/contact';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateField = (name, value) => {
    const field = formFields.find(f => f.name === name);
    if (!field || !field.validation) return true;

    const { validation } = field;

    if (field.required && !value.trim()) {
      return `${field.label} is required`;
    }

    if (validation.minLength && value.length < validation.minLength) {
      return validation.message;
    }

    if (validation.pattern && !validation.pattern.test(value)) {
      return validation.message;
    }

    return null;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    formFields.forEach(field => {
      const error = validateField(field.name, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real application, you would send the data to your backend
      console.log('Form submitted:', formData);
      
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderField = (field) => {
    const hasError = errors[field.name];
    const fieldValue = formData[field.name];

    if (field.type === 'textarea') {
      return (
        <div key={field.name} className="space-y-2">
          <label className="block text-sm font-medium text-secondary-900 dark:text-white">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <textarea
            name={field.name}
            value={fieldValue}
            onChange={handleInputChange}
            placeholder={field.placeholder}
            required={field.required}
            rows={5}
            className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
              hasError
                ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                : 'border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 focus:border-primary-500'
            } text-secondary-900 dark:text-white placeholder-secondary-500 dark:placeholder-secondary-400`}
          />
          {hasError && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center space-x-1 text-red-600 dark:text-red-400 text-sm"
            >
              <FaExclamationCircle size={12} />
              <span>{errors[field.name]}</span>
            </motion.div>
          )}
        </div>
      );
    }

    return (
      <div key={field.name} className="space-y-2">
        <label className="block text-sm font-medium text-secondary-900 dark:text-white">
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </label>
        <input
          type={field.type}
          name={field.name}
          value={fieldValue}
          onChange={handleInputChange}
          placeholder={field.placeholder}
          required={field.required}
          className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
            hasError
              ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
              : 'border-secondary-200 dark:border-secondary-700 bg-white dark:bg-secondary-800 focus:border-primary-500'
          } text-secondary-900 dark:text-white placeholder-secondary-500 dark:placeholder-secondary-400`}
        />
        {hasError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-1 text-red-600 dark:text-red-400 text-sm"
          >
            <FaExclamationCircle size={12} />
            <span>{errors[field.name]}</span>
          </motion.div>
        )}
      </div>
    );
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full mb-6">
          <FaCheckCircle className="w-10 h-10 text-green-600 dark:text-green-400" />
        </div>
        <h3 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
          Message Sent Successfully!
        </h3>
        <p className="text-secondary-600 dark:text-secondary-300 mb-6">
          Thank you for reaching out. I'll get back to you within 24 hours.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsSubmitted(false)}
          className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors duration-300"
        >
          Send Another Message
        </motion.button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {formFields.map(renderField)}
      
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
        whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
        className={`w-full py-4 px-6 rounded-lg font-medium transition-all duration-300 flex items-center justify-center space-x-2 ${
          isSubmitting
            ? 'bg-primary-400 cursor-not-allowed'
            : 'bg-primary-600 hover:bg-primary-700 transform hover:shadow-lg'
        } text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2`}
      >
        {isSubmitting ? (
          <>
            <FaSpinner className="w-5 h-5 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <FaPaperPlane className="w-5 h-5" />
            <span>Send Message</span>
          </>
        )}
      </motion.button>
    </form>
  );
};

export default ContactForm;
