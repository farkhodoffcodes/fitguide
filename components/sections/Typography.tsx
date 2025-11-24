import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Typography = () => {
  return (
    <section className="w-full bg-lime-light py-20 px-4 text-black overflow-hidden relative">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
            <div>
                <h2 className="text-xl font-bold mb-2">Typeface</h2>
                <p className="max-w-md text-sm opacity-80">
                    Poly Sans and Hubot Sans combine clarity with character, enhancing readability and design elegance.
                </p>
                <div className="flex gap-4 mt-6">
                    <span className="px-4 py-2 border border-black/20 rounded-full text-xs font-mono uppercase">Aa 2 fonts</span>
                    <span className="px-4 py-2 border border-black/20 rounded-full text-xs font-mono uppercase">7 styles</span>
                </div>
            </div>
        </div>

        <div className="relative h-[300px] md:h-[400px] flex items-center justify-center">
            {/* Massive Text */}
            <motion.div 
                initial={{ x: -100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute left-0 text-[12rem] md:text-[18rem] font-display font-bold leading-none tracking-tighter opacity-100 z-10 mix-blend-hard-light"
            >
                Head
            </motion.div>
            <motion.div 
                initial={{ x: 100, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="absolute right-0 text-[12rem] md:text-[18rem] font-display font-bold leading-none tracking-tighter opacity-20 z-0"
            >
                line
            </motion.div>

            {/* Floating Info Card */}
            <motion.div 
                whileHover={{ scale: 1.05 }}
                className="absolute right-10 bottom-0 md:top-1/2 md:-translate-y-1/2 w-64 bg-black text-white p-6 rounded-2xl z-20 shadow-xl"
            >
                <div className="flex justify-between items-start mb-4">
                    <span className="text-xs font-bold text-lime-light">9:41</span>
                    <div className="w-2 h-2 bg-lime-light rounded-full"></div>
                </div>
                <h3 className="text-xl font-display font-bold mb-2 leading-tight">Poly Sans &<br/>Hubot Sans:<br/>A Dynamic Duo</h3>
                <p className="text-[10px] text-zinc-400 leading-relaxed">
                    Hubot Sans delivers exceptional legibility for extended reading. Poly Sans complements it by providing strong, eye-catching headers.
                </p>
                <button className="mt-4 w-full py-2 bg-indigo-600 rounded-lg text-xs font-bold">Got It</button>
            </motion.div>
        </div>

        {/* Bottom Badge */}
        <div className="mt-12 flex flex-col md:flex-row gap-4 items-center justify-between p-6 bg-royal-nebula rounded-3xl text-white">
            <div className="flex items-center gap-4">
                <span className="px-4 py-1 bg-black rounded-full text-xs font-bold">Hubot Sans</span>
                <p className="text-sm font-medium">Ready to own your fitness journey? FitGuide is your path.</p>
            </div>
            <div className="w-8 h-8 rounded-full bg-lime-light flex items-center justify-center text-black">
                <ArrowDown className="w-4 h-4" />
            </div>
        </div>
      </div>
    </section>
  );
};

export default Typography;
