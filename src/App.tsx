import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { MatchDetail } from './components/MatchDetail';
import { mockMatches } from './data';
import { Menu, AlertTriangle, Bell, Clock, Star, Settings, HelpCircle, Search, ChevronDown } from 'lucide-react';

export default function App() {
  const [matches, setMatches] = useState(mockMatches);
  const [selectedMatchId, setSelectedMatchId] = useState<string | null>(null);

  const selectedMatch = matches.find(m => m.id === selectedMatchId);

  const handleResolve = (id: string) => {
    setMatches(matches.map(m => m.id === id ? { ...m, status: 'Fully Matched' } : m));
    setSelectedMatchId(null);
  };

  return (
    <div className="flex flex-col h-screen bg-white font-sans text-sm">
      {/* Top Navigation Bar - Plex Theme */}
      <header className="flex items-center justify-between px-3 py-1.5 bg-[#E89C28] text-white shadow-sm z-20">
        <div className="flex items-center gap-4">
          <button className="p-1 hover:bg-white/20 rounded transition-colors">
            <Menu className="w-5 h-5" />
          </button>
          <div className="flex items-center h-6">
            <svg viewBox="0 0 100 30" className="h-full w-auto fill-current" xmlns="http://www.w3.org/2000/svg">
              {/* P */}
              <path d="M0 0h12.5c4.5 0 8 3.5 8 8s-3.5 8-8 8H5v14H0V0zm5 11h7.5c1.5 0 3-1.5 3-3s-1.5-3-3-3H5v6z" />
              {/* L */}
              <path d="M25 0h5v25h15v5H25V0z" />
              {/* E (represented by 3 black bars) */}
              <path d="M48 0h18v5H48V0z" fill="#000000" />
              <path d="M48 12.5h18v5H48v-5z" fill="#000000" />
              <path d="M48 25h18v5H48v-5z" fill="#000000" />
              {/* X */}
              <path d="M72 0h6l6.5 10.5L91 0h6l-9.5 15L100 30h-6l-7.5-12L79 30h-6l10-15L72 0z" />
            </svg>
          </div>
          <div className="h-6 w-px bg-white/30 mx-1"></div>
          <button className="flex items-center gap-1 hover:bg-white/20 px-2 py-1 rounded transition-colors text-sm">
            Pandiya, Vinod <ChevronDown className="w-4 h-4" />
          </button>
          <div className="h-6 w-px bg-white/30 mx-1"></div>
          <button className="flex items-center gap-1 hover:bg-white/20 px-2 py-1 rounded transition-colors text-sm">
            EDGE Enterprises <ChevronDown className="w-4 h-4" />
          </button>
          <div className="h-6 w-px bg-white/30 mx-1"></div>
          <span className="text-sm font-medium px-2">AP Automation</span>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-1.5 hover:bg-white/20 rounded transition-colors">
            <AlertTriangle className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-white/20 rounded transition-colors">
            <Bell className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-white/20 rounded transition-colors">
            <Clock className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-white/20 rounded transition-colors">
            <Star className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-white/20 rounded transition-colors">
            <Settings className="w-4 h-4" />
          </button>
          <button className="p-1.5 hover:bg-white/20 rounded transition-colors">
            <HelpCircle className="w-4 h-4" />
          </button>
          
          <div className="relative ml-2">
            <input 
              type="text" 
              placeholder="Go to..." 
              className="bg-white/20 border border-white/30 text-white placeholder-white/70 rounded px-3 py-1 text-sm focus:outline-none focus:bg-white focus:text-gray-900 focus:placeholder-gray-500 w-48"
            />
            <Search className="w-4 h-4 absolute right-2 top-1.5 text-white/70" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative flex flex-col">
        {selectedMatch ? (
          <MatchDetail 
            match={selectedMatch} 
            onBack={() => setSelectedMatchId(null)} 
            onResolve={handleResolve}
          />
        ) : (
          <Dashboard 
            matches={matches} 
            onSelectMatch={setSelectedMatchId} 
          />
        )}
      </main>
    </div>
  );
}
