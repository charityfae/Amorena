import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaTiktok, FaBars, FaTimes } from 'react-icons/fa';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="text-3xl font-bold text-primary">Amorena</Link>
          
          <nav className="hidden md:flex space-x-8 items-center">
            <Link to="/" className="text-gray-700 hover:text-primary transition">Home</Link>
            <Link to="/about" className="text-gray-700 hover:text-primary transition">About Us</Link>
            <Link to="/services" className="text-gray-700 hover:text-primary transition">Our Services</Link>
            <Link to="/gallery" className="text-gray-700 hover:text-primary transition">Gallery</Link>
            <Link to="/pricing" className="text-gray-700 hover:text-primary transition">Price List</Link>
            <Link to="/testimonials" className="text-gray-700 hover:text-primary transition">Client Love</Link>
            <Link to="/contact" className="text-gray-700 hover:text-primary transition">Contact Us</Link>
            <Link to="/contact" className="btn-primary">Book Now</Link>
          </nav>

          <div className="hidden md:flex space-x-4">
            <a href="https://instagram.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition">
              <FaInstagram size={20} />
            </a>
            <a href="https://facebook.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition">
              <FaFacebook size={20} />
            </a>
            <a href="https://tiktok.com/@amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition">
              <FaTiktok size={20} />
            </a>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>

        {isOpen && (
          <nav className="md:hidden pb-4 space-y-3">
            <Link to="/" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition">About Us</Link>
            <Link to="/services" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition">Our Services</Link>
            <Link to="/gallery" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition">Gallery</Link>
            <Link to="/pricing" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition">Price List</Link>
            <Link to="/testimonials" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition">Client Love</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block text-gray-700 hover:text-primary transition">Contact Us</Link>
            <div className="flex space-x-4 pt-3">
              <a href="https://instagram.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition">
                <FaInstagram size={20} />
              </a>
              <a href="https://facebook.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition">
                <FaFacebook size={20} />
              </a>
              <a href="https://tiktok.com/@amorenaluxe" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-primary transition">
                <FaTiktok size={20} />
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
