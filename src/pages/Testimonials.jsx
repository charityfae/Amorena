import React, { useEffect } from 'react';
import { FaStar } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Testimonials = () => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  const testimonials = [
    {
      name: 'Janet M.',
      text: 'Amorena made my birthday picnic dreamy and magical.',
      rating: 5
    }
  ];

  return (
    <div className="py-20 bg-gradient-to-br from-secondary to-white">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-16 font-serif" data-aos="fade-down">Client Love</h1>

        <div className="max-w-4xl mx-auto space-y-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 transform hover:scale-105" data-aos="zoom-in" data-aos-duration="1500">
              <div className="flex mb-4" data-aos="fade-right" data-aos-delay="200">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-primary animate-pulse" size={24} style={{animationDelay: `${i * 0.1}s`}} />
                ))}
              </div>
              <p className="text-xl text-gray-700 italic mb-4" data-aos="fade-up" data-aos-delay="400">"{testimonial.text}"</p>
              <p className="text-lg font-semibold text-gray-800" data-aos="fade-left" data-aos-delay="600">— {testimonial.name}</p>
            </div>
          ))}

          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-8 rounded-lg shadow-xl text-center border-2 border-primary/20" data-aos="flip-up" data-aos-duration="1500">
            <p className="text-lg text-gray-600 mb-4 font-semibold">Have you experienced Amorena's magic?</p>
            <p className="text-gray-500">Share your story with us on social media @amorenaluxe</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
