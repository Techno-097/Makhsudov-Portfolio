import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-8 bg-black border-t border-slate-900">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-500 text-sm">
          &copy; {new Date().getFullYear() + 1} Abdulbasir Maqsudov. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;