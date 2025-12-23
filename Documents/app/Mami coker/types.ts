export enum TradeCategory {
  PLUMBING = "Plumbing",
  ELECTRICAL = "Electrical",
  CARPENTRY = "Carpentry",
  BEAUTY = "Beauty & Makeup",
  TECH = "Tech Support",
  CLEANING = "Cleaning",
  CATERING = "Catering",
  OTHER = "Other"
}

export interface Freelancer {
  id: string;
  name: string;
  category: TradeCategory;
  description: string;
  whatsapp: string;
  location: string;
  rating: number;
  reviewCount: number;
  isVerified: boolean;
  distance?: string; // Mock distance for display
  joinedDate: string;
}

export interface SearchFilters {
  query: string;
  category?: TradeCategory;
}

export type ViewState = 'home' | 'create-profile' | 'search';