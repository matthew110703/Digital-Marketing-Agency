import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Users, Award, Zap, Target, BarChart } from 'lucide-react';

const Home = () => {
  const features = [
    {
      icon: TrendingUp,
      title: "Growth-Focused Strategy",
      description: "Data-driven approaches that deliver measurable results and sustainable growth for your business."
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our certified professionals bring years of experience in digital marketing and cutting-edge strategies."
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Track record of success with over 500 satisfied clients and millions in generated revenue."
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Transform Your Business with 
              <span className="block text-yellow-300">Digital Marketing</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We're DigiBoost, a full-service digital marketing agency dedicated to accelerating your business growth through innovative strategies and proven methodologies. Our comprehensive approach combines cutting-edge technology with creative excellence to deliver exceptional results that exceed expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                Get Free Consultation
              </Link>
              <Link
                to="/services"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center"
              >
                Our Services <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose DigiBoost?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We don't just execute campaigns; we craft comprehensive digital experiences that resonate with your audience and drive meaningful engagement.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg inline-block mb-4">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Comprehensive Digital Solutions
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our integrated approach combines multiple digital marketing disciplines to create synergistic campaigns that maximize your return on investment. From search engine optimization and pay-per-click advertising to social media marketing and content creation, we provide end-to-end solutions tailored to your unique business objectives and market positioning.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Zap className="h-6 w-6 text-blue-600" />
                  <span className="font-semibold">SEO Optimization</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Target className="h-6 w-6 text-blue-600" />
                  <span className="font-semibold">PPC Campaigns</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-6 w-6 text-blue-600" />
                  <span className="font-semibold">Social Media</span>
                </div>
                <div className="flex items-center space-x-3">
                  <BarChart className="h-6 w-6 text-blue-600" />
                  <span className="font-semibold">Analytics</span>
                </div>
              </div>
              <Link
                to="/services"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 inline-block"
              >
                Explore All Services
              </Link>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-lg">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg"
                alt="Digital Marketing Team"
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
            Ready to Accelerate Your Growth?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Don't let your competitors gain the advantage. Partner with DigiBoost today and discover how our proven digital marketing strategies can transform your business performance and drive sustainable growth in today's competitive marketplace.
          </p>
          <Link
            to="/contact"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 inline-block"
          >
            Start Your Success Story
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;