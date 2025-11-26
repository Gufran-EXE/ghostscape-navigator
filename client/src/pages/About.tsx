import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="min-h-screen text-neon-green p-8 font-retro">
      <div className="max-w-4xl mx-auto relative z-10">
        <Link to="/" className="text-neon-orange hover:text-neon-green hover:neon-glow transition-all mb-8 inline-block hover:scale-105">
          ← Back to Home
        </Link>
        
        <h1 className="text-5xl font-bold mb-8 neon-glow-strong font-retro animate-glow-pulse">About Ghostscape Navigator</h1>
        
        <div className="space-y-6 text-lg font-retro">
          <section className="haunted-card border-neon-green p-6 animate-wobble-hover">
            <h2 className="text-3xl text-neon-orange mb-4 font-retro neon-glow flex items-center gap-2">
              <span className="animate-float">🎃</span> What is Ghostscape Navigator?
            </h2>
            <p className="text-gray-300 font-retro leading-relaxed">
              Ghostscape Navigator resurrects the iconic Netscape Navigator from the 90s,
              but with a spooky Halloween twist and modern AI capabilities. Built for the
              Kiroween 2025 Hackathon (Resurrection category), this project brings the nostalgia
              of 90s web browsing into 2025 with LLM-powered features wrapped in a haunted, retro interface.
            </p>
          </section>

          <section className="haunted-card border-neon-orange p-6 animate-wobble-hover">
            <h2 className="text-3xl text-neon-orange mb-4 font-retro neon-glow flex items-center gap-2">
              <span className="animate-float">🕸️</span> Resurrecting the 90s Browser Style
            </h2>
            <p className="text-gray-300 mb-3 font-retro leading-relaxed">
              We've faithfully recreated the classic Netscape Navigator aesthetic with modern web technologies:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 font-retro">
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Chunky borders:</strong> 2-3px solid borders with neon colors, just like the old days</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Browser chrome:</strong> Classic URL bar with Go button, back/forward navigation</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Monospace fonts:</strong> Courier New for that authentic retro terminal feel</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Neon glow effects:</strong> Text shadows and glowing accents that scream 90s web design</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Sidebar bookmarks:</strong> Left panel with "Cursed Sites" and "Dark Docs" folders</li>
            </ul>
            <p className="text-gray-300 mt-3 font-retro leading-relaxed">
              Every pixel is designed to transport you back to 1995, but with the power of 2025 AI under the hood.
            </p>
          </section>

          <section className="haunted-card border-spooky-purple p-6 animate-wobble-hover">
            <h2 className="text-3xl text-neon-orange mb-4 font-retro neon-glow flex items-center gap-2">
              <span className="animate-float">🤖</span> AI Features: Summarize & Haunt-Check
            </h2>
            <p className="text-gray-300 mb-3 font-retro leading-relaxed">
              Our AI sidebar brings modern intelligence to the retro interface:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 font-retro">
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Summarize:</strong> Get instant AI-powered summaries of any webpage</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Haunt-Check:</strong> Rate how spooky or haunted a page is on a 0-10 scale</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Ad Ghosting:</strong> Detect and visually "ghost out" advertisements with transparency</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Spookify Mode:</strong> Rewrite page content in horror/Halloween style using AI</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Highlight Key Points:</strong> Extract the most important information from any page</li>
            </ul>
            <p className="text-gray-300 mt-3 font-retro leading-relaxed">
              Powered by OpenAI's GPT models, the AI haunts every page you visit with helpful insights.
            </p>
          </section>

          <section className="haunted-card border-neon-green p-6 animate-wobble-hover">
            <h2 className="text-3xl text-neon-orange mb-4 font-retro neon-glow flex items-center gap-2">
              <span className="animate-float">🛠️</span> Built with Kiro
            </h2>
            <p className="text-gray-300 mb-3 font-retro leading-relaxed">
              This entire project was developed using Kiro's powerful development workflow:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 font-retro">
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Specs:</strong> Formal requirements and design documents guided every feature implementation</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Steering:</strong> Custom steering rules ensured consistent code style and architecture</li>
              <li className="hover:text-neon-green transition-colors"><strong className="text-neon-green neon-glow">Hooks:</strong> Automated workflows kept the codebase clean and tested throughout development</li>
            </ul>
            <p className="text-gray-300 mt-3 font-retro leading-relaxed">
              Kiro's spec-driven development approach helped us build a complex, multi-feature application
              with confidence and clarity. Every component, every route, every AI feature was planned,
              designed, and implemented following a rigorous specification process.
            </p>
          </section>
        </div>

        <div className="mt-12">
          <Link
            to="/browser"
            className="px-8 py-4 bg-gradient-to-r from-spooky-purple to-spooky-purple-light hover:from-spooky-purple-light hover:to-spooky-purple border-3 border-neon-green text-neon-green font-bold text-xl inline-block transition-all neon-glow-hover font-retro hover:scale-110 shadow-lg shadow-neon-green/50"
          >
            TRY IT NOW 👻
          </Link>
        </div>
      </div>
    </div>
  );
}
