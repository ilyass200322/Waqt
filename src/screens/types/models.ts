
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  isCreator: boolean;
}

export type NeedType = 'material' | 'volunteer' | 'financial';

export interface CampaignNeed {
  id: string;
  type: NeedType;
  title: string; // e.g., "Meal", "Driver"
  quantityRequired: number;
  quantityFulfilled: number;
  unit?: string; // "meals", "people"
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Campaign {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  startDate: string;
  endDate: string;
  status: 'active' | 'completed';
  needs: CampaignNeed[];
  location: Coordinates;
  locationName: string;
  imageUrl?: string;
  updates: CampaignUpdate[];
}

export interface CampaignUpdate {
  id: string;
  date: string;
  content: string;
  imageUrl?: string;
}

export interface Engagement {
  id: string;
  campaignId: string;
  userId: string;
  needId: string;
  quantity: number;
  date: string; // For volunteer, the date of engagement
  status: 'pending' | 'confirmed';
}
