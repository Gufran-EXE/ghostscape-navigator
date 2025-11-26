import { FetchPageResponse } from '../types/api';

interface WebViewProps {
  url: string;
  isLoading: boolean;
  pageData: FetchPageResponse | null;
  error: string | null;
  loadingMessage?: string;
}

export default function WebView({ url, isLoading, pageData, error, loadingMessage }: WebViewProps) {
  // Empty state: no URL provided
  if (!url && !isLoading && !pageData && !error) {
    return (
      <div className="flex-1 bg-gradient-to-br from-spooky-black via-slate-900 to-spooky-black border-r-3 border-spooky-purple overflow-auto p-6">
        <div className="text-center text-gray-500 mt-20">
          <p className="text-6xl mb-4 animate-float">🕸️</p>
          <p className="text-xl font-retro neon-glow text-neon-green">Enter a URL to begin your haunted journey...</p>
        </div>
      </div>
    );
  }

  // Loading state: show spinner with spooky message
  if (isLoading) {
    return (
      <div className="flex-1 bg-gradient-to-br from-spooky-black via-slate-900 to-spooky-black border-r-3 border-spooky-purple overflow-auto p-6">
        <div className="text-neon-green text-center text-xl font-retro mt-20">
          <p className="text-6xl mb-4 animate-float">👻</p>
          <p className="neon-glow animate-pulse">{loadingMessage || 'Summoning page from the digital afterlife...'}</p>
        </div>
      </div>
    );
  }

  // Error state: display spooky error message
  if (error) {
    return (
      <div className="flex-1 bg-gradient-to-br from-spooky-black via-slate-900 to-spooky-black border-r-3 border-spooky-purple overflow-auto p-6">
        <div className="text-center text-neon-orange mt-20">
          <p className="text-6xl mb-4 animate-wobble">💀</p>
          <p className="text-xl font-retro mb-4 neon-glow">{error}</p>
          <p className="text-gray-500 text-sm font-retro">The spirits are having trouble with this one...</p>
        </div>
      </div>
    );
  }

  // Content state: display page data
  if (pageData) {
    return (
      <div className="flex-1 bg-gradient-to-br from-spooky-black via-slate-900 to-spooky-black border-r-3 border-spooky-purple overflow-auto p-6">
        {/* Page Title */}
        <div className="mb-6">
          <h1 className="text-neon-green text-3xl font-retro mb-4 neon-glow-strong animate-glow-pulse">
            {pageData.title}
          </h1>
        </div>

        {/* Source URL */}
        <div className="mb-6">
          <p className="text-neon-orange text-sm font-retro mb-2 neon-glow">Source URL:</p>
          <p className="text-gray-300 font-retro text-base break-all haunted-card border-neon-green p-4">
            {pageData.url}
          </p>
        </div>

        {/* Server-side analysis note */}
        <div className="mb-6 haunted-card border-neon-purple p-4">
          <p className="text-neon-purple text-sm font-retro neon-glow flex items-center gap-2">
            <span className="animate-float">🔮</span>
            This page has been analyzed server-side by our haunted AI spirits
          </p>
        </div>

        {/* Text Snippet */}
        <div className="haunted-card border-gray-700 p-5">
          <p className="text-gray-400 text-xs font-retro mb-3 uppercase neon-glow">Content Preview:</p>
          <div className="text-gray-300 font-retro text-base leading-relaxed whitespace-pre-wrap max-h-96 overflow-y-auto custom-scrollbar">
            {pageData.text.substring(0, 1000)}
            {pageData.text.length > 1000 && '...'}
          </div>
        </div>
      </div>
    );
  }

  // Fallback state
  return (
    <div className="flex-1 bg-gradient-to-br from-spooky-black via-slate-900 to-spooky-black border-r-3 border-spooky-purple overflow-auto p-6">
      <div className="text-center text-gray-500 mt-20">
        <p className="text-6xl mb-4 animate-float">🎃</p>
        <p className="text-xl font-retro neon-glow">No content available</p>
      </div>
    </div>
  );
}
