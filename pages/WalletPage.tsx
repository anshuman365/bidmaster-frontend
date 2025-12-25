
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { Payment } from '../types';
import { Wallet, CreditCard, ArrowDownLeft, FileText, CheckCircle2 } from 'lucide-react';

const WalletPage: React.FC = () => {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWallet = async () => {
      const data = await api.payments.getWallet();
      setPayments(data);
      setLoading(false);
    };
    loadWallet();
  }, []);

  const totalBalance = payments.reduce((acc, p) => p.status === 'completed' ? acc + p.amount : acc, 0);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-extrabold mb-2">My Wallet</h1>
        <p className="text-slate-500">Manage deposits, view invoices, and track your bidding finances.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-slate-900 to-indigo-900 rounded-[32px] p-8 text-white">
          <div className="flex justify-between items-start mb-12">
            <div className="p-3 bg-white/10 rounded-2xl"><Wallet className="w-8 h-8" /></div>
            <CreditCard className="w-10 h-10 text-white/20" />
          </div>
          <div>
            <p className="text-white/60 text-sm font-medium uppercase tracking-widest mb-1">Available Deposit Balance</p>
            <h2 className="text-4xl font-bold">₹{totalBalance.toLocaleString()}</h2>
          </div>
        </div>

        <div className="bg-white rounded-[32px] border border-slate-200 p-8 flex flex-col justify-center">
          <h3 className="font-bold mb-4">Quick Deposit</h3>
          <p className="text-sm text-slate-500 mb-6">Security deposits are mandatory for participating in high-value auctions. These are fully refundable.</p>
          <div className="flex gap-4">
            <button className="flex-1 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all">
              Add Funds
            </button>
            <button className="flex-1 py-4 border-2 border-slate-100 font-bold rounded-2xl hover:bg-slate-50 transition-all">
              Withdraw
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 overflow-hidden">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xl font-bold">Transaction History</h3>
          <button className="text-sm font-bold text-indigo-600">Filter By Date</button>
        </div>
        <div className="divide-y divide-slate-50">
          {loading ? (
            <div className="p-12 text-center text-slate-400">Loading transactions...</div>
          ) : payments.map(payment => (
            <div key={payment.id} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-all">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${payment.type === 'deposit' ? 'bg-emerald-50 text-emerald-600' : 'bg-indigo-50 text-indigo-600'}`}>
                  {payment.type === 'deposit' ? <ArrowDownLeft className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-bold text-slate-900 capitalize">{payment.type.replace('_', ' ')}</p>
                  <p className="text-xs text-slate-400 font-medium">Ref: {payment.id.toUpperCase()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">₹{payment.amount.toLocaleString()}</p>
                <div className="flex items-center gap-1 justify-end text-[10px] text-emerald-500 font-bold uppercase">
                  <CheckCircle2 className="w-3 h-3" /> {payment.status}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
