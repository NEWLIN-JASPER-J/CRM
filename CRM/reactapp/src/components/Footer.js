
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 text-center py-4 mt-10">
      <p>© {new Date().getFullYear()} CRM System for E-commerce — <span className="text-blue-400">Smart CRM for Smarter Business</span></p>
    </footer>
  );
};

export default Footer;
