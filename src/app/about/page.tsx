"use client";

import { Truck, Shield, Headphones, Award, MapPin, Users, Heart, ArrowRight, TrendingUp, CheckCircle, Globe, Zap, Star } from "lucide-react";
import { useState, useEffect } from "react";

const AboutPage = () => {
  const [activeTab, setActiveTab] = useState("mission");
  
  const [counters, setCounters] = useState({
    customers: 0,
    products: 0,
    cities: 0,
    rating: 0
  });

  useEffect(() => {
    const animateCounters = () => {
      const targets = {
        customers: 5000,
        products: 500,
        cities: 25,
        rating: 4.8
      };
      
      const duration = 2000;
      const steps = 60;
      const increment = {
        customers: targets.customers / steps,
        products: targets.products / steps,
        cities: targets.cities / steps,
        rating: targets.rating / steps
      };
      
      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        setCounters({
          customers: Math.min(Math.floor(increment.customers * currentStep), targets.customers),
          products: Math.min(Math.floor(increment.products * currentStep), targets.products),
          cities: Math.min(Math.floor(increment.cities * currentStep), targets.cities),
          rating: Math.min((increment.rating * currentStep), targets.rating)
        });
        
        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, duration / steps);
      
      return () => clearInterval(timer);
    };
    
    animateCounters();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Professional Hero Banner */}
      <div className="relative h-96 bg-gradient-to-r from-blue-900 via-blue-700 to-indigo-800 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/discover.png" alt="Background" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="text-white">
                <div className="flex items-center gap-3 mb-6">
                  <img src="/logo.png" alt="Bibek Store Logo" className="h-12 w-auto" />
                  <div className="h-px bg-white/30 w-20"></div>
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                  About <span className="text-yellow-400">Bibek Store</span>
                </h1>
                <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl">
                  Nepal's premier e-commerce platform delivering quality products and exceptional service since 2024
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a 
                    href="/products" 
                    className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2"
                  >
                    Explore Products <ArrowRight className="w-5 h-5" />
                  </a>
                  <a 
                    href="/contact" 
                    className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all inline-flex items-center justify-center"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl opacity-20 blur-xl"></div>
                  <img src="/product.png" alt="Featured Products" className="relative rounded-2xl shadow-2xl w-full h-auto" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional About Content */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Who We Are</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transforming Nepal's e-commerce landscape with innovation, trust, and customer-centric solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">Founded with Passion</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Established in 2026, Bibek Store began as a vision to revolutionize online shopping in Nepal, 
                    combining cutting-edge technology with traditional values of trust and reliability.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">Quality Assurance</h3>
                  <p className="text-gray-600 leading-relaxed">
                    We partner directly with trusted brands and local sellers to ensure 100% authentic products 
                    at competitive prices, backed by our quality guarantee.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-gray-900">Customer First</h3>
                  <p className="text-gray-600 leading-relaxed">
                    With over 10,000 satisfied customers across 50+ cities, we're committed to delivering 
                    excellence in every aspect of your shopping journey.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl transform rotate-3"></div>
              <div className="relative bg-white rounded-2xl shadow-xl p-8">
                <img src="/woman.png" alt="Happy Customer" className="w-full h-auto rounded-lg mb-6" />
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600 mb-1">10K+</div>
                    <div className="text-sm text-gray-600">Happy Customers</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600 mb-1">500+</div>
                    <div className="text-sm text-gray-600">Products</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-3xl font-bold text-purple-600 mb-1">50+</div>
                    <div className="text-sm text-gray-600">Cities</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-3xl font-bold text-orange-600 mb-1">4.8★</div>
                    <div className="text-sm text-gray-600">Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modern Headphone Banner */}
      <div className="py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/modern-headphone-brand-product-instagram-post-template_621344-56.avif" alt="Modern Headphones" className="w-full h-full object-cover opacity-20" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <Headphones className="w-5 h-5 text-yellow-400" />
                <span className="text-white text-sm font-medium">Premium Audio Collection</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Discover <span className="text-yellow-400">Premium Sound</span>
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Experience crystal-clear audio with our curated collection of modern headphones. 
                From wireless earbuds to professional studio monitors, we have everything for audiophiles.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">50+</div>
                  <div className="text-white/80 text-sm">Audio Brands</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
                  <div className="text-3xl font-bold text-yellow-400 mb-1">100%</div>
                  <div className="text-white/80 text-sm">Authentic Products</div>
                </div>
              </div>
              <a 
                href="/products" 
                className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2"
              >
                Explore Audio Collection <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-3xl opacity-30 blur-2xl"></div>
                <img src="/modern-headphone-brand-product-instagram-post-template_621344-56.avif" alt="Modern Headphones" className="relative rounded-3xl shadow-2xl w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Features Section */}
      <div className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose Bibek Store?</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-yellow-400 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Experience the difference with our customer-centric approach and commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Fast Delivery</h3>
              <p className="text-gray-600 leading-relaxed">Quick delivery across Nepal within 2-5 business days with real-time tracking</p>
            </div>
            
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Secure Payment</h3>
              <p className="text-gray-600 leading-relaxed">100% secure payment options with cash on delivery available nationwide</p>
            </div>
            
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Headphones className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">24/7 Support</h3>
              <p className="text-gray-600 leading-relaxed">Round-the-clock customer support for all your shopping needs</p>
            </div>
            
            <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-orange-600 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Quality Products</h3>
              <p className="text-gray-600 leading-relaxed">100% authentic products from trusted brands with quality guarantee</p>
            </div>
          </div>
        </div>
      </div>

      {/* Mission & Vision Banner */}
      <div className="py-20 bg-gradient-to-r from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-blue-400 rounded-full blur-3xl"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Purpose</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mb-6"></div>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-10 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mb-6">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white">Our Mission</h3>
              <p className="text-white/80 leading-relaxed text-lg">
                To provide Nepali customers with access to quality products at affordable prices, 
                backed by exceptional service and a seamless shopping experience that builds lasting relationships.
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-10 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-white">Our Vision</h3>
              <p className="text-white/80 leading-relaxed text-lg">
                To become Nepal's most trusted e-commerce platform, known for quality, reliability, 
                innovation and unwavering commitment to customer satisfaction.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Professional CTA Section */}
      <div className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="/category.png" alt="Background" className="w-full h-full object-cover opacity-10" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Experience Excellence?</h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Join thousands of satisfied customers who trust Bibek Store for quality products and exceptional service
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="/products" 
              className="bg-yellow-400 text-gray-900 px-10 py-4 rounded-lg font-semibold hover:bg-yellow-300 transition-all transform hover:scale-105 inline-flex items-center justify-center gap-2 text-lg"
            >
              Start Shopping <ArrowRight className="w-6 h-6" />
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-10 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all inline-flex items-center justify-center text-lg"
            >
              Contact Our Team
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
