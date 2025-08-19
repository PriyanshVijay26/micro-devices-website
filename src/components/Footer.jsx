import { Link } from "react-router-dom";
import logo from "../assets/microid_logo.png";
import footer_img from "../assets/footer_img.png";
import { FaXTwitter, FaPhone, FaLocationDot, FaClock } from "react-icons/fa6";
import { IoIosMail } from "react-icons/io";
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: "About Us", path: "/about-us" },
    { name: "Products", path: "/products" },
    { name: "Support", path: "/support" },
    { name: "Contact Us", path: "/contact-us" },
  ];

  const socialLinks = [
    { icon: FaFacebookF, href: "#", label: "Facebook", color: "hover:text-blue-500" },
    { icon: FaXTwitter, href: "#", label: "Twitter", color: "hover:text-slate-400" },
    { icon: FaLinkedinIn, href: "#", label: "LinkedIn", color: "hover:text-blue-600" },
    { icon: FaInstagram, href: "#", label: "Instagram", color: "hover:text-pink-500" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5 bg-repeat"
        style={{ 
          backgroundImage: `url(${footer_img})`, 
          backgroundSize: 'auto',
          backgroundPosition: 'center' 
        }}
      ></div>
      
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500 to-transparent"></div>
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-32 h-32 bg-primary-600 rounded-full blur-3xl opacity-10"></div>
        <div className="absolute bottom-40 left-20 w-24 h-24 bg-accent-500 rounded-full blur-2xl opacity-10"></div>
      </div>

      {/* Main Footer Content */}
      <div className="relative">
        {/* Top Section */}
        <div className="container-custom py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-16">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <img
                    src={logo}
                    alt="MicroID Logo"
                    className="h-12 w-auto"
                  />
                  <div className="absolute inset-0 bg-primary-600/20 rounded-full blur-xl opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">MicroID</h3>
                  <p className="text-secondary-400">Advanced Biometric Solutions</p>
                </div>
              </div>
              
              <p className="text-secondary-300 text-lg leading-relaxed max-w-md">
                Leading the future of security with cutting-edge biometric technology 
                and innovative solutions for businesses worldwide.
              </p>

              {/* CTA Button */}
              <Link to="/contact-us">
                <button className="btn-primary group">
                  Get In Touch
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </Link>
            </div>

            {/* Quick Links */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white flex items-center">
                <span className="w-8 h-px bg-primary-600 mr-3"></span>
                Quick Links
              </h4>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-secondary-300 hover:text-primary-400 transition-colors duration-200 flex items-center group"
                    >
                      <span className="w-0 group-hover:w-2 h-px bg-primary-600 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h4 className="text-xl font-bold text-white flex items-center">
                <span className="w-8 h-px bg-primary-600 mr-3"></span>
                Contact Info
              </h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 text-secondary-200">
                  <FaLocationDot className="text-primary-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-white">Address</p>
                    <p className="text-sm leading-relaxed text-secondary-100">
                      307, Bhandari House 91,<br />
                      Nehru Place, New Delhi<br />
                      110019, India
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 text-secondary-200">
                  <FaPhone className="text-primary-400" />
                  <div>
                    <p className="font-medium text-white">Phone</p>
                    <p className="text-sm text-secondary-100">+91 (011) 4567-8900</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-secondary-200">
                  <IoIosMail className="text-primary-400" />
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <p className="text-sm text-secondary-100">info@microid.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3 text-secondary-200">
                  <FaClock className="text-primary-400" />
                  <div>
                    <p className="font-medium text-white">Business Hours</p>
                    <p className="text-sm text-secondary-100">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Section - Social Links */}
        <div className="border-t border-secondary-700">
          <div className="container-custom py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
              <div className="text-center md:text-left">
                <h5 className="text-lg font-semibold text-white mb-2">Follow Us</h5>
                <p className="text-secondary-400">Stay connected for latest updates</p>
              </div>
              
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      className={`p-3 bg-secondary-800 rounded-xl text-secondary-400 ${social.color} transition-all duration-300 hover:bg-secondary-700 hover:scale-110 hover:shadow-glow`}
                    >
                      <IconComponent className="text-lg" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-secondary-700">
          <div className="container-custom py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex flex-col md:flex-row items-center space-y-2 md:space-y-0 md:space-x-6 text-sm text-secondary-400">
                <p>&copy; 2025 MicroID. All rights reserved.</p>
                <div className="flex items-center space-x-4">
                  <a href="#" className="hover:text-primary-400 transition-colors">Privacy Policy</a>
                  <span className="w-px h-4 bg-secondary-600"></span>
                  <a href="#" className="hover:text-primary-400 transition-colors">Terms of Service</a>
                </div>
              </div>

              {/* Back to Top Button */}
              <button
                onClick={scrollToTop}
                className="flex items-center space-x-2 text-sm text-secondary-400 hover:text-primary-400 transition-all duration-200 group"
              >
                <span>Back to Top</span>
                <div className="p-2 bg-secondary-800 rounded-lg group-hover:bg-primary-600 transition-all duration-200">
                  <FaArrowUp className="text-xs" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
