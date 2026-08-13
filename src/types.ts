export interface WeightVariant {
  id: string;
  label: string;
  grams: number;
  price: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: string; // matches Category.id
  description: string;
  image: string;
  origin?: string | null;
  featured?: boolean;
  keywords: string[];
  weights: WeightVariant[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
  // Included for cached UI performance, synchronized with dataset
  product: Product;
  selectedWeight: WeightVariant;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  notes?: string;
}

export interface SiteConfig {
  brandName: string;
  shortName: string;
  description: string;
  currency: string;
  whatsappNumber: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  instagram: string;
  twitter: string;
  snapchat: string;
  googleMapsUrl: string;
}
