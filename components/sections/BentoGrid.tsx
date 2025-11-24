import React from 'react';
import { motion } from 'framer-motion';
import { LayoutGrid, Trophy, Target, Zap, X } from 'lucide-react';

const Card = ({ children, className, delay = 0 }: { children?: React.ReactNode, className?: string, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.5 }}
    className={`bg-zinc-900 rounded-3xl p-6 relative overflow-hidden border border-zinc-800 hover:border-zinc-700 transition-colors group ${className}`}
  >
    {children}
  </motion.div>
);

const BentoGrid = () => {
  return (
    <section className="w-full bg-black py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
           <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">Dream Bigger, Achieve<br/>Beyond</h2>
           <p className="text-zinc-400 max-w-xl mx-auto">Nourish your body, push your limits, and build a stronger, healthier you — one workout and meal at a time.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px]">
            {/* Diet Selection */}
            <Card className="md:col-span-1 md:row-span-2 flex flex-col justify-end">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_0%_0%,#333,transparent_70%)]"></div>
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mb-4 relative z-10">
                    <LayoutGrid className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white relative z-10">Diet Selection</h3>
                <p className="text-zinc-500 text-sm relative z-10">Custom plans for you</p>
            </Card>

            {/* Fitness Goals */}
            <Card className="md:col-span-1 md:row-span-2 flex flex-col justify-end" delay={0.1}>
                <div className="absolute top-10 right-10 w-32 h-32 bg-indigo-900 rounded-full blur-3xl opacity-50"></div>
                <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center mb-4 relative z-10">
                    <Target className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white relative z-10">Fitness Goals</h3>
                <p className="text-zinc-500 text-sm relative z-10">Track every milestone</p>
            </Card>

            {/* 3D Cube Illustration */}
            <Card className="md:col-span-2 md:row-span-2 bg-black flex items-center justify-center" delay={0.2}>
                <div className="relative w-40 h-40">
                     {/* Abstract Geometric Shapes imitating the image */}
                     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 bg-indigo-600 transform rotate-45 translate-y-4 z-10 border border-indigo-400"></div>
                     <div className="absolute top-10 left-1/4 w-20 h-20 bg-lime-light transform rotate-45 z-20 mix-blend-difference border border-white"></div>
                     <div className="absolute top-10 right-1/4 w-20 h-20 bg-white transform rotate-45 z-0 opacity-20"></div>
                </div>
            </Card>

            {/* App Screens Count */}
            <Card className="md:col-span-2 md:row-span-1 flex items-center justify-between px-8" delay={0.3}>
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div>
                    <span className="text-5xl font-display font-bold text-white block">58</span>
                    <span className="text-zinc-400">App Screens</span>
                </div>
                <div className="w-24 h-32 border-2 border-lime-light rounded-xl relative rotate-12 translate-y-4 bg-black">
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-lime-light rounded-full flex items-center justify-center">
                        <X className="w-4 h-4 text-black" />
                    </div>
                </div>
            </Card>

            {/* Icon Count */}
            <Card className="md:col-span-1 md:row-span-1 flex flex-col items-center justify-center text-center bg-zinc-950" delay={0.4}>
                 <div className="text-zinc-500 text-sm mb-1">Over 310 Icons</div>
                 <div className="text-white font-bold text-lg">Designed</div>
            </Card>

            {/* Illustrations Count */}
            <Card className="md:col-span-1 md:row-span-1 bg-zinc-800" delay={0.5}>
                <div className="flex flex-col h-full justify-center">
                    <span className="text-4xl font-display font-bold text-white">127</span>
                    <span className="text-zinc-400 text-sm">Illustrations Used</span>
                </div>
            </Card>

             {/* Training Days */}
             <Card className="md:col-span-1 md:row-span-1 flex flex-col items-center justify-center text-center" delay={0.6}>
                 <h4 className="text-white font-bold">Training Days</h4>
                 <span className="text-zinc-500 text-xs">Selection</span>
            </Card>

            {/* Abstract Graphic */}
            <Card className="md:col-span-1 md:row-span-1 bg-black flex items-center justify-center overflow-hidden" delay={0.7}>
                 <div className="w-full h-full flex items-center justify-center">
                     <div className="w-20 h-20 border-4 border-indigo-600/30 rounded-full absolute"></div>
                     <div className="w-16 h-16 border-4 border-lime-light/30 rounded-full absolute"></div>
                     <Zap className="w-8 h-8 text-white relative z-10" />
                 </div>
            </Card>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;