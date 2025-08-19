import { useState, useEffect } from "react";
import category_1 from "../assets/category_1.jpg";
import category_2 from "../assets/category_2.jpg";
import category_3 from "../assets/category_4.jpg";
import { FaArrowRight, FaShieldAlt, FaSatellite, FaVideo } from "react-icons/fa";

const categories = [
  { 
    id: 1, 
    title: "Biometric Security", 
    img: category_1,
    description: "Advanced fingerprint and facial recognition systems for maximum security",
    icon: FaShieldAlt,
    color: "from-primary-600 to-primary-700",
    bgGradient: "from-primary-50 to-primary-100"
  },
  { 
    id: 2, 
    title: "GPS Tracking", 
    img: category_2,
    description: "Precision GPS receivers for accurate location tracking and navigation",
    icon: FaSatellite,
    color: "from-accent-600 to-accent-700",
    bgGradient: "from-accent-50 to-accent-100"
  },
  { 
    id: 3, 
    title: "Surveillance Systems", 
    img: category_3,
    description: "High-definition web cameras and monitoring solutions",
    icon: FaVideo,
    color: "from-blue-600 to-blue-700",
    bgGradient: "from-blue-50 to-blue-100"
  },
];

const CategoryInHome = () => {
  const [visibleItems, setVisibleItems] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setVisibleItems(prev => [...new Set([...prev, index])]);
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.category-card');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="section-padding bg-gradient-secondary relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary-200 rounded-full blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent-200 rounded-full blur-3xl opacity-30"></div>
      </div>

      <div className="container-custom relative">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16 animate-slideDown">
          <div className="inline-flex items-center px-4 py-2 bg-primary-50 border border-primary-200 rounded-full mb-6">
            <span className="text-sm font-semibold text-primary-700">Our Products</span>
          </div>
          
          <h2 className="text-heading mb-6">
            Advanced Technology
            <span className="block text-gradient">Product Categories</span>
          </h2>
          
          <p className="text-subheading max-w-2xl mx-auto">
            Discover our comprehensive range of cutting-edge biometric and security solutions, 
            designed to meet the evolving needs of modern businesses.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {categories.map((category, index) => {
            const IconComponent = category.icon;
            const isVisible = visibleItems.includes(index);
            
            return (
              <div
                key={category.id}
                data-index={index}
                className={`category-card group relative ${
                  isVisible ? 'animate-slideUp' : 'opacity-0'
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Main Card */}
                <div className="card-interactive h-full bg-white p-8 border border-secondary-100 hover:border-primary-200">
                  {/* Card Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`p-4 rounded-2xl bg-gradient-to-br ${category.bgGradient} shadow-soft`}>
                      <IconComponent className={`text-2xl bg-gradient-to-r ${category.color} bg-clip-text text-transparent`} />
                    </div>
                    
                    <div className="opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                      <div className="p-3 rounded-full bg-primary-50 text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300">
                        <FaArrowRight className="text-sm" />
                      </div>
                    </div>
                  </div>

                  {/* Image Container */}
                  <div className="relative mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-secondary-50 to-white">
                    <div className="aspect-w-16 aspect-h-12 relative">
                      <img
                        src={category.img}
                        alt={category.title}
                        className="w-full h-64 object-cover transition-all duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    
                    {/* Floating Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-secondary-700 shadow-soft">
                      Advanced
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-secondary-900 group-hover:text-primary-600 transition-colors duration-300">
                      {category.title}
                    </h3>
                    
                    <p className="text-secondary-600 leading-relaxed">
                      {category.description}
                    </p>
                  </div>

                  {/* Action Button */}
                  <div className="mt-6 pt-6 border-t border-secondary-100">
                    <button className="w-full btn-ghost justify-center group-hover:bg-primary-50 group-hover:text-primary-600">
                      <span>Learn More</span>
                      <FaArrowRight className="ml-2 text-sm group-hover:translate-x-1 transition-transform duration-200" />
                    </button>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${category.color} opacity-10 blur-xl`}></div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4">
            <button className="btn-primary">
              View All Products
            </button>
            <button className="btn-secondary">
              Get Consultation
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Decorative Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg className="w-full h-16 fill-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M0,60 C200,100 400,20 600,60 C800,100 1000,20 1200,60 L1200,120 L0,120 Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default CategoryInHome;
