import React from 'react';
import { FaInstagram, FaFacebook, FaTiktok, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-4">
          <div className="flex space-x-6">
            <a href="https://instagram.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
              <FaInstagram size={24} />
            </a>
            <a href="https://facebook.com/amorenaluxe" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
              <FaFacebook size={24} />
            </a>
            <a href="https://tiktok.com/@amorenaluxe" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
              <FaTiktok size={24} />
            </a>
            <a href="https://wa.me/256754518183" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">
              <FaWhatsapp size={24} />
            </a>
          </div>
          
          <div className="flex space-x-6 text-sm">
            <a href="/privacy" className="hover:text-primary transition">Privacy Policy</a>
            <span>|</span>
            <a href="/terms" className="hover:text-primary transition">Terms of Service</a>
          </div>
          
          <p className="text-sm text-gray-400">© 2025 Amorena Co. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
