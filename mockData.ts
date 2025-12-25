
import { Auction, AuctionStatus, User, UserRole, Company } from './types';

// Fixed missing is_active property
export const currentUser: User = {
  id: 'user-1',
  email: 'john.doe@example.com',
  role: UserRole.BIDDER,
  first_name: 'John',
  last_name: 'Doe',
  is_verified: true,
  is_active: true,
  kyc_status: 'verified'
};

export const companies: Company[] = [
  { id: 'comp-1', name: 'Global Logistics Corp', verification_status: 'verified', rating: 4.8 },
  { id: 'comp-2', name: 'BuildRight Construction', verification_status: 'verified', rating: 4.5 },
];

export const auctions: Auction[] = [
  {
    id: 'auc-1',
    company_id: 'comp-1',
    title: 'Caterpillar 320D Excavator',
    description: 'Highly efficient heavy machinery, 2020 model with only 1200 working hours. Fully serviced and ready for operation.',
    category: 'machinery',
    subcategory: 'excavators',
    item_details: {
      quantity: 1, // Fixed missing quantity
      condition: 'used',
      specifications: { brand: 'Caterpillar', year: 2020, hours: 1200 },
      images: ['https://picsum.photos/seed/cat/800/600']
    },
    auction_config: {
      type: 'english',
      start_price: 1500000,
      reserve_price: 1800000,
      bid_increment: 25000,
      duration_hours: 48,
      auto_extension: 5 // Fixed missing auto_extension
    },
    timing: {
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 86400000).toISOString(),
      registration_deadline: new Date().toISOString() // Fixed missing registration_deadline
    },
    status: AuctionStatus.LIVE,
    current_highest_bid: 1625000,
    total_bids: 12,
    total_bidders: 5
  },
  {
    id: 'auc-2',
    company_id: 'comp-2',
    title: 'Downtown Office Complex - Floor 4',
    description: 'Prime commercial real estate in the heart of the business district. Modern amenities and dedicated parking.',
    category: 'property',
    subcategory: 'commercial',
    item_details: {
      quantity: 1, // Fixed missing quantity
      condition: 'new',
      specifications: { area: '5000 sqft', amenities: 'A grade' },
      images: ['https://picsum.photos/seed/office/800/600']
    },
    auction_config: {
      type: 'english',
      start_price: 50000000,
      reserve_price: 65000000,
      bid_increment: 500000,
      duration_hours: 120,
      auto_extension: 10 // Fixed missing auto_extension
    },
    timing: {
      start_time: new Date(Date.now() + 172800000).toISOString(),
      end_time: new Date(Date.now() + 604800000).toISOString(),
      registration_deadline: new Date(Date.now() + 86400000).toISOString() // Fixed missing registration_deadline
    },
    status: AuctionStatus.SCHEDULED,
    current_highest_bid: 0,
    total_bids: 0,
    total_bidders: 0
  },
  {
    id: 'auc-3',
    company_id: 'comp-1',
    title: 'Bulk Industrial Raw Material (Steel)',
    description: 'Grade-A industrial steel sheets, 50 tons. Perfect for manufacturing plants.',
    category: 'goods',
    subcategory: 'industrial',
    item_details: {
      quantity: 50, // Fixed missing quantity
      condition: 'new',
      specifications: { weight: '50 tons', grade: 'A-36' },
      images: ['https://picsum.photos/seed/steel/800/600']
    },
    auction_config: {
      type: 'dutch',
      start_price: 2500000,
      reserve_price: 2000000,
      bid_increment: 10000,
      duration_hours: 24,
      auto_extension: 0 // Fixed missing auto_extension
    },
    timing: {
      start_time: new Date().toISOString(),
      end_time: new Date(Date.now() + 43200000).toISOString(),
      registration_deadline: new Date().toISOString() // Fixed missing registration_deadline
    },
    status: AuctionStatus.LIVE,
    current_highest_bid: 2400000,
    total_bids: 4,
    total_bidders: 3
  }
];

export const platformStats = {
  total_users: 12450,
  active_users: 482,
  total_auctions: 1560,
  live_auctions: 42,
  revenue: [
    { month: 'Jan', amount: 2000000 },
    { month: 'Feb', amount: 2500000 },
    { month: 'Mar', amount: 3100000 },
    { month: 'Apr', amount: 2800000 },
    { month: 'May', amount: 3500000 },
    { month: 'Jun', amount: 4200000 },
  ],
  category_distribution: [
    { name: 'Machinery', value: 40 },
    { name: 'Vehicles', value: 25 },
    { name: 'Property', value: 20 },
    { name: 'Goods', value: 15 },
  ]
};