import React from 'react';
import Hero from './components/sections/Hero';
import Features from './components/sections/Features';
import Typography from './components/sections/Typography';
import BentoGrid from './components/sections/BentoGrid';
import Palette from './components/sections/Palette';
import Footer from './components/Footer';

function App() {
  return (
    <main className="w-full bg-black min-h-screen text-white selection:bg-lime-light selection:text-black">
      <Hero />
      <Features />
      
      {/* Smarter Approach Section (Dark Divider) */}
      <section className="py-32 bg-zinc-950 relative overflow-hidden">
         <div className="absolute top-0 left-0 w-64 h-64 bg-zinc-900 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-zinc-900 rounded-full translate-x-1/3 translate-y-1/3 opacity-50"></div>
         <div className="max-w-4xl mx-auto text-center relative z-10 px-4">
             <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">FitGuide: Smarter<br/>Approach to Health</h2>
             <p className="text-zinc-400 text-lg">FitGuide has established itself on the fitness app market by seamlessly integrating fitness and nutrition management.</p>
         </div>
      </section>

      <Typography />
      <BentoGrid />
      <Palette />
      
      {/* Final CTA Section mimicking the bottom blue card */}
      <section className="w-full p-4 md:p-12 bg-black">
        <div className="bg-indigo-600 rounded-[3rem] overflow-hidden relative min-h-[500px] flex flex-col md:flex-row items-center p-8 md:p-16">
             <div className="flex-1 relative z-10">
                 <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">Fit &<br/>Fuelled</h2>
                 <div className="w-12 h-12 mb-6">
                    <svg viewBox="0 0 24 24" fill="none" className="w-12 h-12 text-lime-light fill-current">
                        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                 </div>
                 <p className="max-w-md text-indigo-200 mb-8">Your ultimate fitness and nutrition companion. Track, train, and transform with expert guidance every step.</p>
                 
                 <div className="flex gap-4">
                     <button className="px-6 py-3 bg-black text-white rounded-full text-sm font-bold flex items-center gap-2 hover:bg-zinc-900 transition-colors">
                         <span>iOS supported</span>
                     </button>
                     <button className="px-6 py-3 bg-indigo-800/50 text-white rounded-full text-sm font-bold flex items-center gap-2 border border-indigo-500 hover:bg-indigo-700 transition-colors">
                         <span>WEB adaptive</span>
                     </button>
                 </div>
             </div>
             
             {/* Decoration */}
             <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-black/20 to-transparent pointer-events-none"></div>
             <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-lime-light rounded-full blur-[150px] opacity-30 mix-blend-overlay"></div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default App;
