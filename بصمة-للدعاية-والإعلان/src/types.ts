export interface PortfolioItem {
  id: string;
  title: string;
  imageUrl: string;
  category: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface SocialPost {
  id: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  content: string;
  avatarUrl: string;
}
