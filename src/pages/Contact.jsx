import { useEffect, useState } from "react";
import axios from "axios";
import { Footer, Navbar } from "../components";
import { submitContactForm } from "../utils/api";
import { FaUser, FaEnvelope, FaCommentDots, FaLocationDot, FaPhone, FaPaperPlane } from "react-icons/fa6";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // Clear error when user types
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Full Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message cannot be empty";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setSuccessMessage("");

    try {
      const response = await submitContactForm(formData);
      console.log("Form Submitted Successfully", response);

      setSuccessMessage("Your message has been sent successfully! We'll get back to you soon.");
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => {
        setSuccessMessage("");
      }, 5000);
    } catch (error) {
      console.error("Error submitting form", error);
      setErrors({ submit: "Something went wrong. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 via-white to-accent-50 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-30"></div>
          <div className="absolute bottom-20 left-20 w-40 h-40 bg-accent-200 rounded-full blur-3xl opacity-30"></div>
        </div>

        <div className="container-custom relative">
          <div className="text-center max-w-4xl mx-auto animate-slideDown">
            <div className="inline-flex items-center px-4 py-2 bg-primary-50 border border-primary-200 rounded-full mb-6">
              <span className="text-sm font-semibold text-primary-700">Get In Touch</span>
            </div>
            
            <h1 className="text-heading mb-6">
              Let's Start a
              <span className="block text-gradient">Conversation</span>
            </h1>
            
            <p className="text-subheading max-w-2xl mx-auto">
              Have questions about our biometric solutions? We're here to help you find the perfect security solution for your needs.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div className="space-y-8 animate-slideUp">
              <div>
                <h2 className="text-3xl font-bold text-secondary-900 mb-4">Send us a Message</h2>
                <p className="text-secondary-600 text-lg">
                  Fill out the form below and we'll get back to you as soon as possible.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-secondary-700">
                    Full Name *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaUser className="text-secondary-400" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`input-base pl-12 h-12 ${errors.name ? 'input-error' : ''}`}
                      required
                    />
                  </div>
                  {errors.name && (
                    <p className="text-red-500 text-sm font-medium">{errors.name}</p>
                  )}
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-secondary-700">
                    Email Address *
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <FaEnvelope className="text-secondary-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your email address"
                      value={formData.email}
                      onChange={handleChange}
                      className={`input-base pl-12 h-12 ${errors.email ? 'input-error' : ''}`}
                      required
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-sm font-medium">{errors.email}</p>
                  )}
                </div>

                {/* Message Field */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-secondary-700">
                    Message *
                  </label>
                  <div className="relative">
                    <div className="absolute top-4 left-4 pointer-events-none">
                      <FaCommentDots className="text-secondary-400" />
                    </div>
                    <textarea
                      name="message"
                      placeholder="Tell us about your requirements or questions..."
                      value={formData.message}
                      onChange={handleChange}
                      rows="6"
                      className={`input-base pl-12 pt-4 resize-none ${errors.message ? 'input-error' : ''}`}
                      required
                    />
                  </div>
                  {errors.message && (
                    <p className="text-red-500 text-sm font-medium">{errors.message}</p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full h-12 rounded-xl font-semibold transition-all duration-200 ${
                    isSubmitting
                      ? 'bg-secondary-300 text-secondary-500 cursor-not-allowed'
                      : 'btn-primary'
                  }`}
                >
                  {isSubmitting ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending Message...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <FaPaperPlane />
                      <span>Send Message</span>
                    </div>
                  )}
                </button>

                {/* Success/Error Messages */}
                {successMessage && (
                  <div className="p-4 bg-accent-50 border border-accent-200 rounded-xl">
                    <p className="text-accent-700 font-medium">{successMessage}</p>
                  </div>
                )}

                {errors.submit && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-xl">
                    <p className="text-red-600 font-medium">{errors.submit}</p>
                  </div>
                )}
              </form>
            </div>

            {/* Map and Contact Info */}
            <div className="space-y-8 animate-slideUp" style={{ animationDelay: '0.2s' }}>
              {/* Contact Information Cards */}
              <div className="space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-secondary-900 mb-4">Get in Touch</h2>
                  <p className="text-secondary-600 text-lg">
                    Visit our office or reach out through any of the following methods.
                  </p>
                </div>

                <div className="space-y-4">
                  {/* Address Card */}
                  <div className="card-base p-6 hover:shadow-medium transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-primary-50 rounded-xl text-primary-600">
                        <FaLocationDot className="text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-secondary-900 mb-1">Office Address</h3>
                        <p className="text-secondary-600 leading-relaxed">
                          307, Bhandari House 91,<br />
                          Nehru Place, New Delhi<br />
                          110019, India
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Phone Card */}
                  <div className="card-base p-6 hover:shadow-medium transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-accent-50 rounded-xl text-accent-600">
                        <FaPhone className="text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-secondary-900 mb-1">Phone Number</h3>
                        <p className="text-secondary-600">+91 (011) 4567-8900</p>
                        <p className="text-secondary-500 text-sm">Mon - Fri, 9:00 AM - 6:00 PM</p>
                      </div>
                    </div>
                  </div>

                  {/* Email Card */}
                  <div className="card-base p-6 hover:shadow-medium transition-all duration-300">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                        <FaEnvelope className="text-xl" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-secondary-900 mb-1">Email Address</h3>
                        <p className="text-secondary-600">info@microid.com</p>
                        <p className="text-secondary-500 text-sm">We'll respond within 24 hours</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Section */}
              <div className="card-base overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.536753491618!2d77.24720201508236!3d28.620291082432632!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce302f5b4e417%3A0x2f7bfed68b8d5e5b!2sBhandari%20House%2C%2091%2C%20Nehru%20Pl%2C%20New%20Delhi%2C%20Delhi%20110019!5e0!3m2!1sen!2sin!4v1692350000000!5m2!1sen!2sin"
                  width="100%"
                  height="350"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
