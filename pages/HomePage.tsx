
import React, { useState } from 'react';
import { CATEGORIES } from '../constants';
import { auctions } from '../mockData';
import { AuctionStatus } from '../types';
import AuctionCard from '../components/AuctionCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

interface HomePageProps {
  onAuctionClick: (id: string) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onAuctionClick }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredAuctions = activeCategory === 'all' 
    ? auctions 
    : auctions.filter(a => a.category === activeCategory);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[400px] rounded-[32px] overflow-hidden bg-slate-900">
        <img 
          src="https://picsum.photos/seed/auction_hero/1600/600" 
          className="absolute inset-0 w-full h-full object-cover opacity-60"
          alt="Hero"
        />
        <div className="absolute inset-0 flex flex-col justify-center px-12 text-white max-w-2xl">
          <h1 className="text-5xl font-extrabold mb-6 leading-tight">
            The Next Generation of <span className="text-indigo-400">Professional Bidding</span>
          </h1>
          <p className="text-lg text-slate-200 mb-8 max-w-lg">
            Access thousands of verified industrial assets, commercial real estate, and bulk goods in real-time auctions worldwide.
          </p>
          <div className="flex gap-4">
            <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-2xl font-bold transition-all shadow-lg shadow-indigo-600/30">
              Browse Auctions
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-2xl font-bold transition-all">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">Top Categories</h2>
          <button className="text-indigo-600 font-semibold hover:underline">View All</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <button 
            onClick={() => setActiveCategory('all')}
            className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${
              activeCategory === 'all' 
                ? 'bg-indigo-600 border-indigo-600 text-white' 
                : 'bg-white border-slate-200 hover:border-indigo-300'
            }`}
          >
            <span className="text-3xl">🌟</span>
            <span className="font-bold">All Items</span>
          </button>
          {CATEGORIES.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${
                activeCategory === cat.id 
                  ? 'bg-indigo-600 border-indigo-600 text-white' 
                  : 'bg-white border-slate-200 hover:border-indigo-300'
              }`}
            >
              <span className="text-3xl">{cat.icon}</span>
              <span className="font-bold">{cat.name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Live Auctions */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-3">
              Live & Upcoming
              <span className="w-2 h-2 bg-red-500 rounded-full"></span>
            </h2>
            <p className="text-slate-500">Discover premium assets ready for your bid.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex bg-white border border-slate-200 rounded-xl p-1">
              <button className="px-4 py-1.5 text-sm font-medium bg-slate-100 rounded-lg">Grid</button>
              <button className="px-4 py-1.5 text-sm font-medium text-slate-400">List</button>
            </div>
            <button className="p-2 border border-slate-200 rounded-xl hover:bg-slate-50">
              <SlidersHorizontal className="w-5 h-5 text-slate-600" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredAuctions.map(auction => (
            <AuctionCard 
              key={auction.id} 
              auction={auction} 
              onClick={onAuctionClick}
            />
          ))}
        </div>
        
        {filteredAuctions.length === 0 && (
          <div className="py-24 text-center">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold mb-2">No auctions found</h3>
            <p className="text-slate-500">Try adjusting your filters or search keywords.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomePage;
