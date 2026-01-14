
export interface NavItem {
  label: string;
  path: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: string;
  title: string;
}

export interface HairstyleSuggestion {
  name: string;
  description: string;
  matchScore: number;
}

export interface AIAnalysisResult {
  faceShape: string;
  characteristics: string[];
  suggestions: HairstyleSuggestion[];
}

export interface Booking {
  id: string;
  name: string;
  email: string;
  protocol: string;
  message: string;
  timestamp: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED';
}
