import React from 'react';
import { motion } from 'framer-motion';

interface PhoneMockupProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
  style?: any;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({ children, className = "", borderColor = "border-zinc-800", style }) => {
  return (
    <motion.div 
      className={`relative w-[280px] h-[580px] rounded-[3rem] border-[8px] ${borderColor} bg-black shadow-2xl overflow-hidden flex flex-col ${className}`}
      style={style}
    >
      {/* Notch */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-black rounded-b-2xl z-20 flex justify-center items-center">
        <div className="w-16 h-4 bg-zinc-900 rounded-full opacity-50"></div>
      </div>
      
      {/* Screen Content */}
      <div className="flex-1 bg-zinc-950 w-full h-full overflow-hidden relative z-10">
        {children}
      </div>

      {/* Reflection Glare */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-white/10 to-transparent pointer-events-none z-30 rounded-[2.5rem]"></div>
    </motion.div>
  );
};

export const ScreenHeader: React.FC<{time?: string, battery?: boolean}> = ({time = "9:41", battery = true}) => (
  <div className="w-full px-6 pt-3 flex justify-between items-center text-[10px] font-bold text-white mb-4">
    <span>{time}</span>
    <div className="flex gap-1">
      <div className="h-2 w-2 bg-white rounded-full"></div>
      <div className="h-2 w-2 bg-white rounded-full"></div>
      <div className="h-2 w-4 bg-white rounded-sm"></div>
    </div>
  </div>
);
