
import React from 'react';
import { Auction, AuctionStatus } from '../types';
import { Clock, TrendingUp, Users, ArrowRight } from 'lucide-react';

interface AuctionCardProps {
  auction: Auction;
  onClick: (id: string) => void;
}

const AuctionCard: React.FC<AuctionCardProps> = ({ auction, onClick }) => {
  const isLive = auction.status === AuctionStatus.LIVE;
  
  return (
    <div 
      className="group bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer"
      onClick={() => onClick(auction.id)}
    >
      <div className="relative aspect-[16/10]">
        <img 
          src={auction.item_details.images[0]} 
          alt={auction.title}
          className="w-full h-full object-cover transition-transform group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          {isLive ? (
            <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full flex items-center gap-1.5 animate-pulse">
              <span className="w-1.5 h-1.5 bg-white rounded-full"></span>
              LIVE
            </span>
          ) : (
            <span className="px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full">
              {auction.status.toUpperCase()}
            </span>
          )}
          <span className="px-3 py-1 bg-black/50 backdrop-blur-md text-white text-xs font-bold rounded-full">
            {auction.category.toUpperCase()}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="font-bold text-lg mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
          {auction.title}
        </h3>
        
        <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>2d 14h left</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{auction.total_bids} bids</span>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-end justify-between">
          <div>
            <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-1">
              Current Bid
            </p>
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-emerald-500" />
              <span className="text-xl font-bold text-slate-900">
                ₹{auction.current_highest_bid.toLocaleString()}
              </span>
            </div>
          </div>
          
          <button className="p-3 bg-slate-50 rounded-xl group-hover:bg-indigo-600 group-hover:text-white transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuctionCard;
