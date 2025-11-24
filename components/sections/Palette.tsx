import React from 'react';

const ColorCircle = ({ color, name, hex, textColor = "text-white" }: { color: string, name: string, hex: string, textColor?: string }) => (
    <div className={`rounded-full w-32 h-32 md:w-48 md:h-48 flex flex-col items-center justify-center text-center ${color} shadow-2xl transform hover:scale-105 transition-transform duration-300`}>
        <span className={`text-sm md:text-base font-bold ${textColor} mb-1`}>{name}</span>
        <span className={`text-[10px] md:text-xs opacity-60 ${textColor}`}>{hex}</span>
    </div>
);

const Palette = () => {
  return (
    <section className="w-full bg-zinc-950 py-24 border-t border-zinc-900">
        <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center mb-16">
                <div>
                    <h2 className="text-5xl font-display font-bold text-white mb-2">Palette<br/>Panorama</h2>
                    <p className="text-zinc-500">Explore a vibrant array of curated colors</p>
                </div>
                <div className="flex gap-4 mt-6 md:mt-0">
                    <span className="px-4 py-2 bg-zinc-900 rounded-full text-zinc-400 text-xs border border-zinc-800">4 leading</span>
                    <span className="px-4 py-2 bg-zinc-900 rounded-full text-zinc-400 text-xs border border-zinc-800">22 auxiliary</span>
                </div>
            </div>

            <div className="flex flex-wrap justify-center gap-4 md:gap-8">
                <ColorCircle color="bg-lime-light" name="Lime Light" hex="#EEFF00" textColor="text-black" />
                <ColorCircle color="bg-zinc-900" name="Noir Eclipse" hex="#0A0C10" />
                <ColorCircle color="bg-indigo-600" name="Royal Nebula" hex="#3E25F5" />
                <ColorCircle color="bg-zinc-800" name="Obsidian Wave" hex="#131921" />
            </div>
        </div>
    </section>
  );
};

export default Palette;
