import { Link, NavLink } from "react-router-dom";
import logo from "../assets/microid_logo.png";
import { useState, useEffect } from "react";
import { FaBars } from "react-icons/fa6";
import { FaXmark } from "react-icons/fa6";
import { ProfileDropdown } from "../components";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  // Menu items array
  const menuItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about-us" },
    { name: "Products", path: "/products" },
    { name: "Support", path: "/support" },
    { name: "Contact", path: "/contact-us" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'glass-effect shadow-large py-3' 
        : 'bg-white/95 backdrop-blur-sm shadow-soft py-4'
    }`}>
      <div className="container-custom flex justify-between items-center">
        {/* Logo Section */}
        <div className="text-secondary-900 text-2xl font-bold flex items-center">
          <NavLink
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center space-x-3"
          >
            <div className="relative">
              <img
                src={logo}
                alt="MicroID Logo"
                className="h-8 sm:h-10 md:h-12 transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 rounded-full bg-primary-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl"></div>
            </div>
            <span className="hidden sm:block font-display font-bold text-xl bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
              MicroID
            </span>
          </NavLink>
        </div>

        {/* Navigation Links for Medium & Large Screens */}
        <div className="hidden md:flex items-center space-x-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? "nav-link-active bg-primary-50"
                    : "text-secondary-600 hover:text-primary-600 hover:bg-primary-50/50"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}

          {/* Profile Dropdown with enhanced styling */}
          <div className="ml-4 pl-4 border-l border-secondary-200">
            <ProfileDropdown />
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            className="p-2 rounded-lg text-secondary-600 hover:bg-primary-50 hover:text-primary-600 transition-all duration-200"
            onClick={toggleMenu}
          >
            <FaBars className="text-xl" />
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center">
            {/* Mobile Menu Container */}
            <div className="glass-effect rounded-3xl m-4 p-8 w-full max-w-sm animate-scaleIn">
              {/* Close Button */}
              <button
                className="absolute top-6 right-6 p-2 rounded-full text-secondary-400 hover:text-primary-600 hover:bg-primary-50 transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                <FaXmark className="text-xl" />
              </button>

              {/* Profile Section */}
              <div className="text-center mb-8 pt-4">
                <ProfileDropdown className="justify-center" />
              </div>

              {/* Navigation Links */}
              <div className="space-y-2">
                {menuItems.map((item) => (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block w-full px-6 py-3 rounded-xl font-medium text-center transition-all duration-200 ${
                        isActive
                          ? "bg-gradient-to-r from-primary-600 to-primary-700 text-white shadow-medium"
                          : "text-secondary-600 hover:bg-primary-50 hover:text-primary-600"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
              </div>

              {/* Bottom decorative element */}
              <div className="mt-8 pt-6 border-t border-secondary-200">
                <div className="flex justify-center space-x-2">
                  <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-primary-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-primary-200 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
