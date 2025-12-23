import React from 'react';
import { ViewState } from '../types';
import { Menu, Plus, Search, MapPin } from 'lucide-react';

interface HeaderProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  locationName: string;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, locationName }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo Area */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => setView('home')}
        >
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
            M
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-bold text-gray-900 leading-tight">Mami Coker</h1>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <MapPin size={10} />
              <span className="truncate max-w-[120px]">{locationName || 'Detecting...'}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          {currentView !== 'search' && (
            <button 
              onClick={() => setView('search')}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
              aria-label="Search"
            >
              <Search size={22} />
            </button>
          )}
          
          {currentView !== 'create-profile' && (
            <button 
              onClick={() => setView('create-profile')}
              className="hidden sm:flex items-center gap-1 bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-full font-medium text-sm transition-all shadow-lg hover:shadow-brand-200"
            >
              <Plus size={16} />
              <span>Join as Pro</span>
            </button>
          )}

          {/* Mobile Plus Icon if view is home */}
          {currentView === 'home' && (
             <button 
             onClick={() => setView('create-profile')}
             className="sm:hidden p-2 text-brand-600 hover:bg-brand-50 rounded-full"
           >
             <Plus size={24} />
           </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;