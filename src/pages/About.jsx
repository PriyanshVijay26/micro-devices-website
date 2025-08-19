import { useState, useEffect } from "react";
import { Navbar, Footer } from "../components";
import { FaShieldAlt, FaUsers, FaGlobeAsia, FaStar, FaHandshake, FaAward } from "react-icons/fa";
import { BiTargetLock } from "react-icons/bi";
import { RiTeamLine } from "react-icons/ri";
import img from "../assets/who_are_we.webp";
import Logo from "../assets/MicroID_Logo-Colour_Horizontal.jpg";

const About = () => {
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

  const stats = [
    { icon: FaUsers, label: "Satisfied Clients", value: "1000+", color: "text-blue-600" },
    { icon: FaGlobeAsia, label: "Pan India Presence", value: "28+", color: "text-green-600" },
    { icon: FaAward, label: "Years Experience", value: "15+", color: "text-purple-600" },
    { icon: FaHandshake, label: "Partner Networks", value: "50+", color: "text-orange-600" },
  ];

  const features = [
    {
      icon: FaShieldAlt,
      title: "Security Excellence",
      description: "Leading provider of biometric identification and tracking solutions across India",
      color: "text-red-600 bg-red-50"
    },
    {
      icon: BiTargetLock,
      title: "Specialized Solutions",
      description: "Largest suppliers of Iris and Fingerprint scanners for Aadhar, banking, and cybersecurity",
      color: "text-blue-600 bg-blue-50"
    },
    {
      icon: RiTeamLine,
      title: "Strategic Partnerships",
      description: "Strong alliances with industry experts and long-term relationships with customers",
      color: "text-green-600 bg-green-50"
    },
  ];

  return (
    <>
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-24 pb-12 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600/5 to-secondary-600/5"></div>
        <div className="relative max-w-7xl mx-auto px-6">
          <div 
            id="hero-content"
            data-animate
            className={`text-center transition-all duration-1000 ${
              isVisible['hero-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              About <span className="text-gradient">MicroID</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Leading the future of biometric identification and security solutions across India
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-full -translate-y-48 translate-x-48 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-accent-100 to-primary-100 rounded-full translate-y-32 -translate-x-32 opacity-50"></div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Logo/Image */}
          <div 
            id="about-image"
            data-animate
            className={`transition-all duration-1000 delay-200 ${
              isVisible['about-image'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
            }`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-600/20 to-secondary-600/20 rounded-2xl blur"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-xl">
                <img src={Logo} alt="MicroID Logo" className="w-full" />
              </div>
            </div>
          </div>

          {/* Content */}
          <div 
            id="about-content"
            data-animate
            className={`space-y-6 transition-all duration-1000 delay-400 ${
              isVisible['about-content'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <div className="space-y-6">
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong className="text-gray-900 font-semibold">
                  Micro<span className="text-primary-600">ID</span> Biometrics Pvt Ltd
                </strong> is a leading provider of identification and tracking solutions, serving a diverse Pan India customer base across various segments of the security industry.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                With our headquarters strategically located in New Delhi and dedicated channel partners across West and South India, we ensure comprehensive coverage and support nationwide.
              </p>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                We have established a rich history of successful partnerships with overseas suppliers and manufacturers, serving as their preferred Pan India distributor while maintaining long-term relationships with our esteemed customers.
              </p>
              
              <div className="bg-gradient-to-r from-primary-50 to-secondary-50 border-l-4 border-primary-600 p-6 rounded-r-lg">
                <p className="text-lg text-gray-800 font-medium">
                  As one of the largest suppliers of Iris and Fingerprint scanners for Aadhar enrollment, banking, and cybersecurity applications, we continue to lead the industry.
                </p>
              </div>
              
              <p className="text-lg text-gray-700 leading-relaxed">
                MicroID maintains strategic alliances with industry experts, consistently developing market intelligence and evolving from an emerging company to a recognized leader in our focused business areas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div 
            id="features-header"
            data-animate
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible['features-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-gradient">MicroID</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover what makes us the preferred partner for biometric solutions across India
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {features.map((feature, index) => (
              <div 
                key={index}
                id={`feature-${index}`}
                data-animate
                className={`card-interactive transition-all duration-1000 ${
                  isVisible[`feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${600 + index * 200}ms` }}
              >
                <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4 leading-tight">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed text-base line-height-loose">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div 
            id="stats-header"
            data-animate
            className={`text-center mb-16 transition-all duration-1000 ${
              isVisible['stats-header'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-gradient">Impact</span>
            </h2>
            <p className="text-xl text-gray-600">Numbers that speak for our success</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index}
                id={`stat-${index}`}
                data-animate
                className={`text-center group transition-all duration-1000 ${
                  isVisible[`stat-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${800 + index * 150}ms` }}
              >
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-lg mb-4 group-hover:shadow-xl transition-shadow duration-300">
                  <stat.icon className={`w-10 h-10 ${stat.color}`} />
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
