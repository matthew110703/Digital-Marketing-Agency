import React from 'react';
import { Search, Target, Users, Mail, BarChart, Zap, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "Search Engine Optimization (SEO)",
      description: "Comprehensive SEO strategies that improve your organic search rankings and drive qualified traffic.",
      features: ["Keyword Research & Strategy", "Technical SEO Audits", "Content Optimization", "Link Building", "Local SEO", "SEO Analytics & Reporting"],
      price: "Starting at $1,500/month"
    },
    {
      icon: Target,
      title: "Pay-Per-Click (PPC) Advertising",
      description: "Strategic PPC campaigns across Google Ads, Bing, and social platforms for immediate results.",
      features: ["Google Ads Management", "Bing Ads Campaigns", "Display Advertising", "Remarketing Campaigns", "Landing Page Optimization", "Conversion Tracking"],
      price: "Starting at $2,000/month"
    },
    {
      icon: Users,
      title: "Social Media Marketing",
      description: "Engaging social media strategies that build communities and drive brand awareness.",
      features: ["Content Strategy & Creation", "Community Management", "Social Media Advertising", "Influencer Partnerships", "Social Analytics", "Brand Monitoring"],
      price: "Starting at $1,200/month"
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Personalized email campaigns that nurture leads and drive customer retention.",
      features: ["Email Strategy Development", "List Building & Segmentation", "Automated Workflows", "A/B Testing", "Performance Analytics", "CRM Integration"],
      price: "Starting at $800/month"
    },
    {
      icon: BarChart,
      title: "Web Analytics & Reporting",
      description: "Comprehensive analytics setup and reporting to measure and optimize your digital performance.",
      features: ["Google Analytics Setup", "Custom Dashboard Creation", "Conversion Tracking", "Performance Reporting", "Data Analysis", "ROI Measurement"],
      price: "Starting at $600/month"
    },
    {
      icon: Zap,
      title: "Marketing Automation",
      description: "Streamlined marketing processes that scale your efforts and improve efficiency.",
      features: ["Workflow Automation", "Lead Scoring", "Customer Journey Mapping", "Behavioral Triggers", "Integration Setup", "Performance Optimization"],
      price: "Starting at $1,000/month"
    }
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Analysis",
      description: "We conduct comprehensive audits of your current digital presence, analyze competitors, and identify opportunities for growth."
    },
    {
      step: "02",
      title: "Strategy Development",
      description: "Based on our findings, we create customized strategies aligned with your business goals and target audience."
    },
    {
      step: "03",
      title: "Implementation",
      description: "Our expert team executes the strategy with precision, using best practices and cutting-edge tools."
    },
    {
      step: "04",
      title: "Monitoring & Optimization",
      description: "We continuously monitor performance, make data-driven adjustments, and optimize for maximum ROI."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Comprehensive digital marketing solutions designed to accelerate your business growth and maximize your online potential through proven strategies and innovative approaches.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Complete Digital Marketing Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From strategy development to execution and optimization, we provide end-to-end digital marketing services that deliver measurable results and sustainable growth for your business.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div key={index} className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 overflow-hidden">
                  <div className="p-8">
                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg inline-block mb-4">
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-4 leading-relaxed">{service.description}</p>
                    
                    <div className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <div className="border-t pt-4">
                      <p className="text-blue-600 font-semibold mb-3">{service.price}</p>
                      <Link
                        to="/contact"
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-flex items-center justify-center"
                      >
                        Get Started <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We follow a systematic approach that ensures consistent results and transparent communication throughout every project phase.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="text-center">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white w-16 h-16 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why Choose DigiBoost for Your Digital Marketing?
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                With over 10 years of experience and a track record of delivering exceptional results, we combine industry expertise with innovative approaches to help businesses thrive in the digital landscape. Our team of certified professionals stays ahead of industry trends and algorithm changes to ensure your campaigns remain effective and competitive.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Certified Experts</h4>
                    <p className="text-gray-600">Google Ads, Facebook Blueprint, and HubSpot certified professionals</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Transparent Reporting</h4>
                    <p className="text-gray-600">Monthly reports with clear metrics and actionable insights</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Custom Solutions</h4>
                    <p className="text-gray-600">Tailored strategies that align with your unique business goals</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Dedicated Support</h4>
                    <p className="text-gray-600">Direct access to your account manager and regular strategy calls</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-lg">
              <img
                src="https://images.pexels.com/photos/3184433/pexels-photo-3184433.jpeg"
                alt="Digital marketing strategy session"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Digital Presence?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Let's discuss how our comprehensive digital marketing services can help you achieve your business goals and drive sustainable growth in today's competitive marketplace.
          </p>
          <Link
            to="/contact"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            Schedule Your Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;