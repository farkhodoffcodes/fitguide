import React from 'react';
import { motion } from 'framer-motion';
import { PhoneMockup, ScreenHeader } from '../ui/PhoneMockup';
import { ChevronRight } from 'lucide-react';

const Features = () => {
  return (
    <section className="w-full bg-black py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-16 pl-4 md:pl-0">
            <h2 className="text-5xl font-display font-bold text-white mb-6">Get Your Fit</h2>
            <div className="flex gap-4 items-center">
                <p className="text-zinc-400">Select a diet, set goals, and plan workout days</p>
                <div className="px-4 py-1 rounded-full border border-zinc-700 text-xs text-zinc-400">13 scenarios</div>
            </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 md:gap-16 overflow-x-auto pb-12 snap-x snap-mandatory no-scrollbar">
            
            {/* Screen 1 */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="snap-center shrink-0"
            >
                <PhoneMockup className="mx-auto" borderColor="border-zinc-800">
                    <div className="h-full bg-indigo-900 p-6 flex flex-col relative overflow-hidden">
                        {/* Gradient blob */}
                        <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-600 rounded-full mix-blend-overlay blur-3xl"></div>
                        <ScreenHeader />
                        <div className="mt-auto">
                             <div className="text-xs font-bold text-lime-light mb-2 uppercase tracking-widest">Fitness Coach</div>
                             <h3 className="text-3xl font-display font-bold text-white mb-6">Welcome to Your Ultimate Training Companion</h3>
                             <button className="w-full py-4 bg-indigo-600 rounded-2xl text-white font-bold text-sm shadow-lg shadow-indigo-900/50">GET STARTED</button>
                        </div>
                    </div>
                </PhoneMockup>
            </motion.div>

            {/* Screen 2 */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 }}
                className="snap-center shrink-0"
            >
                <PhoneMockup className="mx-auto" borderColor="border-zinc-800">
                     <div className="h-full bg-zinc-950 p-6 flex flex-col">
                        <ScreenHeader />
                        <h3 className="text-2xl font-display font-bold text-white mb-8 mt-4">Unlock Your<br/>Flexibility</h3>
                        
                        <div className="relative h-64 w-full border border-white/10 rounded-2xl mb-6 overflow-hidden">
                             {/* Abstract chart lines */}
                             <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                 <path d="M0,100 C20,80 40,90 60,40 S100,0 100,0" fill="none" stroke="#EEFF00" strokeWidth="0.5" />
                                 <path d="M0,100 C20,90 40,95 70,50 S100,10 100,10" fill="none" stroke="#4C1D95" strokeWidth="0.5" />
                             </svg>
                        </div>

                        <div className="bg-zinc-900 p-4 rounded-xl mt-auto">
                            <div className="text-white font-bold text-sm mb-1">Stretching Master</div>
                            <div className="text-zinc-500 text-xs">Enhance flexibility and mobility.</div>
                        </div>
                    </div>
                </PhoneMockup>
            </motion.div>

             {/* Screen 3 */}
             <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="snap-center shrink-0"
            >
                <PhoneMockup className="mx-auto" borderColor="border-zinc-800">
                     <div className="h-full bg-zinc-950 p-6 flex flex-col">
                        <ScreenHeader />
                        <h3 className="text-2xl font-display font-bold text-white mb-8 mt-4">What's Your<br/>Desired Weight?</h3>
                        
                        {/* Scale UI */}
                        <div className="flex-1 flex items-center justify-center relative">
                            <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-lime-light to-transparent"></div>
                            <div className="text-6xl font-display font-bold text-white">110 <span className="text-sm text-lime-light font-mono">LBS</span></div>
                        </div>

                        <div className="flex justify-center mb-8">
                             <div className="w-1 h-8 bg-lime-light mx-1"></div>
                             <div className="w-1 h-4 bg-zinc-700 mx-1 mt-2"></div>
                             <div className="w-1 h-4 bg-zinc-700 mx-1 mt-2"></div>
                             <div className="w-1 h-4 bg-zinc-700 mx-1 mt-2"></div>
                             <div className="w-1 h-8 bg-zinc-600 mx-1 opacity-50"></div>
                        </div>

                        <button className="w-full py-4 bg-indigo-600 rounded-2xl text-white font-bold text-sm">CONTINUE</button>
                    </div>
                </PhoneMockup>
            </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Features;
