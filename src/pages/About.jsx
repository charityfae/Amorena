import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import flower2 from '../assets/images/flower2.jpeg';

const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1200 });
  }, []);

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-center text-gray-800 mb-12 font-serif" data-aos="fade-down">About Amorena</h1>
          
          <div className="mb-12" data-aos="zoom-in" data-aos-duration="1500">
            <img src={flower2} alt="Amorena Florals" className="w-full h-96 object-cover rounded-lg shadow-2xl hover:shadow-primary/50 transition-all duration-700 hover:scale-105" />
          </div>

          <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
            <p data-aos="fade-up">
              Welcome to Amorena, where luxury meets love in every bloom and celebration. Founded with a passion 
              for beautiful moments and heartfelt memories, we specialize in exquisite floral arrangements and 
              intimate event setups that turn simple days into unforgettable occasions.
            </p>

            <div className="bg-gradient-to-br from-secondary to-primary/20 p-8 rounded-lg shadow-xl" data-aos="flip-up" data-aos-duration="1500">
              <h2 className="text-3xl font-bold text-gray-800 mb-4 font-serif">Our Promise</h2>
              <p className="text-xl italic text-gray-700">
                "To craft beautiful, heartwarming experiences for every client — one petal, one smile, 
                and one memory at a time."
              </p>
            </div>

            <p data-aos="fade-up" data-aos-delay="200">
              Whether you're celebrating love, welcoming new life, or marking a milestone, Amorena brings 
              elegance, creativity, and attention to detail to every project. Our team is dedicated to 
              understanding your vision and bringing it to life with the finest flowers and thoughtful design.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
