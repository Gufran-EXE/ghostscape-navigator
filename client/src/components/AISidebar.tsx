import type { AnalyzePageResponse } from '../types/api';
import { getScoreColor } from '../utils/scoreColor';
import { getGhostIconCount } from '../utils/ghostIcons';

interface AISidebarProps {
  isOpen: boolean;
  isLoading: boolean;
  analysisData: AnalyzePageResponse | null;
  spookifyView: boolean;
  onToggleSpookify: () => void;
  error: string | null;
}

export default function AISidebar({ 
  isOpen, 
  isLoading, 
  analysisData, 
  spookifyView, 
  onToggleSpookify,
  error 
}: AISidebarProps) {
  // Collapsed state: hidden
  if (!isOpen) {
    return null;
  }

  // Get glow intensity based on haunted score
  const getScoreGlowClass = (score: number) => {
    if (score >= 8) return 'neon-glow-strong animate-glow-pulse';
    if (score >= 5) return 'neon-glow animate-glow-pulse';
    return 'neon-glow';
  };

  return (
    <aside className="w-80 bg-gradient-to-b from-spooky-black via-slate-900 to-spooky-black border-l-3 border-neon-purple overflow-auto p-6 flex flex-col shadow-2xl shadow-neon-purple/30">
      <h2 className="text-2xl font-bold text-neon-orange mb-6 neon-glow-strong font-retro animate-glow-pulse">
        👻 AI Spirits
      </h2>

      {/* Loading state */}
      {isLoading && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-6xl mb-4 animate-float">👻</p>
            <p className="text-neon-green font-retro text-lg animate-pulse neon-glow">
              Summoning ghosts...
            </p>
          </div>
        </div>
      )}

      {/* Error state */}
      {!isLoading && error && (
        <div className="flex-1 flex items-center justify-center">
          <div className="haunted-card border-red-500 p-6 text-center">
            <p className="text-4xl mb-3">💀</p>
            <p className="text-red-400 font-retro text-sm neon-glow">
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Empty state */}
      {!isLoading && !error && !analysisData && (
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-6xl mb-4 animate-float">🕸️</p>
            <p className="text-neon-green font-retro text-lg animate-pulse neon-glow">
              No spirits here yet. Load a page to summon them.
            </p>
          </div>
        </div>
      )}

      {/* Content state with analysis results */}
      {!isLoading && !error && analysisData && (
        <div className="space-y-6">
          {/* Spookify Toggle */}
          <div className="flex gap-2 border-2 border-neon-purple p-1 shadow-lg shadow-neon-purple/30">
            <button
              onClick={() => !spookifyView && onToggleSpookify()}
              className={`flex-1 py-2 px-3 font-retro text-sm transition-all hover:scale-105 ${
                !spookifyView
                  ? 'bg-neon-purple text-white neon-glow shadow-lg shadow-neon-purple/50'
                  : 'text-gray-400 hover:text-neon-purple'
              }`}
            >
              Normal
            </button>
            <button
              onClick={() => spookifyView && onToggleSpookify()}
              className={`flex-1 py-2 px-3 font-retro text-sm transition-all hover:scale-105 ${
                spookifyView
                  ? 'bg-neon-orange text-white neon-glow shadow-lg shadow-neon-orange/50'
                  : 'text-gray-400 hover:text-neon-orange'
              }`}
            >
              Spookify 🎃
            </button>
          </div>

          {/* Spookify View */}
          {spookifyView && (
            <div className="haunted-card border-neon-orange p-5 animate-wobble-hover">
              <h3 className="text-lg font-bold text-neon-orange mb-3 font-retro neon-glow flex items-center gap-2">
                <span className="animate-float">🎃</span> Spookified
              </h3>
              <p className="text-gray-300 text-sm font-retro leading-relaxed">
                {analysisData.spookifiedDescription}
              </p>
            </div>
          )}

          {/* Normal View */}
          {!spookifyView && (
            <>
              {/* Summary Section */}
              <div className="haunted-card border-neon-green p-5 animate-wobble-hover">
                <h3 className="text-lg font-bold text-neon-green mb-3 font-retro neon-glow flex items-center gap-2">
                  <span className="animate-float">📜</span> Summary
                </h3>
                <p className="text-gray-300 text-sm font-retro leading-relaxed">
                  {analysisData.summary}
                </p>
              </div>

              {/* Haunted Score Section */}
              <div className="haunted-card border-neon-purple p-5 animate-wobble-hover">
                <h3 className="text-lg font-bold text-neon-purple mb-3 font-retro neon-glow flex items-center gap-2">
                  <span className="animate-float">💀</span> Haunted Score
                </h3>
                <div className="flex items-center justify-between gap-3">
                  <span className={`text-5xl font-bold font-retro ${getScoreColor(analysisData.hauntedScore)} ${getScoreGlowClass(analysisData.hauntedScore)}`}>
                    {analysisData.hauntedScore}/10
                  </span>
                  <div className="flex gap-1 flex-wrap">
                    {Array.from({ length: getGhostIconCount(analysisData.hauntedScore) }).map((_, i) => (
                      <span 
                        key={i} 
                        className="text-2xl animate-float" 
                        style={{ animationDelay: `${i * 0.2}s` }}
                      >
                        👻
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Spooky Highlights Section */}
              <div className="haunted-card border-neon-orange p-5 animate-wobble-hover">
                <h3 className="text-lg font-bold text-neon-orange mb-3 font-retro neon-glow flex items-center gap-2">
                  <span className="animate-float">🕸️</span> Spooky Highlights
                </h3>
                <ul className="space-y-2">
                  {analysisData.spookyHighlights.map((highlight, index) => (
                    <li key={index} className="text-gray-300 text-sm font-retro flex items-start gap-2 hover:text-neon-orange transition-colors">
                      <span className="text-neon-orange animate-glow-pulse" style={{ animationDelay: `${index * 0.3}s` }}>•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ghosted Ads Section - only show if ads exist */}
              {analysisData.ghostedAds.length > 0 && (
                <div className="haunted-card border-red-500 p-5 bg-red-900/30 animate-wobble-hover">
                  <h3 className="text-lg font-bold text-red-400 mb-3 font-retro neon-glow flex items-center gap-2">
                    <span className="animate-float">🚫</span> Ghosted Ads
                  </h3>
                  <ul className="space-y-2">
                    {analysisData.ghostedAds.map((ad, index) => (
                      <li key={index} className="text-gray-400 text-sm font-retro flex items-start gap-2 line-through opacity-60 hover:opacity-80 transition-opacity">
                        <span className="text-red-400">•</span>
                        <span>{ad}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </aside>
  );
}
