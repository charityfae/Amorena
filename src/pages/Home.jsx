import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';
import flower1 from '../assets/images/flower1.jpeg';
import setup1 from '../assets/images/setup1.jpeg';
import heroVideo from '../assets/images/hero.mp4';

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1200, once: false });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover">
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-10 text-center text-white px-4"
        >
          <motion.h1 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-5xl md:text-7xl font-bold mb-4 font-serif drop-shadow-2xl"
          >
            Where Luxury Meets Love
          </motion.h1>
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-xl md:text-2xl mb-8 drop-shadow-lg"
          >
            Creating unforgettable moments wrapped in petals and passion
          </motion.p>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col md:flex-row gap-4 justify-center"
          >
            <Link to="/contact" className="btn-primary">Order a Bouquet</Link>
            <Link to="/services" className="btn-secondary">Plan an Event</Link>
            <Link to="/contact" className="btn-secondary">Request a Quote</Link>
          </motion.div>
        </motion.div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
            <h2 className="text-4xl font-bold text-gray-800 mb-6 font-serif" data-aos="zoom-in">About Amorena</h2>
            <p className="text-lg text-gray-600 leading-relaxed" data-aos="fade-up" data-aos-delay="200">
              At Amorena, we believe every moment deserves to bloom. From breathtaking floral arrangements 
              to enchanting intimate events, we create memories wrapped in petals and passion.
            </p>
            <Link to="/about" className="inline-block mt-8 text-primary font-semibold hover:text-accent transition text-lg" data-aos="fade-up" data-aos-delay="400">
              Learn More About Us →
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Services */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12 font-serif" data-aos="fade-down">Our Services</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {['Bouquets', 'Boxed Florals', 'Picnics', 'Proposals', 'Baby Showers', 'Events'].map((service, index) => (
              <Link 
                key={service}
                to="/services" 
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-2xl transition-all duration-500 text-center transform hover:scale-110 hover:-rotate-2"
                data-aos="flip-up"
                data-aos-delay={index * 100}
              >
                <p className="font-semibold text-gray-800">{service}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Images */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="overflow-hidden rounded-lg shadow-2xl" data-aos="fade-right" data-aos-duration="1500">
              <img src={flower1} alt="Floral Arrangement" className="w-full h-96 object-cover hover:scale-125 transition-transform duration-700" />
            </div>
            <div className="overflow-hidden rounded-lg shadow-2xl" data-aos="fade-left" data-aos-duration="1500">
              <img src={setup1} alt="Event Setup" className="w-full h-96 object-cover hover:scale-125 transition-transform duration-700" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-primary via-accent to-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10" data-aos="zoom-in">
          <h2 className="text-4xl font-bold mb-6 font-serif" data-aos="fade-down">Turn your next moment into a memory</h2>
          <p className="text-xl mb-8" data-aos="fade-up">Book with Amorena today</p>
          <Link to="/contact" className="btn-secondary" data-aos="zoom-in" data-aos-delay="300">Book Now</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
