import { useState } from 'react';
import BrowserChrome from '../components/BrowserChrome';
import AISidebar from '../components/AISidebar';
import WebView from '../components/WebView';
import { fetchPage } from '../api/fetchPage';
import { analyzePage } from '../api/analyzePage';
import { getSpookyLoadingMessage } from '../utils/spookyMessages';
import type { FetchPageResponse, AnalyzePageResponse } from '../types/api';

export default function Browser() {
  // State management
  const [currentUrl, setCurrentUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [pageData, setPageData] = useState<FetchPageResponse | null>(null);
  const [analysisData, setAnalysisData] = useState<AnalyzePageResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [spookifyView, setSpookifyView] = useState(false);

  // URL change handler
  const handleUrlChange = (url: string) => {
    setCurrentUrl(url);
  };

  // Navigate handler (Go button click)
  const handleNavigate = async () => {
    if (!currentUrl.trim()) return;

    // Duplicate request prevention - check if already loading
    if (isLoading) {
      console.log('Request already in progress, ignoring duplicate navigation');
      return;
    }

    // Reset state and start loading
    setIsLoading(true);
    setError(null);
    setPageData(null);
    setAnalysisData(null);
    setLoadingMessage(getSpookyLoadingMessage());

    try {
      // Step 1: Fetch the page
      const fetchResult = await fetchPage(currentUrl);

      // Check for fetch error
      if ('error' in fetchResult) {
        setError(fetchResult.error);
        setLoadingMessage('');
        setIsLoading(false);
        return;
      }

      // Store page data
      setPageData(fetchResult);

      // Update loading message for analysis phase
      setLoadingMessage(getSpookyLoadingMessage());

      // Step 2: Analyze the page content
      const analysisResult = await analyzePage(fetchResult.text, fetchResult.url);

      // Check for analysis error
      if ('error' in analysisResult) {
        setError(analysisResult.error);
        setLoadingMessage('');
        setIsLoading(false);
        return;
      }

      // Store analysis data
      setAnalysisData(analysisResult);
      setLoadingMessage('');
      setIsLoading(false);
    } catch (error) {
      // Catch any unexpected errors
      console.error('Unexpected error during navigation:', error);
      setError('This page is too haunted to analyze! 🎃');
      setLoadingMessage('');
      setIsLoading(false);
    }
  };

  // Sidebar toggle handler
  const handleToggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Spookify toggle handler
  const handleToggleSpookify = () => {
    setSpookifyView((prev) => !prev);
  };

  return (
    <div className="h-screen bg-spooky-black flex flex-col">
      {/* BrowserChrome at top */}
      <BrowserChrome
        currentUrl={currentUrl}
        onUrlChange={handleUrlChange}
        onNavigate={handleNavigate}
        onToggleSidebar={handleToggleSidebar}
        isSidebarOpen={isSidebarOpen}
      />

      {/* Main layout container with left sidebar, WebView center, AISidebar right */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left sidebar with bookmarks */}
        <aside className="w-48 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r-3 border-neon-green overflow-auto p-4 shadow-lg shadow-neon-green/20">
          <h2 className="text-lg font-bold text-neon-green mb-4 font-retro neon-glow-strong animate-glow-pulse">
            📚 Bookmarks
          </h2>

          {/* Cursed Sites section */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-neon-orange mb-2 font-retro border-b-2 border-neon-orange pb-1 neon-glow">
              🕷️ Cursed Sites
            </h3>
            <ul className="space-y-1 text-xs font-retro text-gray-400">
              <li className="hover:text-neon-green hover:neon-glow cursor-pointer transition-all hover:scale-105 hover:translate-x-1">
                • The Haunted Archive
              </li>
              <li className="hover:text-neon-green hover:neon-glow cursor-pointer transition-all hover:scale-105 hover:translate-x-1">
                • Ghost Protocol
              </li>
              <li className="hover:text-neon-green hover:neon-glow cursor-pointer transition-all hover:scale-105 hover:translate-x-1">
                • Phantom Forums
              </li>
            </ul>
          </div>

          {/* Dark Docs section */}
          <div className="mb-6">
            <h3 className="text-sm font-bold text-spooky-purple-light mb-2 font-retro border-b-2 border-spooky-purple pb-1 neon-glow">
              📜 Dark Docs
            </h3>
            <ul className="space-y-1 text-xs font-retro text-gray-400">
              <li className="hover:text-neon-green hover:neon-glow cursor-pointer transition-all hover:scale-105 hover:translate-x-1">
                • Necromancer's Guide
              </li>
              <li className="hover:text-neon-green hover:neon-glow cursor-pointer transition-all hover:scale-105 hover:translate-x-1">
                • Spectral Specs
              </li>
              <li className="hover:text-neon-green hover:neon-glow cursor-pointer transition-all hover:scale-105 hover:translate-x-1">
                • Cryptic Code
              </li>
            </ul>
          </div>
        </aside>

        {/* WebView center */}
        <WebView 
          url={currentUrl} 
          isLoading={isLoading} 
          pageData={pageData}
          error={error}
          loadingMessage={loadingMessage}
        />

        {/* AISidebar right */}
        <AISidebar 
          isOpen={isSidebarOpen} 
          isLoading={isLoading}
          analysisData={analysisData}
          spookifyView={spookifyView}
          onToggleSpookify={handleToggleSpookify}
          error={error}
        />
      </div>
    </div>
  );
}
