import { IoMdDownload } from "react-icons/io";
import { FaFile, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const SupportsCategoryCard = ({ title, desc, rows }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decodedToken = JSON.parse(atob(token.split(".")[1]));
        setUser(decodedToken);
      } catch (error) {
        console.error("Error decoding token:", error);
      }
    }
  }, []);

  const handleDownload = (filename) => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!filename) {
      alert("Error: No filename provided.");
      return;
    }

    const link = document.createElement("a");
    link.href = `../../downloads/${filename}`;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div 
      className="card-interactive relative overflow-hidden group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Header */}
      <div className="relative mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-xl flex items-center justify-center">
            <FaFile className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 group-hover:text-primary-600 transition-colors duration-300">
              {title}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <FaShieldAlt className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-500">Verified & Secure</span>
            </div>
          </div>
        </div>
        <p className="text-gray-600 leading-relaxed">{desc}</p>
      </div>

      {/* Enhanced Table */}
      <div className="overflow-hidden rounded-lg border border-gray-200">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Specification
              </th>
              <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {rows.map((row, index) => (
              <tr 
                key={index} 
                className="hover:bg-gray-50 transition-colors duration-200"
              >
                <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">
                  {row.label}
                </td>
                <td className="px-4 py-3 text-gray-700">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex-1 break-words">{row.value}</span>
                    {row.filename && index % 2 === 0 && (
                      <button
                        onClick={() => handleDownload(row.filename)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                        title="Download Driver"
                      >
                        <IoMdDownload className="w-4 h-4" />
                        <span className="hidden sm:inline">Download</span>
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer with status */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FaCheckCircle className="w-4 h-4 text-green-500" />
            <span>Latest Version Available</span>
          </div>
          <div className="text-sm text-gray-400">
            Last updated: Today
          </div>
        </div>
      </div>

      {/* Hover effect overlay */}
      <div className={`absolute inset-0 bg-gradient-to-r from-primary-600/5 to-secondary-600/5 transition-opacity duration-300 pointer-events-none ${isHovered ? 'opacity-100' : 'opacity-0'}`}></div>
    </div>
  );
};

export default SupportsCategoryCard;
