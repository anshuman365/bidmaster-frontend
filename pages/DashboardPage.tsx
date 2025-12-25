
import React from 'react';
import { platformStats } from '../mockData';
import { RevenueOverview, CategoryDistribution } from '../components/Analytics';
import { TrendingUp, Users, Gavel, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold">Platform Overview</h1>
          <p className="text-slate-500">Track marketplace performance and transaction volume.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50">Download Report</button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-bold hover:bg-indigo-700">Add New Auction</button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><Users className="w-6 h-6" /></div>
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" /> +12%
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">Total Users</p>
          <h3 className="text-2xl font-bold">{platformStats.total_users.toLocaleString()}</h3>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl"><DollarSign className="w-6 h-6" /></div>
            <div className="flex items-center gap-1 text-emerald-500 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-full">
              <ArrowUpRight className="w-3 h-3" /> +8.4%
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">Gross Merchandise Volume</p>
          <h3 className="text-2xl font-bold">₹{(420000000).toLocaleString()}</h3>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-amber-50 text-amber-600 rounded-2xl"><Gavel className="w-6 h-6" /></div>
            <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-1 rounded-full">
              <TrendingUp className="w-3 h-3" /> 142 live
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">Total Auctions</p>
          <h3 className="text-2xl font-bold">{platformStats.total_auctions.toLocaleString()}</h3>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl"><TrendingUp className="w-6 h-6" /></div>
            <div className="flex items-center gap-1 text-rose-500 text-xs font-bold bg-rose-50 px-2 py-1 rounded-full">
              <ArrowDownRight className="w-3 h-3" /> -2.1%
            </div>
          </div>
          <p className="text-sm font-medium text-slate-500 mb-1">Avg. Conversion Rate</p>
          <h3 className="text-2xl font-bold">12.5%</h3>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold">Revenue Growth</h3>
            <select className="bg-slate-50 border-none text-sm font-bold rounded-xl px-3 py-2 outline-none">
              <option>Last 6 Months</option>
              <option>Yearly</option>
            </select>
          </div>
          <RevenueOverview />
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-8">
          <h3 className="text-xl font-bold mb-8">Asset Distribution</h3>
          <CategoryDistribution />
          <div className="space-y-4 mt-8">
            {platformStats.category_distribution.map((cat, i) => (
              <div key={cat.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full bg-indigo-${(i+1)*200}`}></div>
                  <span className="text-sm font-medium text-slate-600">{cat.name}</span>
                </div>
                <span className="text-sm font-bold">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold">Recent Large Transactions</h3>
          <button className="text-indigo-600 text-sm font-bold">View History</button>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
            <tr>
              <th className="px-8 py-4">Auction Item</th>
              <th className="px-8 py-4">Winner</th>
              <th className="px-8 py-4">Amount</th>
              <th className="px-8 py-4">Status</th>
              <th className="px-8 py-4">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[1, 2, 3, 4, 5].map(i => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-8 py-4 font-bold text-slate-900">Heavy Machinery Batch #00{i}</td>
                <td className="px-8 py-4 text-sm text-slate-500">Infrastructure Corp</td>
                <td className="px-8 py-4 font-bold">₹{(1250000 + (i * 100000)).toLocaleString()}</td>
                <td className="px-8 py-4">
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg">COMPLETED</span>
                </td>
                <td className="px-8 py-4 text-sm text-slate-400">Oct 2{i}, 2024</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashboardPage;
