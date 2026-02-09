import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Gallery = () => {
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  useEffect(() => {
    AOS.refresh();
  }, [filter]);

  const images = [
    ...Array.from({ length: 24 }, (_, i) => ({ src: require(`../assets/images/flower${i + 1}.jpeg`), category: 'flowers' })),
    ...Array.from({ length: 16 }, (_, i) => ({ src: require(`../assets/images/setup${i + 1}.jpeg`), category: 'setups' }))
  ];

  const filteredImages = filter === 'all' ? images : images.filter(img => img.category === filter);

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <h1 className="text-5xl font-bold text-center text-gray-800 mb-12 font-serif" data-aos="fade-down">Gallery</h1>

        <div className="flex justify-center space-x-4 mb-12 flex-wrap gap-4" data-aos="fade-up">
          <button onClick={() => setFilter('all')} className={`px-6 py-2 rounded-full font-semibold transition-all duration-500 transform hover:scale-110 ${filter === 'all' ? 'bg-primary text-white shadow-xl scale-110' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            All
          </button>
          <button onClick={() => setFilter('flowers')} className={`px-6 py-2 rounded-full font-semibold transition-all duration-500 transform hover:scale-110 ${filter === 'flowers' ? 'bg-primary text-white shadow-xl scale-110' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Bouquets & Flowers
          </button>
          <button onClick={() => setFilter('setups')} className={`px-6 py-2 rounded-full font-semibold transition-all duration-500 transform hover:scale-110 ${filter === 'setups' ? 'bg-primary text-white shadow-xl scale-110' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            Event Setups
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div 
              key={index} 
              className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-2 hover:rotate-1"
              data-aos="zoom-in"
              data-aos-delay={index * 50}
            >
              <img src={image.src} alt={`Gallery ${index + 1}`} className="w-full h-64 object-cover hover:scale-125 transition-transform duration-700" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
