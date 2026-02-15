export interface Plan {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  maxListings: number;
  features: string[];
  isPopular?: boolean;
}

export interface Subscription {
  id: string;
  ownerId: string;
  planId: string;
  plan: Plan;
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
}
