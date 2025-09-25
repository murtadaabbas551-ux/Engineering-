
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-400 py-6 mt-12">
      <div className="container mx-auto px-4 text-center">
        <p className="font-bold text-lg text-white">م. مرتضى عباس حسين</p>
        <p>العراق - بغداد</p>
        <p className="mt-2" dir="ltr">+964 783 838 6007</p>
        <p className="text-xs mt-4">&copy; {new Date().getFullYear()} - جميع الحقوق محفوظة</p>
      </div>
    </footer>
  );
};

export default Footer;
