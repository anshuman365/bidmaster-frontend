
import { User, UserRole, Auction, Payment } from '../types';
import { auctions as mockAuctions, currentUser as mockUser } from '../mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
  auth: {
    login: async (email: string, pass: string): Promise<{ user: User; token: string }> => {
      await delay(800);
      return { user: mockUser, token: 'mock-jwt-token' };
    },
    logout: async () => await delay(300),
  },
  auctions: {
    list: async (): Promise<Auction[]> => {
      await delay(500);
      return mockAuctions;
    },
    get: async (id: string): Promise<Auction | undefined> => {
      await delay(300);
      return mockAuctions.find(a => a.id === id);
    },
    create: async (data: Partial<Auction>): Promise<Auction> => {
      await delay(1000);
      return { ...mockAuctions[0], ...data, id: Math.random().toString() };
    }
  },
  payments: {
    getWallet: async (): Promise<Payment[]> => {
      await delay(400);
      return [
        {
          id: 'pay-1',
          user_id: 'user-1',
          type: 'deposit',
          amount: 25000,
          currency: 'INR',
          status: 'completed',
          payment_method: 'razorpay',
          timestamp: new Date().toISOString()
        }
      ];
    },
    processDeposit: async (amount: number): Promise<Payment> => {
      await delay(1200);
      return {
        id: Math.random().toString(),
        user_id: 'user-1',
        type: 'deposit',
        amount,
        currency: 'INR',
        status: 'completed',
        payment_method: 'razorpay',
        timestamp: new Date().toISOString()
      };
    }
  }
};
