import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Landing() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 ghost-cursor relative overflow-hidden">
      {/* Ghost trail effect */}
      <div 
        className="fixed w-8 h-8 pointer-events-none transition-all duration-300 ease-out z-50 opacity-60"
        style={{ 
          left: `${mousePos.x - 16}px`, 
          top: `${mousePos.y - 16}px`,
          filter: 'drop-shadow(0 0 10px rgba(57, 255, 20, 0.8))'
        }}
      >
        <span className="text-3xl animate-float">👻</span>
      </div>

      <div className="text-center space-y-8 max-w-4xl relative z-10">
        {/* Main Title with Strong Neon Glow */}
        <h1 className="text-6xl md:text-7xl font-bold text-neon-green neon-glow-strong font-retro tracking-wider animate-glow-pulse">
          GHOSTSCAPE NAVIGATOR
        </h1>
        
        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-neon-orange font-retro neon-glow">
          A resurrected 90s browser with an AI haunting inside
        </p>
        
        {/* Hero Panel with Fake Window Chrome */}
        <div className="retro-border bg-gradient-to-br from-ghost-gray via-spooky-black to-ghost-gray p-8 mt-12 rounded-sm animate-wobble-hover">
          {/* Fake Window Chrome Header */}
          <div className="border-b-2 border-neon-green pb-4 mb-6 flex items-center gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-neon-orange animate-glow-pulse"></div>
              <div className="w-3 h-3 rounded-full bg-neon-green animate-glow-pulse" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-3 h-3 rounded-full bg-spooky-purple animate-glow-pulse" style={{ animationDelay: '0.6s' }}></div>
            </div>
            <span className="text-neon-green text-sm font-retro ml-4 neon-glow">ghostscape.exe</span>
          </div>
          
          {/* Ghost Icon */}
          <div className="text-8xl mb-6 animate-float">
            👻
          </div>
          
          {/* Hero Content */}
          <p className="text-gray-300 font-retro text-lg mb-8 leading-relaxed">
            Step into the haunted web where 90s nostalgia meets AI-powered browsing.
            Navigate cursed sites, summon AI spirits, and experience the internet like it's 1995... but spookier.
          </p>
          
          {/* CTA Button */}
          <Link
            to="/browser"
            className="inline-block px-10 py-4 bg-gradient-to-r from-spooky-purple to-spooky-purple-light hover:from-spooky-purple-light hover:to-spooky-purple border-3 border-neon-green text-neon-green font-bold text-2xl font-retro transition-all hover:scale-110 neon-glow-hover rounded-sm shadow-lg shadow-neon-green/50"
          >
            Enter the Haunted Web 🎃
          </Link>
        </div>
        
        {/* Secondary Navigation */}
        <div className="mt-8">
          <Link
            to="/about"
            className="text-neon-orange hover:text-neon-green font-retro text-sm underline transition-all hover:neon-glow inline-block hover:scale-105"
          >
            Learn more about this haunted resurrection →
          </Link>
        </div>
      </div>
    </div>
  );
}
