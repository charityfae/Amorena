import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Pricing = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  return (
    <div className="py-20 bg-gradient-to-br from-gray-50 to-secondary">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-16 font-serif" data-aos="fade-down">Price List</h1>

        <div className="max-w-5xl mx-auto space-y-12">
          {/* Hand Bouquets */}
          <div className="bg-white p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 transform hover:scale-105" data-aos="flip-left">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Hand Bouquets</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-right" data-aos-delay="100">
                <span className="text-lg font-semibold">Petite Bloom (Small)</span>
                <span className="text-lg text-gray-600">Contact for pricing</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-right" data-aos-delay="200">
                <span className="text-lg font-semibold">Lush Love (Medium)</span>
                <span className="text-lg text-gray-600">Contact for pricing</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-right" data-aos-delay="300">
                <span className="text-lg font-semibold">Amorena Luxe (Large)</span>
                <span className="text-lg text-gray-600">Contact for pricing</span>
              </div>
            </div>
          </div>

          {/* Boxed/Tinned Bouquets */}
          <div className="bg-white p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 transform hover:scale-105" data-aos="flip-right">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Boxed / Tinned Bouquets</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-left" data-aos-delay="100">
                <span className="text-lg font-semibold">Bloom Box – Darling (Small)</span>
                <span className="text-lg text-gray-600">Contact for pricing</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-left" data-aos-delay="200">
                <span className="text-lg font-semibold">Amorena Tin – Classic (Medium)</span>
                <span className="text-lg text-gray-600">Contact for pricing</span>
              </div>
              <div className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-left" data-aos-delay="300">
                <span className="text-lg font-semibold">Rosé Romance Box – Grande (Large)</span>
                <span className="text-lg text-gray-600">Contact for pricing</span>
              </div>
            </div>
          </div>

          {/* Event Styling */}
          <div className="bg-white p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 transform hover:scale-105" data-aos="flip-left">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Event Styling (Starting From)</h2>
            <div className="space-y-4">
              {['Luxury Picnic Setup', 'Proposal Setups', 'Anniversary Dinners', 'Birthday Décor Packages', 'Bridal/Groom Shower', 'Baby Shower Setup'].map((item, index) => (
                <div key={item} className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-up" data-aos-delay={index * 100}>
                  <span className="text-lg font-semibold">{item}</span>
                  <span className="text-lg text-gray-600">Contact for pricing</span>
                </div>
              ))}
            </div>
          </div>

          {/* Add-Ons */}
          <div className="bg-white p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 transform hover:scale-105" data-aos="flip-right">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Add-Ons</h2>
            <div className="space-y-4">
              {['Custom Candles', 'Helium Balloons', 'Floral Backdrop', 'Personalized Cards'].map((item, index) => (
                <div key={item} className="flex justify-between items-center border-b pb-3 hover:bg-secondary/30 transition-all duration-300 px-2 rounded" data-aos="fade-down" data-aos-delay={index * 100}>
                  <span className="text-lg font-semibold">{item}</span>
                  <span className="text-lg text-gray-600">Contact for pricing</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-12" data-aos="zoom-in" data-aos-delay="300">
          <Link to="/contact" className="btn-primary">Request a Custom Quote</Link>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
