import React from 'react';
import { Users, Award, Target, Lightbulb, Heart, Zap } from 'lucide-react';

const About = () => {
  const stats = [
    { number: "500+", label: "Happy Clients", icon: Users },
    { number: "1000+", label: "Projects Completed", icon: Target },
    { number: "50+", label: "Industry Awards", icon: Award },
    { number: "10+", label: "Years Experience", icon: Lightbulb }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Founder",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg",
      description: "Former Google executive with 15+ years in digital marketing"
    },
    {
      name: "Mike Chen",
      role: "Head of Strategy",
      image: "https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg",
      description: "Data scientist turned marketing strategist with proven results"
    },
    {
      name: "Emily Rodriguez",
      role: "Creative Director",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg",
      description: "Award-winning creative with expertise in brand storytelling"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About DigiBoost</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              We're more than just a digital marketing agency – we're your strategic partners in building a powerful online presence that drives real business results.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded in 2014, DigiBoost emerged from a simple yet powerful vision: to democratize digital marketing excellence and make sophisticated growth strategies accessible to businesses of all sizes. Our founders, seasoned professionals from Google, Facebook, and leading advertising agencies, recognized a significant gap in the market where small to medium-sized businesses struggled to compete with enterprise-level digital marketing capabilities.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                What started as a boutique consultancy has evolved into a comprehensive digital marketing powerhouse, serving over 500 clients across diverse industries. Our growth reflects our unwavering commitment to delivering exceptional results while maintaining the personal touch and agility that larger agencies often lose. Every campaign we launch, every strategy we develop, and every client relationship we nurture is built on the foundation of trust, transparency, and measurable outcomes.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Today, DigiBoost stands as a testament to the power of combining technical expertise with creative innovation. We've helped generate over $50 million in revenue for our clients, launched thousands of successful campaigns, and built lasting partnerships that span multiple years and various business growth phases.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-8 rounded-lg">
              <img
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
                alt="Our team at work"
                className="w-full h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Mission & Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in the transformative power of digital marketing when executed with precision, creativity, and genuine care for our clients' success.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg inline-block mb-4">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Results-Driven</h3>
              <p className="text-gray-600 leading-relaxed">
                Every strategy we implement is designed with clear, measurable objectives. We don't just aim for vanity metrics; we focus on driving real business growth, increased revenue, and sustainable competitive advantages for our clients.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg inline-block mb-4">
                <Lightbulb className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
              <p className="text-gray-600 leading-relaxed">
                The digital landscape evolves rapidly, and so do we. Our team continuously explores emerging technologies, platform updates, and industry trends to ensure our clients always benefit from cutting-edge marketing approaches.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg text-center">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg inline-block mb-4">
                <Heart className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Client-Centric</h3>
              <p className="text-gray-600 leading-relaxed">
                Your success is our success. We build long-term partnerships based on trust, communication, and shared goals. Every decision we make considers the unique needs, challenges, and opportunities of your specific business situation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Impact by Numbers</h2>
            <p className="text-xl text-gray-600">
              These achievements represent years of dedication and countless success stories
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const IconComponent = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg inline-block mb-4">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our Leadership Team</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Passionate experts who bring together decades of experience and innovative thinking
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 leading-relaxed">{member.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;