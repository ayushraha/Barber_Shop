import React from 'react';
import { Scissors } from 'lucide-react';

export const Logo: React.FC<{ className?: string; size?: 'sm' | 'md' | 'lg' }> = ({ className = "", size = 'md' }) => {
  const iconSize = size === 'lg' ? 40 : size === 'md' ? 24 : 18;
  const boxSize = size === 'lg' ? 'w-16 h-16' : size === 'md' ? 'w-10 h-10' : 'w-8 h-8';
  const textSize = size === 'lg' ? 'text-3xl' : size === 'md' ? 'text-xl' : 'text-lg';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`relative flex items-center justify-center ${boxSize} bg-gradient-to-br from-amber-400 to-amber-600 rounded-lg shadow-lg shadow-amber-500/20 transform hover:rotate-3 transition-transform duration-300`}>
         <Scissors className="text-zinc-900 absolute transform -rotate-45" size={iconSize} strokeWidth={2.5} />
      </div>
      <div className="flex flex-col select-none">
        <span className={`font-display ${textSize} font-bold uppercase tracking-wider leading-none text-white`}>Trim <span className="text-amber-500">&</span> Trend</span>
        <span className="text-[10px] text-zinc-500 uppercase tracking-[0.2em] leading-none mt-0.5 font-medium">Est. 2024</span>
      </div>
    </div>
  );
};

export default Logo;