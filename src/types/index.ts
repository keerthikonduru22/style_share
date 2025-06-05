export interface User {
  id: string;
  username: string;
  name: string;
  avatar: string;
  bio: string;
  followers: number;
  following: number;
  commission: number;
}

export interface Brand {
  id: string;
  name: string;
  logo?: string;
}

export interface OutfitPost {
  id: string;
  userId: string;
  user?: User;
  image: string;
  description: string;
  likes: number;
  comments: number;
  timestamp: string;
  brands: Brand[];
  affiliateLinks: AffiliateLink[];
  saved: boolean;
  liked: boolean;
}

export interface AffiliateLink {
  id: string;
  brandId: string;
  url: string;
  productName: string;
  price: number;
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  content: string;
  timestamp: string;
}