import React, { useEffect, useRef, useState } from 'react';
import { Camera, X, RefreshCw, ChevronLeft, ChevronRight, Camera as CameraIcon, Move, Maximize, RotateCw } from 'lucide-react';
import { HAIR_STYLES } from '../constants';

interface VirtualTryOnProps {
  onClose: () => void;
}

const VirtualTryOn: React.FC<VirtualTryOnProps> = ({ onClose }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentStyleIndex, setCurrentStyleIndex] = useState(0);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string>('');
  
  // Transform State
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);

  const currentStyle = HAIR_STYLES[currentStyleIndex];

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, []);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError("Could not access camera. Please allow camera permissions.");
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const handleNext = () => {
    setCurrentStyleIndex((prev) => (prev + 1) % HAIR_STYLES.length);
  };

  const handlePrev = () => {
    setCurrentStyleIndex((prev) => (prev - 1 + HAIR_STYLES.length) % HAIR_STYLES.length);
  };

  const handleResetTransform = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    setRotation(0);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center">
      {/* Header */}
      <div className="absolute top-0 w-full p-4 flex justify-between items-center z-20 bg-gradient-to-b from-black/80 to-transparent">
        <h2 className="text-white font-display text-xl uppercase tracking-wider">Virtual Mirror</h2>
        <button onClick={onClose} className="text-white hover:text-amber-500 transition-colors bg-black/20 p-2 rounded-full backdrop-blur-sm">
          <X size={24} />
        </button>
      </div>

      {/* Main Viewport */}
      <div className="relative w-full h-full max-w-4xl max-h-[80vh] bg-zinc-900 overflow-hidden flex items-center justify-center rounded-lg shadow-2xl">
        {error ? (
          <div className="text-center p-6">
            <p className="text-red-400 mb-4">{error}</p>
            <button onClick={onClose} className="text-zinc-400 underline">Close</button>
          </div>
        ) : (
          <>
            <video 
              ref={videoRef}
              autoPlay 
              playsInline 
              muted 
              className="absolute w-full h-full object-cover transform scale-x-[-1]" // Mirror effect
            />
            
            {/* AR Overlay */}
            <div 
              className="absolute inset-0 pointer-events-none flex items-center justify-center"
              style={{
                transform: `translate(${position.x}px, ${position.y}px) rotate(${rotation}deg) scale(${scale})`
              }}
            >
               <svg 
                  viewBox={currentStyle.viewBox} 
                  className="w-64 h-64 md:w-96 md:h-96 drop-shadow-2xl filter" 
                  style={{ filter: 'drop-shadow(0px 10px 10px rgba(0,0,0,0.5))' }}
                >
                 <path d={currentStyle.path} fill="#1a1a1a" fillOpacity="0.9" />
               </svg>
            </div>
            
            {/* Guide Text */}
            <div className="absolute top-20 text-center text-white/50 text-sm font-medium animate-pulse">
                Use controls below to fit the style
            </div>
          </>
        )}
      </div>

      {/* Controls */}
      <div className="w-full max-w-4xl bg-zinc-900 border-t border-zinc-800 p-4 pb-8 safe-area-bottom">
        
        {/* Style Selection */}
        <div className="flex items-center justify-center gap-6 mb-6">
          <button onClick={handlePrev} className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 text-white transition-colors">
            <ChevronLeft size={24} />
          </button>
          <div className="text-center w-48">
             <p className="text-xs text-amber-500 uppercase font-bold tracking-widest mb-1">Current Style</p>
             <h3 className="text-xl text-white font-display">{currentStyle.name}</h3>
          </div>
          <button onClick={handleNext} className="p-3 bg-zinc-800 rounded-full hover:bg-zinc-700 text-white transition-colors">
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Fine Tuning Controls */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
             {/* Scale */}
             <div className="bg-zinc-800/50 p-3 rounded-xl flex flex-col items-center gap-2">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider flex items-center gap-1"><Maximize size={10} /> Size</span>
                <input 
                  type="range" min="0.5" max="2" step="0.1" 
                  value={scale} onChange={(e) => setScale(parseFloat(e.target.value))}
                  className="w-full h-1 bg-zinc-600 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
             </div>

             {/* Vertical Position */}
             <div className="bg-zinc-800/50 p-3 rounded-xl flex flex-col items-center gap-2">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider flex items-center gap-1"><Move size={10} className="rotate-90" /> Height</span>
                <input 
                  type="range" min="-200" max="200" step="10" 
                  value={position.y} onChange={(e) => setPosition({...position, y: parseFloat(e.target.value)})}
                  className="w-full h-1 bg-zinc-600 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
             </div>

             {/* Horizontal Position */}
             <div className="bg-zinc-800/50 p-3 rounded-xl flex flex-col items-center gap-2">
                <span className="text-[10px] text-zinc-400 uppercase tracking-wider flex items-center gap-1"><Move size={10} /> Center</span>
                <input 
                  type="range" min="-150" max="150" step="10" 
                  value={position.x} onChange={(e) => setPosition({...position, x: parseFloat(e.target.value)})}
                  className="w-full h-1 bg-zinc-600 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
             </div>

              {/* Reset */}
              <button 
                onClick={handleResetTransform}
                className="bg-zinc-800 p-3 rounded-xl flex flex-col items-center justify-center gap-1 text-zinc-400 hover:bg-zinc-700 hover:text-white transition-colors"
              >
                 <RefreshCw size={14} />
                 <span className="text-[10px] uppercase tracking-wider">Reset Fit</span>
              </button>
        </div>
      </div>
    </div>
  );
};

export default VirtualTryOn;