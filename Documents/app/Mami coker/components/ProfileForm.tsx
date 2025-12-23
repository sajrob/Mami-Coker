import React, { useState } from 'react';
import { Freelancer, TradeCategory } from '../types';
import { enhanceBio } from '../services/geminiService';
import { Sparkles, Loader2, Save, X } from 'lucide-react';

interface ProfileFormProps {
  onSave: (freelancer: Freelancer) => void;
  onCancel: () => void;
}

const ProfileForm: React.FC<ProfileFormProps> = ({ onSave, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: TradeCategory.OTHER,
    location: '',
    whatsapp: '',
    description: ''
  });

  const handleEnhanceBio = async () => {
    if (!formData.description || !formData.name) return;
    
    setLoading(true);
    const enhanced = await enhanceBio(formData.description, formData.name, formData.category);
    setFormData(prev => ({ ...prev, description: enhanced }));
    setLoading(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newFreelancer: Freelancer = {
      id: Date.now().toString(),
      name: formData.name,
      category: formData.category,
      location: formData.location,
      whatsapp: formData.whatsapp.replace(/\D/g, ''), // Strip non-numeric
      description: formData.description,
      rating: 5.0, // New users start high? or 0. Let's give them a boost.
      reviewCount: 0,
      isVerified: false,
      joinedDate: new Date().toISOString(),
      distance: '0.1 km' // Self is always close
    };
    onSave(newFreelancer);
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
      <div className="bg-brand-600 px-6 py-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Create Profile</h2>
        <p className="text-brand-100 text-sm">Join Mami Coker to find clients in your area.</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-5">
        
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name or Business Name</label>
          <input
            required
            type="text"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
            placeholder="e.g. John's Electric"
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Trade / Service</label>
          <select
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
            value={formData.category}
            onChange={e => setFormData({...formData, category: e.target.value as TradeCategory})}
          >
            {Object.values(TradeCategory).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">City / Neighborhood</label>
          <input
            required
            type="text"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="e.g. Surulere, Lagos"
            value={formData.location}
            onChange={e => setFormData({...formData, location: e.target.value})}
          />
        </div>

        {/* WhatsApp */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
          <div className="relative">
            <span className="absolute left-4 top-3.5 text-gray-400 font-medium">+</span>
            <input
              required
              type="tel"
              className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="234 800 000 0000"
              value={formData.whatsapp}
              onChange={e => setFormData({...formData, whatsapp: e.target.value})}
            />
          </div>
          <p className="text-xs text-gray-400 mt-1">Clients will contact you via WhatsApp directly.</p>
        </div>

        {/* Description & AI */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-sm font-medium text-gray-700">Bio / Services</label>
            <button
              type="button"
              onClick={handleEnhanceBio}
              disabled={loading || !formData.description}
              className="flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={12} /> : <Sparkles size={12} />}
              AI Polish
            </button>
          </div>
          <textarea
            required
            rows={3}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder="I fix pipes and unblock drains..."
            value={formData.description}
            onChange={e => setFormData({...formData, description: e.target.value})}
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 text-gray-600 font-medium hover:bg-gray-50 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 bg-brand-600 hover:bg-brand-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-brand-200 transition-all flex justify-center items-center gap-2"
          >
            <Save size={18} />
            Create Profile
          </button>
        </div>

      </form>
    </div>
  );
};

export default ProfileForm;