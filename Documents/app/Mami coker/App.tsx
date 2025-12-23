import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import FreelancerCard from './components/FreelancerCard';
import ProfileForm from './components/ProfileForm';
import SearchModal from './components/SearchModal';
import { Freelancer, ViewState, TradeCategory } from './types';
import { INITIAL_FREELANCERS } from './services/mockData';
import { MapPin, FilterX } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [locationName, setLocationName] = useState<string>('Searching...');
  
  // Search State
  const [activeCategory, setActiveCategory] = useState<TradeCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Load initial data
  useEffect(() => {
    // Check local storage
    const saved = localStorage.getItem('mami-coker-freelancers');
    if (saved) {
      setFreelancers(JSON.parse(saved));
    } else {
      setFreelancers(INITIAL_FREELANCERS);
    }

    // Mock geolocation for UX
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setLocationName('Lagos, Nigeria'); // Mock success result
        },
        () => {
          setLocationName('Unknown Location');
        }
      );
    }
  }, []);

  // Filter Logic
  const filteredFreelancers = useMemo(() => {
    return freelancers.filter(f => {
      // Category Match
      if (activeCategory && f.category !== activeCategory) return false;
      
      // Text Match (Name, Description, Location)
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return (
          f.name.toLowerCase().includes(q) ||
          f.description.toLowerCase().includes(q) ||
          f.location.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [freelancers, activeCategory, searchQuery]);

  const handleCreateProfile = (newFreelancer: Freelancer) => {
    const updated = [newFreelancer, ...freelancers];
    setFreelancers(updated);
    localStorage.setItem('mami-coker-freelancers', JSON.stringify(updated));
    setView('home');
    // Reset filters to show new profile
    setActiveCategory(null);
    setSearchQuery('');
  };

  const handleSearch = (query: string, category: TradeCategory | null) => {
    setSearchQuery(query);
    setActiveCategory(category);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setActiveCategory(null);
  };

  return (
    <div className="min-h-screen pb-20">
      <Header 
        currentView={view} 
        setView={setView} 
        locationName={locationName}
      />

      <main className="max-w-3xl mx-auto px-4 py-6">
        
        {/* VIEW: Home (Feed) */}
        {view === 'home' && (
          <div className="space-y-6">
            
            {/* Active Filters Display */}
            {(activeCategory || searchQuery) && (
              <div className="flex items-center justify-between bg-brand-50 border border-brand-100 p-3 rounded-xl">
                <div className="text-sm text-brand-900">
                  Showing results for: <span className="font-bold">{activeCategory || 'All Categories'}</span>
                  {searchQuery && <span> matching "{searchQuery}"</span>}
                </div>
                <button 
                  onClick={clearFilters}
                  className="p-1 hover:bg-brand-100 rounded-full text-brand-700"
                >
                  <FilterX size={18} />
                </button>
              </div>
            )}

            {/* Category Pills (Only show if no active search context to avoid clutter) */}
            {!searchQuery && !activeCategory && (
              <div className="overflow-x-auto no-scrollbar pb-2">
                <div className="flex gap-2 w-max">
                  {Object.values(TradeCategory).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
                      className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                        activeCategory === cat 
                          ? 'bg-brand-600 text-white border-brand-600' 
                          : 'bg-white text-gray-600 border-gray-200 hover:border-brand-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* List */}
            <div className="space-y-4">
              {filteredFreelancers.length > 0 ? (
                filteredFreelancers.map(freelancer => (
                  <FreelancerCard key={freelancer.id} freelancer={freelancer} />
                ))
              ) : (
                <div className="text-center py-20 opacity-60">
                  <div className="mb-4 flex justify-center">
                    <MapPin size={48} className="text-gray-300" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900">No pros found nearby</h3>
                  <p className="text-gray-500">Try adjusting your search filters.</p>
                  <button 
                    onClick={clearFilters}
                    className="mt-4 text-brand-600 font-semibold"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW: Create Profile */}
        {view === 'create-profile' && (
          <ProfileForm 
            onSave={handleCreateProfile} 
            onCancel={() => setView('home')} 
          />
        )}

        {/* VIEW: Search Overlay */}
        {view === 'search' && (
          <SearchModal 
            onSearch={handleSearch}
            onClose={() => setView('home')}
          />
        )}
      </main>
    </div>
  );
};

export default App;