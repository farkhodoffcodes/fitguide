import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { PhoneMockup, ScreenHeader } from '../ui/PhoneMockup';
import { Play, ChevronRight, Activity, Heart } from 'lucide-react';

const Hero = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yRight = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 10]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <section ref={targetRef} className="relative min-h-screen w-full bg-indigo-900 overflow-hidden flex flex-col items-center pt-20">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,#3E25F5,transparent_60%)] opacity-50"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,#EEFF00,transparent_25%)] opacity-20 blur-[100px]"></div>

      {/* Top Badge */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-6 px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-xs font-medium text-white flex items-center gap-2"
      >
        <span>Unlock potential, go further</span>
        <ChevronRight className="w-3 h-3" />
      </motion.div>

      {/* Main Title */}
      <div className="relative z-10 text-center mb-12">
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "circOut" }}
          className="text-8xl md:text-[10rem] font-display font-bold leading-none tracking-tighter text-white"
        >
          Fit<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">Guide</span>
        </motion.h1>
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="h-2 bg-lime-light mt-4 mx-auto rounded-full"
        />
      </div>

      {/* 3D Phone Arrangement */}
      <div className="relative w-full max-w-6xl h-[800px] flex justify-center items-start perspective-container">
        {/* Center Phone */}
        <motion.div 
          style={{ scale, zIndex: 20 }}
          className="relative z-20"
        >
          <PhoneMockup borderColor="border-lime-light">
             <div className="h-full bg-zinc-900 flex flex-col p-6">
                <ScreenHeader />
                <h3 className="text-3xl font-display font-bold text-white mb-2">Yoga with<br/>Sarah</h3>
                <div className="flex gap-2 mb-6">
                    <span className="px-2 py-1 bg-indigo-600 rounded text-[10px] text-white font-bold">MUSCLE</span>
                    <span className="px-2 py-1 bg-zinc-700 rounded text-[10px] text-white">STRETCHING</span>
                </div>
                <div className="flex-1 bg-zinc-800 rounded-2xl mb-4 overflow-hidden relative">
                    <img src="https://picsum.photos/300/500?grayscale" className="w-full h-full object-cover opacity-60 mix-blend-overlay" alt="Yoga" />
                     <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-lime-light rounded-full flex items-center justify-center">
                            <Play className="w-6 h-6 text-black fill-current ml-1" />
                        </div>
                     </div>
                </div>
                <div className="flex justify-between items-end">
                    <div>
                        <div className="text-zinc-400 text-xs">AVG. TIME</div>
                        <div className="text-white font-bold text-lg">25 MIN</div>
                    </div>
                     <div>
                        <div className="text-zinc-400 text-xs">LEVEL</div>
                        <div className="text-lime-light font-bold text-lg">BEGINNER</div>
                    </div>
                </div>
             </div>
          </PhoneMockup>
        </motion.div>

        {/* Left Phone */}
        <motion.div 
          style={{ y: yLeft, rotate: -15, x: -180 }}
          className="absolute top-20 z-10 opacity-80 hidden md:block"
        >
           <PhoneMockup borderColor="border-zinc-700">
             <div className="h-full bg-zinc-950 p-6 flex flex-col">
                <ScreenHeader />
                <div className="text-white font-display text-2xl mb-6">Your Progress</div>
                <div className="space-y-4">
                    {[1,2,3,4].map((i) => (
                        <div key={i} className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                                <Activity className="w-4 h-4 text-lime-light" />
                            </div>
                            <div className="flex-1">
                                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-indigo-500" style={{width: `${Math.random() * 100}%`}}></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="mt-auto p-4 bg-zinc-900 rounded-xl">
                    <div className="text-4xl font-bold text-white">1,200</div>
                    <div className="text-zinc-500 text-sm">CALORIES BURNED</div>
                </div>
             </div>
           </PhoneMockup>
        </motion.div>

        {/* Right Phone */}
        <motion.div 
          style={{ y: yRight, rotate: 15, x: 180 }}
          className="absolute top-20 z-10 opacity-80 hidden md:block"
        >
           <PhoneMockup borderColor="border-zinc-700">
             <div className="h-full bg-zinc-950 relative">
                <img src="https://picsum.photos/300/600" className="absolute inset-0 w-full h-full object-cover opacity-40" alt="Run" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                <div className="absolute bottom-0 w-full p-6">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-4">
                        <Heart className="w-6 h-6 text-red-500 fill-current" />
                    </div>
                    <div className="text-3xl font-display font-bold text-white">Pulse Check</div>
                    <div className="text-zinc-400 mt-1">Monitoring active heart rate zones.</div>
                </div>
             </div>
           </PhoneMockup>
        </motion.div>
      </div>

      {/* Navigation Pills */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex gap-2 z-50">
        {['iOS app design', 'Design system', '58 screens', 'Shakuro'].map((text, i) => (
            <div key={i} className={`px-6 py-3 rounded-full text-sm font-medium border ${i === 1 ? 'bg-lime-light text-black border-lime-light' : 'bg-black/50 backdrop-blur border-white/20 text-white hover:bg-white/10 transition-colors cursor-pointer'}`}>
                {text}
            </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
