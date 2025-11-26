import { useState } from 'react';

interface BrowserChromeProps {
  currentUrl: string;
  onUrlChange: (url: string) => void;
  onNavigate: () => void;
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export default function BrowserChrome({
  currentUrl,
  onUrlChange,
  onNavigate,
  onToggleSidebar,
  isSidebarOpen,
}: BrowserChromeProps) {
  const [hauntedMode, setHauntedMode] = useState(false);

  return (
    <>
      {/* Fog overlay when haunted mode is active */}
      {hauntedMode && <div className="fog-overlay" />}
      
      <div className={`bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b-3 border-neon-green p-3 shadow-lg shadow-neon-green/20 ${hauntedMode ? 'animate-jitter' : ''}`}>
        {/* Top row: Logo, App Name, and Controls */}
        <div className="flex items-center justify-between gap-4 mb-3">
          {/* Logo and App Name */}
          <div className="flex items-center gap-3">
            <span className="text-3xl animate-float" role="img" aria-label="ghost logo">
              👻
            </span>
            <h1 className="text-xl font-bold text-neon-green neon-glow-strong font-retro animate-glow-pulse">
              GHOSTSCAPE NAVIGATOR
            </h1>
          </div>

          {/* Control Buttons */}
          <div className="flex items-center gap-2">
            {/* Haunted Mode Toggle */}
            <button
              onClick={() => setHauntedMode(!hauntedMode)}
              className={`px-3 py-1 bg-slate-800 border-2 ${hauntedMode ? 'border-neon-purple text-neon-purple animate-glow-pulse' : 'border-spooky-purple text-spooky-purple-light'} hover:bg-slate-700 neon-glow-hover transition-all font-retro text-sm animate-wobble-hover`}
              aria-label="Toggle haunted mode"
              title={hauntedMode ? 'Disable Haunted Mode' : 'Enable Haunted Mode'}
            >
              {hauntedMode ? '👻 Haunted' : '🌙 Normal'}
            </button>

            {/* Open AI Panel Button */}
            <button
              onClick={onToggleSidebar}
              className="px-4 py-1 bg-slate-800 border-2 border-neon-orange text-neon-orange hover:bg-slate-700 hover:scale-105 neon-glow-hover transition-all font-retro text-sm font-bold animate-wobble-hover"
              aria-label={isSidebarOpen ? 'Close AI Panel' : 'Open AI Panel'}
            >
              {isSidebarOpen ? '✕ Close AI' : '🔮 Open AI Panel'}
            </button>
          </div>
        </div>

        {/* Bottom row: Navigation and URL bar */}
        <div className="flex items-center gap-2">
          {/* Back/Forward Navigation (placeholder) */}
          <div className="flex gap-1">
            <button
              className="px-3 py-2 bg-slate-800 border-2 border-neon-green text-neon-green hover:bg-slate-700 hover:scale-110 neon-glow-hover transition-all font-bold font-retro"
              aria-label="Go back"
              title="Back (coming soon)"
            >
              ←
            </button>
            <button
              className="px-3 py-2 bg-slate-800 border-2 border-neon-green text-neon-green hover:bg-slate-700 hover:scale-110 neon-glow-hover transition-all font-bold font-retro"
              aria-label="Go forward"
              title="Forward (coming soon)"
            >
              →
            </button>
          </div>

          {/* URL Input Field */}
          <input
            type="text"
            value={currentUrl}
            onChange={(e) => onUrlChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onNavigate()}
            placeholder="Enter a haunted URL..."
            className="flex-1 bg-slate-950 border-2 border-spooky-purple text-neon-green px-4 py-2 focus:outline-none focus:border-neon-green focus:shadow-lg focus:shadow-neon-green/50 font-retro placeholder:text-gray-600 transition-all"
            aria-label="URL input"
          />

          {/* Go Button */}
          <button
            onClick={onNavigate}
            className="px-6 py-2 bg-slate-800 hover:bg-slate-700 border-2 border-neon-green text-neon-green font-bold transition-all font-retro neon-glow-hover hover:scale-105"
            aria-label="Navigate to URL"
          >
            GO
          </button>
        </div>
      </div>
    </>
  );
}
