import React from 'react';
import { Freelancer } from '../types';
import { Star, MessageCircle, ShieldCheck, MapPin } from 'lucide-react';

interface FreelancerCardProps {
  freelancer: Freelancer;
}

const FreelancerCard: React.FC<FreelancerCardProps> = ({ freelancer }) => {
  // Generate a consistent random image based on ID
  const imageUrl = `https://picsum.photos/seed/${freelancer.id}/200/200`;

  const handleWhatsapp = () => {
    const message = `Hello ${freelancer.name}, I found your profile on Mami Coker and I would like to enquire about your services.`;
    window.open(`https://wa.me/${freelancer.whatsapp}?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col gap-3">
      <div className="flex items-start gap-4">
        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <img 
            src={imageUrl} 
            alt={freelancer.name} 
            className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-sm"
          />
          {freelancer.isVerified && (
            <div className="absolute -bottom-1 -right-1 bg-blue-500 text-white p-0.5 rounded-full border-2 border-white" title="Verified Pro">
              <ShieldCheck size={12} fill="currentColor" />
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex justify-between items-start">
            <h3 className="text-base font-bold text-gray-900 truncate">{freelancer.name}</h3>
            <div className="flex items-center gap-1 bg-yellow-50 px-1.5 py-0.5 rounded text-yellow-700 text-xs font-semibold">
              <Star size={10} fill="currentColor" />
              <span>{freelancer.rating}</span>
            </div>
          </div>
          
          <p className="text-brand-600 text-xs font-medium uppercase tracking-wide mb-1">
            {freelancer.category}
          </p>
          
          <p className="text-gray-500 text-sm line-clamp-2 leading-snug mb-2">
            {freelancer.description}
          </p>

          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <MapPin size={10} />
              {freelancer.location}
            </span>
            <span>•</span>
            <span>{freelancer.distance} away</span>
          </div>
        </div>
      </div>

      {/* Actions */}
      <button 
        onClick={handleWhatsapp}
        className="w-full mt-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-2.5 rounded-xl font-medium transition-colors"
      >
        <MessageCircle size={18} />
        <span>Chat on WhatsApp</span>
      </button>
    </div>
  );
};

export default FreelancerCard;