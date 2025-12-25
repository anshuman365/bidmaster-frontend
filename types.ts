
export enum UserRole {
  ADMIN = 'admin',
  COMPANY = 'company',
  BIDDER = 'bidder'
}

export enum AuctionStatus {
  DRAFT = 'draft',
  SCHEDULED = 'scheduled',
  LIVE = 'live',
  PAUSED = 'paused',
  ENDED = 'ended',
  CANCELLED = 'cancelled'
}

export interface Address {
  street?: string;
  city: string;
  state: string;
  zipcode?: string;
  country: string;
}

export interface User {
  id: string;
  email: string;
  role: UserRole;
  first_name: string;
  last_name: string;
  phone?: string;
  company_id?: string;
  is_verified: boolean;
  is_active: boolean;
  address?: Address;
  kyc_status: 'pending' | 'verified' | 'rejected';
}

/**
 * Added Company interface to fix import error in mockData.ts
 */
export interface Company {
  id: string;
  name: string;
  verification_status: 'pending' | 'verified' | 'rejected';
  rating: number;
}

export interface Auction {
  id: string;
  company_id: string;
  title: string;
  description: string;
  category: string;
  subcategory: string;
  item_details: {
    quantity: number;
    condition: 'new' | 'used' | 'refurbished';
    specifications: Record<string, any>;
    images: string[];
    documents?: string[];
  };
  auction_config: {
    type: 'english' | 'dutch' | 'sealed_bid' | 'reverse';
    start_price: number;
    reserve_price: number;
    bid_increment: number;
    buy_now_price?: number;
    duration_hours: number;
    auto_extension: number;
  };
  timing: {
    start_time: string;
    end_time: string;
    registration_deadline: string;
  };
  status: AuctionStatus;
  current_highest_bid: number;
  total_bids: number;
  total_bidders: number;
  winner_id?: string;
}

export interface Bid {
  id: string;
  auction_id: string;
  bidder_id: string;
  amount: number;
  type: 'manual' | 'auto' | 'proxy';
  status: 'active' | 'outbid' | 'winning' | 'retracted' | 'invalid';
  timestamp: string;
  is_winning: boolean;
}

export interface Payment {
  id: string;
  user_id: string;
  auction_id?: string;
  type: 'deposit' | 'winning_bid' | 'commission' | 'refund';
  amount: number;
  currency: string;
  status: 'pending' | 'processing' | 'completed' | 'failed' | 'refunded';
  payment_method: string;
  invoice_details?: {
    invoice_number: string;
    items: Array<{ description: string; amount: number }>;
    total_amount: number;
  };
  timestamp: string;
}