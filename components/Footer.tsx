import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-zinc-950 text-white py-20 border-t border-zinc-900">
        <div className="max-w-4xl mx-auto text-center px-4">
            <p className="text-zinc-500 mb-4">Have an idea? We can help</p>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Start Your Project</h2>
            
            <div className="flex justify-center gap-8 text-sm font-medium">
                <a href="#" className="text-lime-light hover:underline hover:text-white transition-colors">Dribbble</a>
                <a href="#" className="text-lime-light hover:underline hover:text-white transition-colors">Website</a>
                <a href="#" className="text-lime-light hover:underline hover:text-white transition-colors">Instagram</a>
            </div>
            
            <div className="mt-16 pt-8 border-t border-zinc-900 text-zinc-600 text-xs">
                © 2024 FitGuide Concept. All rights reserved.
            </div>
        </div>
    </footer>
  );
};

export default Footer;
