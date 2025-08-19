import { useState, useEffect } from "react";
import { SupportCategoryCard } from "../components";
import { useAppContext } from "../context/AppContext";
import { FaDownload, FaTools, FaShieldAlt, FaHeadset } from "react-icons/fa";

const SupportsCategory = () => {
  const { drivers } = useAppContext();
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsVisible((prev) => ({
            ...prev,
            [entry.target.id]: entry.isIntersecting,
          }));
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/5 to-secondary-600/5"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div 
            id="support-hero"
            data-animate
            className={`text-center transition-all duration-1000 ${
              isVisible['support-hero'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 text-primary-600 rounded-2xl mb-6">
              <FaDownload className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Product <span className="text-gradient">Drivers</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Download the latest drivers and software for your MicroID devices
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full -translate-y-48 translate-x-48 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-accent-100 to-primary-100 rounded-full translate-y-32 -translate-x-32 opacity-50"></div>
      </section>

      {/* Support Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            {[
              { icon: FaDownload, title: "Easy Downloads", desc: "Quick and secure driver downloads" },
              { icon: FaTools, title: "Installation Support", desc: "Step-by-step installation guides" },
              { icon: FaShieldAlt, title: "Verified Software", desc: "Tested and certified drivers" },
              { icon: FaHeadset, title: "24/7 Support", desc: "Get help whenever you need" }
            ].map((feature, index) => (
              <div 
                key={index}
                id={`support-feature-${index}`}
                data-animate
                className={`text-center group transition-all duration-1000 ${
                  isVisible[`support-feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${200 + index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl mb-4 group-hover:bg-primary-100 transition-colors duration-300">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driver Categories */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div 
            id="drivers-header"
            data-animate
            className={`text-center mb-12 transition-all duration-1000 ${
              isVisible['drivers-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Available <span className="text-gradient">Drivers</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Download and install the latest drivers for your MicroID products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {drivers.map((driver, index) => (
              <div
                key={index}
                id={`driver-${index}`}
                data-animate
                className={`transition-all duration-1000 ${
                  isVisible[`driver-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${600 + index * 200}ms` }}
              >
                <SupportCategoryCard
                  title={driver.title}
                  desc={driver.desc}
                  rows={driver.rows}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Help Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div 
            id="help-section"
            data-animate
            className={`transition-all duration-1000 ${
              isVisible['help-section'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Need Help?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Our support team is here to help you with driver installation and troubleshooting
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="btn-primary">
                <FaHeadset className="mr-2" />
                Contact Support
              </button>
              <button className="btn-secondary">
                <FaTools className="mr-2" />
                Installation Guide
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default SupportsCategory;
