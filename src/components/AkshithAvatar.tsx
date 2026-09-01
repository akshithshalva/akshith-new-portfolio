import React, { useState } from 'react';
import profilePhoto from '../../assets/profile.jpg';
import { portfolioData } from '../data/portfolioData';
import { User, Maximize2, X } from 'lucide-react';

interface AkshithAvatarProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'hero';
  showStatus?: boolean;
  showGlow?: boolean;
  bordered?: boolean;
  allowZoom?: boolean;
  onClick?: () => void;
}

export const AkshithAvatar: React.FC<AkshithAvatarProps> = ({
  className = '',
  size = 'md',
  showStatus = false,
  showGlow = false,
  bordered = true,
  allowZoom = true,
  onClick
}) => {
  const [imageError, setImageError] = useState(false);
  const [currentSrcIndex, setCurrentSrcIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Reliable image sources with bundled profilePhoto from assets/profile.jpg first
  const imageSources = [
    profilePhoto,
    '/assets/profile.jpg',
    '/profile.jpg',
    portfolioData.personal.avatarUrl
  ];

  const sizeClasses = {
    sm: 'w-10 h-10 rounded-xl',
    md: 'w-14 h-14 rounded-2xl',
    lg: 'w-24 h-28 sm:w-28 sm:h-32 rounded-2xl',
    xl: 'w-32 h-36 sm:w-36 sm:h-44 rounded-2xl',
    hero: 'w-40 h-48 sm:w-48 sm:h-56 lg:w-52 lg:h-60 rounded-2xl'
  };

  const handleImageError = () => {
    if (currentSrcIndex < imageSources.length - 1) {
      setCurrentSrcIndex((prev) => prev + 1);
    } else {
      setImageError(true);
    }
  };

  const handleAvatarClick = () => {
    if (onClick) {
      onClick();
    } else if (allowZoom && !imageError) {
      setIsLightboxOpen(true);
    }
  };

  return (
    <>
      <div 
        className={`relative inline-block select-none group cursor-pointer ${className}`}
        onClick={handleAvatarClick}
        title={allowZoom ? "Click to view full high-resolution portrait" : undefined}
      >
        {/* Main Avatar Container - Razor sharp, no blur filters */}
        <div 
          className={`relative overflow-hidden ${sizeClasses[size]} ${
            bordered ? 'border border-zinc-700/80 hover:border-zinc-500' : ''
          } bg-[#0c101a] shadow-lg shadow-black/60 transition-colors duration-200`}
        >
          {!imageError ? (
            <>
              <img
                src={imageSources[currentSrcIndex]}
                alt={portfolioData.personal.name}
                onError={handleImageError}
                referrerPolicy="no-referrer"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover object-top"
              />
              {/* Optional subtle zoom hint on hover */}
              {allowZoom && (
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none">
                  <div className="p-1.5 rounded-lg bg-black/80 text-white/90 border border-white/20">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              )}
            </>
          ) : (
            /* High-end Styled Vector Avatar Fallback */
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0c1322] via-[#090e18] to-[#121c2e] text-cyan-400 p-2">
              <div className="p-3 rounded-2xl bg-cyan-950/60 border border-cyan-500/30 text-cyan-300 mb-1">
                <User className="w-6 h-6 sm:w-8 sm:h-8" />
              </div>
              <span className="text-xs font-mono font-bold tracking-wider text-white">AKSHITH</span>
              <span className="text-[9px] font-mono text-cyan-400">AI / BACKEND</span>
            </div>
          )}
        </div>

        {/* Live Active Status Dot Indicator */}
        {showStatus && (
          <div 
            className="absolute -bottom-1 -right-1 flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#080b12] border border-emerald-500/50 text-emerald-400 shadow-md"
            title="Open to software engineering and AI opportunities"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[10px] font-mono font-bold hidden sm:inline">ACTIVE</span>
          </div>
        )}
      </div>

      {/* Crystal Clear High-Definition Fullscreen Lightbox Modal */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div 
            className="relative max-w-lg w-full bg-[#0c101a] border border-zinc-700/80 rounded-2xl overflow-hidden shadow-2xl p-3 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between pb-3 border-b border-zinc-800 px-2">
              <div>
                <h4 className="text-sm font-bold text-white font-mono">{portfolioData.personal.name}</h4>
                <p className="text-xs text-zinc-400 font-mono">Original High-Resolution Portrait</p>
              </div>
              <button 
                onClick={() => setIsLightboxOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-800/80 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-3 w-full max-h-[75vh] flex items-center justify-center overflow-hidden rounded-xl bg-black">
              <img
                src={imageSources[currentSrcIndex]}
                alt={portfolioData.personal.name}
                className="w-full h-auto max-h-[70vh] object-contain rounded-lg shadow-2xl"
              />
            </div>

            <div className="w-full flex justify-between items-center pt-3 px-2 text-xs font-mono text-zinc-500">
              <span>Aspect: 1104 × 1254 HD</span>
              <span>Click outside to close</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

