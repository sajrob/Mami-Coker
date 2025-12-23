import React, { useState, useEffect } from 'react';
import { Search, Loader2, X } from 'lucide-react';
import { TradeCategory } from '../types';
import { parseSearchIntent } from '../services/geminiService';

interface SearchModalProps {
  onSearch: (query: string, category: TradeCategory | null) => void;
  onClose: () => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ onSearch, onClose }) => {
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Focus input on mount
  useEffect(() => {
    const el = document.getElementById('search-input');
    if (el) el.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setIsProcessing(true);
    
    // Use Gemini to understand what user is asking for
    const { category, keywords } = await parseSearchIntent(input);
    
    // Pass back the refined search terms
    // If Gemini found specific keywords, use those for the text search, otherwise use original input
    const searchQuery = keywords.length > 0 ? keywords.join(' ') : input;
    
    onSearch(searchQuery, category);
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-sm">
      <div className="max-w-3xl mx-auto px-4 pt-4">
        <div className="flex justify-end mb-4">
          <button onClick={onClose} className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
            <X size={28} />
          </button>
        </div>

        <div className="flex flex-col gap-6 mt-10">
          <h2 className="text-3xl font-bold text-gray-800 text-center">
            Find help nearby
          </h2>
          
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={24} />
              <input
                id="search-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="e.g. 'I need a plumber for a leak'"
                className="w-full pl-14 pr-4 py-5 rounded-2xl border-2 border-gray-100 focus:border-brand-500 focus:ring-4 focus:ring-brand-100 outline-none text-lg shadow-sm"
              />
              <button 
                type="submit"
                disabled={isProcessing}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-600 text-white p-2.5 rounded-xl disabled:opacity-70"
              >
                {isProcessing ? <Loader2 className="animate-spin" /> : <Search />}
              </button>
            </div>
            <p className="text-center text-gray-400 text-sm mt-3">
              Try natural language: "Makeup artist for a wedding in Ikeja"
            </p>
          </form>

          {/* Quick Categories */}
          <div className="mt-8">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 text-center">Popular Categories</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[TradeCategory.PLUMBING, TradeCategory.ELECTRICAL, TradeCategory.BEAUTY, TradeCategory.CATERING].map(cat => (
                <button
                  key={cat}
                  onClick={() => {
                    onSearch('', cat);
                    onClose();
                  }}
                  className="px-4 py-2 bg-gray-50 hover:bg-brand-50 text-gray-700 hover:text-brand-700 rounded-full border border-gray-200 transition-colors text-sm"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;