import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const floralServices = [
    'Hand Bouquets',
    'Boxed & Tinned Bouquets',
    'Home & Office Floral Styling',
    'Custom Orders'
  ];

  const eventServices = [
    'Luxury Picnics',
    'Proposals',
    'Anniversaries',
    'Birthday Décor',
    'Bridal & Groom Showers',
    'Gender Reveals',
    'Baby Showers',
    'Other Events'
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-16 font-serif" data-aos="fade-down">Our Services</h1>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Floral Arrangements */}
          <div className="bg-gradient-to-br from-white to-secondary p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 transform hover:scale-105" data-aos="fade-right" data-aos-duration="1500">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Floral Arrangements</h2>
            <ul className="space-y-4">
              {floralServices.map((service, index) => (
                <li key={service} className="flex items-center text-lg text-gray-700 transform transition-all duration-500 hover:translate-x-4" data-aos="fade-left" data-aos-delay={index * 100}>
                  <span className="w-3 h-3 bg-primary rounded-full mr-4 animate-pulse"></span>
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Event Styling */}
          <div className="bg-gradient-to-br from-white to-secondary p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 transform hover:scale-105" data-aos="fade-left" data-aos-duration="1500">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Event Styling</h2>
            <ul className="space-y-4">
              {eventServices.map((service, index) => (
                <li key={service} className="flex items-center text-lg text-gray-700 transform transition-all duration-500 hover:translate-x-4" data-aos="fade-right" data-aos-delay={index * 100}>
                  <span className="w-3 h-3 bg-primary rounded-full mr-4 animate-pulse"></span>
                  {service}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="text-center mt-12" data-aos="zoom-in" data-aos-delay="300">
          <Link to="/contact" className="btn-primary">Book Your Service</Link>
        </div>
      </div>
    </div>
  );
};

export default Services;
