
import React, { useState, useEffect } from 'react';
import { Auction, Bid } from '../types';
import { Clock, Users, ShieldCheck, MapPin, Info, ArrowUpCircle, MessageSquare, Sparkles } from 'lucide-react';
import { getAuctionInsights } from '../services/geminiService';

interface AuctionDetailsPageProps {
  auction: Auction;
}

const AuctionDetailsPage: React.FC<AuctionDetailsPageProps> = ({ auction }) => {
  const [bidAmount, setBidAmount] = useState(auction.current_highest_bid + auction.auction_config.bid_increment);
  const [bids, setBids] = useState<Bid[]>([]);
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoadingInsights, setIsLoadingInsights] = useState(true);

  useEffect(() => {
    // Generate AI insights on load
    const loadInsights = async () => {
      setIsLoadingInsights(true);
      const res = await getAuctionInsights(auction.title, auction.description);
      setInsights(res || "");
      setIsLoadingInsights(false);
    };
    loadInsights();
    
    // Initial mock bid
    setBids([
      {
        id: 'bid-initial',
        auction_id: auction.id,
        bidder_id: 'user-0',
        amount: auction.current_highest_bid,
        type: 'manual',
        status: 'active' as any,
        timestamp: new Date().toISOString(),
        is_winning: true
      }
    ]);
  }, [auction]);

  const placeBid = () => {
    const newBid: Bid = {
      id: Math.random().toString(36),
      auction_id: auction.id,
      bidder_id: 'user-1',
      amount: bidAmount,
      type: 'manual',
      status: 'active' as any,
      timestamp: new Date().toISOString(),
      is_winning: true
    };
    setBids(prev => [newBid, ...prev.map(b => ({ ...b, is_winning: false }))]);
    setBidAmount(bidAmount + auction.auction_config.bid_increment);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Left Column: Media & Info */}
      <div className="lg:col-span-2 space-y-8">
        <section>
          <div className="rounded-[32px] overflow-hidden border border-slate-200 bg-white">
            <img src={auction.item_details.images[0]} className="w-full h-[450px] object-cover" alt={auction.title} />
            <div className="grid grid-cols-4 gap-2 p-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-video bg-slate-100 rounded-xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-500 transition-all">
                  <img src={`https://picsum.photos/seed/item${i}/200/150`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* AI Insight Box */}
        <section className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-8 text-white relative overflow-hidden">
          <Sparkles className="absolute top-4 right-4 text-white/20 w-12 h-12" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-white/20 rounded-lg">
                <Sparkles className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold tracking-widest uppercase">AI Market Insights</span>
            </div>
            {isLoadingInsights ? (
              <div className="space-y-2 animate-pulse">
                <div className="h-4 bg-white/20 rounded w-3/4"></div>
                <div className="h-4 bg-white/20 rounded w-1/2"></div>
              </div>
            ) : (
              <p className="text-xl font-medium leading-relaxed italic">"{insights}"</p>
            )}
          </div>
        </section>

        <section className="bg-white rounded-3xl border border-slate-200 p-8">
          <h1 className="text-3xl font-bold mb-4">{auction.title}</h1>
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="px-4 py-2 bg-slate-100 rounded-xl flex items-center gap-2 text-sm font-medium text-slate-600">
              <MapPin className="w-4 h-4" /> Mumbai, India
            </div>
            <div className="px-4 py-2 bg-slate-100 rounded-xl flex items-center gap-2 text-sm font-medium text-slate-600">
              <Info className="w-4 h-4" /> {auction.category}
            </div>
            <div className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl flex items-center gap-2 text-sm font-bold">
              <ShieldCheck className="w-4 h-4" /> Verified Asset
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold mb-3">Description</h3>
              <p className="text-slate-600 leading-relaxed">{auction.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold mb-3">Specifications</h3>
                <dl className="space-y-2">
                  {Object.entries(auction.item_details.specifications).map(([key, val]) => (
                    <div key={key} className="flex justify-between border-b border-slate-50 py-2">
                      <dt className="text-slate-400 capitalize">{key}</dt>
                      <dd className="font-semibold">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div>
                <h3 className="text-lg font-bold mb-3">Shipping & Terms</h3>
                <ul className="text-slate-600 text-sm space-y-2 list-disc pl-4">
                  <li>30% security deposit required</li>
                  <li>Delivery within 15 working days</li>
                  <li>Seller manages loading; Buyer manages transport</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Right Column: Bidding Panel */}
      <div className="space-y-6">
        <div className="bg-white rounded-[32px] border-2 border-indigo-600 p-8 shadow-2xl shadow-indigo-100 sticky top-24">
          <div className="flex items-center justify-between mb-8">
            <div className="px-3 py-1 bg-red-500 text-white text-[10px] font-bold rounded-full tracking-widest">LIVE</div>
            <div className="flex items-center gap-2 text-indigo-600 font-bold">
              <Clock className="w-5 h-5" />
              <span>02:14:45</span>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-sm text-slate-400 font-bold uppercase tracking-wider mb-2">Current Highest Bid</p>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold text-slate-900 tracking-tight">
                ₹{bids[0]?.amount.toLocaleString() || auction.current_highest_bid.toLocaleString()}
              </span>
              <span className="text-emerald-500 text-sm font-bold">+2.4%</span>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-between px-4 py-3 bg-slate-50 rounded-2xl border border-slate-200">
              <button 
                onClick={() => setBidAmount(prev => Math.max(prev - auction.auction_config.bid_increment, bids[0]?.amount + auction.auction_config.bid_increment))}
                className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl hover:bg-slate-50 font-bold"
              >-</button>
              <span className="text-xl font-bold">₹{bidAmount.toLocaleString()}</span>
              <button 
                onClick={() => setBidAmount(prev => prev + auction.auction_config.bid_increment)}
                className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl hover:bg-slate-50 font-bold"
              >+</button>
            </div>
            <button 
              onClick={placeBid}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-indigo-200 flex items-center justify-center gap-2"
            >
              <ArrowUpCircle className="w-6 h-6" />
              Place Bid Now
            </button>
            <p className="text-center text-[10px] text-slate-400 font-medium">By placing a bid, you agree to our Terms and Conditions.</p>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              Live Bidding Activity
            </h4>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {bids.map((bid, i) => (
                <div key={bid.id} className={`flex items-center justify-between p-3 rounded-xl ${i === 0 ? 'bg-indigo-50 border border-indigo-100' : 'bg-white border border-slate-100'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-bold">B{i}</div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Bidder #{bid.bidder_id.split('-')[1]}</p>
                      <p className="text-[10px] text-slate-400">2 mins ago</p>
                    </div>
                  </div>
                  <span className={`text-sm font-bold ${i === 0 ? 'text-indigo-600' : 'text-slate-900'}`}>
                    ₹{bid.amount.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-100 rounded-3xl p-6 border border-slate-200">
          <h4 className="font-bold mb-3 flex items-center gap-2">
            <Users className="w-4 h-4" /> Seller Information
          </h4>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center font-bold text-indigo-600 border border-slate-200">GL</div>
            <div>
              <p className="font-bold">Global Logistics Corp</p>
              <div className="flex items-center gap-1">
                <span className="text-yellow-400">★★★★★</span>
                <span className="text-xs text-slate-500">4.8 (1.2k deals)</span>
              </div>
            </div>
          </div>
          <button className="w-full py-3 border-2 border-slate-300 rounded-xl text-sm font-bold hover:bg-white transition-all">Contact Seller</button>
        </div>
      </div>
    </div>
  );
};

export default AuctionDetailsPage;
