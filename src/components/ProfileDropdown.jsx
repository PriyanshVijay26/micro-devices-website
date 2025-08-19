import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FaUser, FaSignInAlt, FaUserPlus, FaSignOutAlt } from "react-icons/fa";

const ProfileDropdown = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const base64Payload = token.split(".")[1];
        const decodedPayload = JSON.parse(atob(base64Payload));

        if (decodedPayload?.name) {
          setUser({ name: decodedPayload.name });
        } else {
          console.warn("No name found in token");
        }
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    navigate("/login");
  };

  return (
    <div
      className="relative flex flex-col items-center cursor-pointer group"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Profile Icon */}
      <div className="relative p-4 rounded-full hover:bg-primary-50 transition-all duration-300 group-hover:shadow-medium">
        <CgProfile className="text-primary-600 w-8 h-8 group-hover:text-primary-700 transition-colors duration-200" />
        
        {/* Notification Badge (if user is logged in) */}
        {user && (
          <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
        )}
      </div>

      {/* Display Name Below Icon (Mobile) */}
      {user && (
        <p className="md:hidden text-xs text-secondary-700 font-medium mt-1 truncate max-w-20">
          {user.name}
        </p>
      )}

      {/* Desktop Dropdown */}
      <div className="hidden md:block absolute top-full right-0 mt-3 z-50">
        <div className={`transform transition-all duration-300 origin-top-right ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'
        }`}>
          <div className="bg-white rounded-2xl shadow-large border border-secondary-100 overflow-hidden min-w-64">
            {user ? (
              <>
                {/* User Info Section */}
                <div className="px-6 py-5 bg-gradient-to-r from-primary-50 to-secondary-50 border-b border-secondary-100">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <FaUser className="w-5 h-5 text-primary-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-secondary-900 text-base">{user.name}</p>
                      <p className="text-sm text-secondary-500">Welcome back!</p>
                    </div>
                  </div>
                </div>
                
                {/* Logout Button */}
                <div className="p-3">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center space-x-4 px-5 py-4 text-left hover:bg-red-50 rounded-xl transition-all duration-200 group/item"
                  >
                    <FaSignOutAlt className="w-5 h-5 text-red-500 group-hover/item:text-red-600" />
                    <span className="text-base font-medium text-red-600 group-hover/item:text-red-700">
                      Logout
                    </span>
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Login/Register Header */}
                <div className="px-6 py-5 bg-gradient-to-r from-primary-50 to-secondary-50 border-b border-secondary-100">
                  <p className="text-base font-semibold text-secondary-800">Account Access</p>
                  <p className="text-sm text-secondary-500">Sign in to your account</p>
                </div>
                
                {/* Action Buttons */}
                <div className="p-3 space-y-2">
                  <button
                    onClick={() => navigate("/login")}
                    className="w-full flex items-center space-x-4 px-5 py-4 text-left hover:bg-primary-50 rounded-xl transition-all duration-200 group/item"
                  >
                    <FaSignInAlt className="w-5 h-5 text-primary-500 group-hover/item:text-primary-600" />
                    <span className="text-base font-medium text-secondary-700 group-hover/item:text-primary-700">
                      Login
                    </span>
                  </button>
                  
                  <button
                    onClick={() => navigate("/register")}
                    className="w-full flex items-center space-x-4 px-5 py-4 text-left hover:bg-primary-50 rounded-xl transition-all duration-200 group/item"
                  >
                    <FaUserPlus className="w-5 h-5 text-primary-500 group-hover/item:text-primary-600" />
                    <span className="text-base font-medium text-secondary-700 group-hover/item:text-primary-700">
                      Register
                    </span>
                  </button>
                </div>
                
                {/* Footer */}
                <div className="px-6 py-4 bg-secondary-50 border-t border-secondary-100">
                  <p className="text-sm text-secondary-500 text-center">
                    New to MicroID? <span className="text-primary-600 font-medium">Get started today</span>
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden mt-2 flex items-center justify-center space-x-2">
        {user ? (
          <>
            <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 rounded-full">
              <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                <FaUser className="w-2 h-2 text-white" />
              </div>
              <p className="text-xs font-medium text-green-700 truncate max-w-16">
                {user.name}
              </p>
            </div>
            
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1 px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-medium rounded-full transition-all duration-200 shadow-soft hover:shadow-medium"
            >
              <FaSignOutAlt className="w-3 h-3" />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => navigate("/login")}
              className="flex items-center space-x-1.5 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold rounded-full transition-all duration-200 shadow-soft hover:shadow-medium hover:-translate-y-0.5"
            >
              <FaSignInAlt className="w-3 h-3" />
              <span>Login</span>
            </button>
            
            <button
              onClick={() => navigate("/register")}
              className="flex items-center space-x-1.5 px-4 py-2 bg-white border-2 border-primary-200 text-primary-600 hover:bg-primary-50 hover:border-primary-300 text-xs font-semibold rounded-full transition-all duration-200 shadow-soft hover:shadow-medium hover:-translate-y-0.5"
            >
              <FaUserPlus className="w-3 h-3" />
              <span>Register</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileDropdown;
