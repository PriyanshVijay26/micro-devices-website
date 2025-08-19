import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import img from "../assets/about.jpg";
import { FaShieldAlt, FaUsers, FaAward, FaRocket, FaArrowRight, FaCheckCircle } from "react-icons/fa";

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.querySelector('.about-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const features = [
    {
      icon: FaShieldAlt,
      title: "Advanced Security",
      description: "Military-grade encryption and biometric technology"
    },
    {
      icon: FaUsers,
      title: "Expert Team",
      description: "Industry professionals with 15+ years experience"
    },
    {
      icon: FaAward,
      title: "Proven Excellence",
      description: "Award-winning solutions trusted by 500+ companies"
    },
    {
      icon: FaRocket,
      title: "Innovation First",
      description: "Cutting-edge technology and continuous R&D"
    }
  ];

  const stats = [
    { number: "500+", label: "Happy Clients" },
    { number: "15+", label: "Years Experience" },
    { number: "99.9%", label: "Uptime Guarantee" },
    { number: "24/7", label: "Support Available" }
  ];

  return (
    <section className="about-section section-padding bg-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-40 h-40 bg-primary-100 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-accent-100 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 ${
          isVisible ? 'animate-slideDown' : 'opacity-0'
        }`}>
          <div className="inline-flex items-center px-4 py-2 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <span className="text-sm font-semibold text-primary-700">About MicroID</span>
          </div>
          
          <h2 className="text-heading mb-6">
            Leading the Future of
            <span className="block text-gradient">Biometric Security</span>
          </h2>
          
          <p className="text-subheading">
            We provide cutting-edge biometric solutions that ensure maximum security 
            and efficiency for businesses and individuals worldwide.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Image Section */}
          <div className={`relative ${isVisible ? 'animate-slideUp' : 'opacity-0'}`}>
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary-50 to-white p-2 shadow-large">
                <img
                  src={img}
                  alt="About MicroID - Advanced Biometric Solutions"
                  className="w-full h-96 object-cover rounded-2xl transition-transform duration-700 hover:scale-105"
                />
                
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-2xl"></div>
              </div>

              {/* Floating Stats Card */}
              <div className="absolute -bottom-6 -right-6 glass-effect rounded-2xl p-4 shadow-large">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg">
                    <FaAward className="text-white text-lg" />
                  </div>
                  <div>
                    <p className="text-sm text-secondary-600">Trusted by</p>
                    <p className="font-bold text-secondary-900">500+ Companies</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary-500 rounded-full animate-pulse opacity-60"></div>
              <div className="absolute -bottom-2 -left-2 w-6 h-6 bg-accent-500 rounded-full animate-bounce-slow opacity-60"></div>
            </div>
          </div>

          {/* Content Section */}
          <div className={`space-y-8 ${isVisible ? 'animate-slideUp' : 'opacity-0'}`} style={{ animationDelay: '0.2s' }}>
            <div className="space-y-6">
              <h3 className="text-3xl lg:text-4xl font-bold text-secondary-900 leading-tight">
                Revolutionizing Identity Management with 
                <span className="text-gradient"> Advanced Technology</span>
              </h3>
              
              <p className="text-lg text-secondary-600 leading-relaxed">
                With over 15 years of experience in biometric technology, we've established 
                ourselves as industry leaders, providing innovative solutions that combine 
                security, reliability, and user-friendly design.
              </p>

              {/* Key Points */}
              <div className="space-y-3">
                {[
                  "Military-grade security protocols",
                  "AI-powered biometric recognition",
                  "Scalable enterprise solutions",
                  "24/7 technical support"
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <FaCheckCircle className="text-primary-600 flex-shrink-0" />
                    <span className="text-secondary-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row gap-4">
              <NavLink to="/about-us">
                <button className="btn-primary group w-full sm:w-auto">
                  Learn More About Us
                  <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </NavLink>
              
              <NavLink to="/contact-us">
                <button className="btn-secondary w-full sm:w-auto">
                  Get Consultation
                </button>
              </NavLink>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className={`card-interactive text-center p-6 bg-white ${
                  isVisible ? 'animate-scaleIn' : 'opacity-0'
                }`}
                style={{ animationDelay: `${0.4 + index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-50 to-primary-100 rounded-2xl mb-4 shadow-soft">
                  <IconComponent className="text-2xl text-primary-600" />
                </div>
                <h4 className="text-xl font-bold text-secondary-900 mb-2">{feature.title}</h4>
                <p className="text-secondary-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Section */}
        <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 text-center ${
          isVisible ? 'animate-fadeIn' : 'opacity-0'
        }`} style={{ animationDelay: '0.8s' }}>
          {stats.map((stat, index) => (
            <div key={index} className="space-y-2">
              <div className="text-4xl lg:text-5xl font-bold text-gradient">
                {stat.number}
              </div>
              <div className="text-secondary-600 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
