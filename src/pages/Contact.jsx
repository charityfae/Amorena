import React, { useState, useEffect } from 'react';
import { FaPhone, FaEnvelope, FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Contact = () => {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: '',
    date: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const whatsappMessage = `Hello Amorena! I'd like to book:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nPreferred Date: ${formData.date}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/256754518183?text=${encodeURIComponent(whatsappMessage)}`, '_blank');
  };

  return (
    <div className="py-20 bg-gradient-to-br from-white to-secondary">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-16 font-serif" data-aos="fade-down">Contact Us / Book Now</h1>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8" data-aos="fade-right" data-aos-duration="1500">
            <div>
              <h2 className="text-3xl font-bold text-primary mb-6 font-serif">Get In Touch</h2>
              <p className="text-lg text-gray-600 mb-8">
                Ready to create something beautiful? Reach out to us and let's make your vision come to life.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105" data-aos="fade-up" data-aos-delay="100">
                <FaPhone className="text-primary animate-pulse" size={24} />
                <div>
                  <p className="font-semibold text-gray-800">Phone / WhatsApp</p>
                  <a href="tel:+256754518183" className="text-gray-600 hover:text-primary transition">+256 754 518 183</a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105" data-aos="fade-up" data-aos-delay="200">
                <FaEnvelope className="text-primary animate-pulse" size={24} />
                <div>
                  <p className="font-semibold text-gray-800">Email</p>
                  <a href="mailto:amorenaluxe@gmail.com" className="text-gray-600 hover:text-primary transition">amorenaluxe@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-white rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105" data-aos="fade-up" data-aos-delay="300">
                <FaWhatsapp className="text-primary animate-pulse" size={24} />
                <div>
                  <p className="font-semibold text-gray-800">WhatsApp</p>
                  <a href="https://wa.me/256754518183" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition">Chat with us</a>
                </div>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="400">
              <p className="font-semibold text-gray-800 mb-4">Follow Us</p>
              <div className="flex space-x-4">
                <a href="https://instagram.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-all duration-500 transform hover:scale-125 hover:rotate-12">
                  <FaInstagram size={32} />
                </a>
                <a href="https://facebook.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition-all duration-500 transform hover:scale-125 hover:rotate-12">
                  <FaFacebook size={32} />
                </a>
              </div>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-white p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700" data-aos="fade-left" data-aos-duration="1500">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 font-serif">Book Your Service</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div data-aos="fade-up" data-aos-delay="100">
                <label className="block text-gray-700 font-semibold mb-2">Name *</label>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300" />
              </div>

              <div data-aos="fade-up" data-aos-delay="150">
                <label className="block text-gray-700 font-semibold mb-2">Phone Number *</label>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300" />
              </div>

              <div data-aos="fade-up" data-aos-delay="200">
                <label className="block text-gray-700 font-semibold mb-2">Email *</label>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300" />
              </div>

              <div data-aos="fade-up" data-aos-delay="250">
                <label className="block text-gray-700 font-semibold mb-2">Service Interested In *</label>
                <select name="service" value={formData.service} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300">
                  <option value="">Select a service</option>
                  <option value="Hand Bouquet">Hand Bouquet</option>
                  <option value="Boxed/Tinned Bouquet">Boxed/Tinned Bouquet</option>
                  <option value="Luxury Picnic">Luxury Picnic</option>
                  <option value="Proposal Setup">Proposal Setup</option>
                  <option value="Anniversary">Anniversary</option>
                  <option value="Birthday Décor">Birthday Décor</option>
                  <option value="Bridal/Groom Shower">Bridal/Groom Shower</option>
                  <option value="Baby Shower">Baby Shower</option>
                  <option value="Other Event">Other Event</option>
                </select>
              </div>

              <div data-aos="fade-up" data-aos-delay="300">
                <label className="block text-gray-700 font-semibold mb-2">Preferred Date *</label>
                <input type="date" name="date" value={formData.date} onChange={handleChange} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300" />
              </div>

              <div data-aos="fade-up" data-aos-delay="350">
                <label className="block text-gray-700 font-semibold mb-2">Message</label>
                <textarea name="message" value={formData.message} onChange={handleChange} rows="4" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300"></textarea>
              </div>

              <button type="submit" className="w-full btn-primary" data-aos="zoom-in" data-aos-delay="400">Submit Booking</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
