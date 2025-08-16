import React from 'react';
import { ExternalLink, TrendingUp, Users, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Portfolio = () => {
  const projects = [
    {
      title: "TechStart Solutions",
      category: "SaaS Company",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg",
      description: "Complete digital transformation for a B2B SaaS platform specializing in project management tools.",
      results: {
        traffic: "+450%",
        leads: "+320%",
        revenue: "+280%"
      },
      services: ["SEO", "PPC", "Content Marketing", "Email Marketing"],
      testimonial: "DigiBoost transformed our online presence completely. Our qualified leads increased by 320% in just 6 months.",
      clientName: "Jennifer Smith, CMO"
    },
    {
      title: "EcoLiving Retail",
      category: "E-commerce",
      image: "https://images.pexels.com/photos/3184317/pexels-photo-3184317.jpeg",
      description: "Multi-channel marketing campaign for sustainable home products retailer targeting eco-conscious consumers.",
      results: {
        traffic: "+380%",
        leads: "+290%",
        revenue: "+340%"
      },
      services: ["Social Media", "PPC", "SEO", "Influencer Marketing"],
      testimonial: "The team's understanding of our eco-conscious audience was remarkable. Sales increased by 340% year-over-year.",
      clientName: "Michael Chen, Founder"
    },
    {
      title: "HealthFirst Clinic",
      category: "Healthcare",
      image: "https://images.pexels.com/photos/3184298/pexels-photo-3184298.jpeg",
      description: "Local SEO and reputation management for a multi-location healthcare practice.",
      results: {
        traffic: "+220%",
        leads: "+180%",
        revenue: "+160%"
      },
      services: ["Local SEO", "Reputation Management", "PPC", "Social Media"],
      testimonial: "Our patient acquisition costs decreased by 40% while appointment bookings tripled.",
      clientName: "Dr. Sarah Williams, Practice Owner"
    },
    {
      title: "TravelWise Adventures",
      category: "Travel & Tourism",
      image: "https://images.pexels.com/photos/3184340/pexels-photo-3184340.jpeg",
      description: "Seasonal campaign strategy for adventure travel company focusing on experiential marketing.",
      results: {
        traffic: "+520%",
        leads: "+410%",
        revenue: "+380%"
      },
      services: ["Content Marketing", "Social Media", "PPC", "Email Marketing"],
      testimonial: "DigiBoost helped us reach adventure seekers globally. Our bookings increased by 380% during peak season.",
      clientName: "Robert Taylor, Marketing Director"
    },
    {
      title: "FinanceGrow Consulting",
      category: "Financial Services",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg",
      description: "Lead generation and thought leadership campaign for financial advisory firm.",
      results: {
        traffic: "+310%",
        leads: "+250%",
        revenue: "+220%"
      },
      services: ["Content Marketing", "LinkedIn Marketing", "SEO", "Email Marketing"],
      testimonial: "The thought leadership strategy positioned us as industry experts. High-value client acquisitions increased significantly.",
      clientName: "Amanda Rodriguez, Partner"
    },
    {
      title: "FoodieHub Platform",
      category: "Food Tech",
      image: "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg",
      description: "User acquisition and engagement strategy for food delivery and restaurant discovery app.",
      results: {
        traffic: "+480%",
        leads: "+360%",
        revenue: "+300%"
      },
      services: ["App Store Optimization", "Social Media", "Influencer Marketing", "PPC"],
      testimonial: "User engagement increased by 300% and our app downloads grew exponentially thanks to their strategic approach.",
      clientName: "David Park, CEO"
    }
  ];

  const achievements = [
    {
      icon: TrendingUp,
      number: "$50M+",
      label: "Revenue Generated",
      description: "Total revenue generated for clients across all campaigns"
    },
    {
      icon: Users,
      number: "2M+",
      label: "Leads Generated",
      description: "Qualified leads delivered through various marketing channels"
    },
    {
      icon: Award,
      number: "95%",
      label: "Client Retention",
      description: "Clients who continue working with us year after year"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Portfolio</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Discover how we've helped businesses across various industries achieve remarkable growth through strategic digital marketing campaigns and innovative solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Track Record of Success
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Numbers that showcase our commitment to delivering exceptional results for every client partnership
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => {
              const IconComponent = achievement.icon;
              return (
                <div key={index} className="bg-white p-8 rounded-lg shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-3 rounded-lg inline-block mb-4">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{achievement.number}</div>
                  <div className="text-xl font-semibold text-gray-900 mb-2">{achievement.label}</div>
                  <p className="text-gray-600">{achievement.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Case Studies
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from real businesses. Each case study represents a unique challenge solved through strategic thinking and flawless execution.
            </p>
          </div>
          
          <div className="space-y-12">
            {projects.map((project, index) => (
              <div key={index} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 p-4 rounded-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-64 object-cover rounded-lg shadow-lg"
                    />
                  </div>
                </div>
                
                <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                  <div className="mb-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{project.title}</h3>
                  <p className="text-lg text-gray-600 mb-6 leading-relaxed">{project.description}</p>
                  
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">{project.results.traffic}</div>
                      <div className="text-sm text-gray-600">Organic Traffic</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">{project.results.leads}</div>
                      <div className="text-sm text-gray-600">Lead Generation</div>
                    </div>
                    <div className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-purple-600">{project.results.revenue}</div>
                      <div className="text-sm text-gray-600">Revenue Growth</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-2">Services Provided:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.services.map((service, serviceIndex) => (
                        <span key={serviceIndex} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-sm">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <blockquote className="border-l-4 border-blue-600 pl-4 mb-4">
                    <p className="text-gray-700 italic mb-2">"{project.testimonial}"</p>
                    <footer className="text-sm text-gray-600">— {project.clientName}</footer>
                  </blockquote>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Become Our Next Success Story?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join the ranks of successful businesses who have transformed their digital presence and achieved remarkable growth with DigiBoost. Let's create your success story together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center"
            >
              Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/services"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 inline-flex items-center justify-center"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;