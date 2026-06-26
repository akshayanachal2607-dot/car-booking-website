
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 mt-12 border-t border-gray-800">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} LuxeRide. All rights reserved.</p>
        <p className="text-sm">A demonstration app for car booking built with React and Tailwind CSS.</p>
      </div>
    </footer>
  );
};

export default Footer;
