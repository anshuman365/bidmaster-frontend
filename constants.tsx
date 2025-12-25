
import React from 'react';
import { Gavel, LayoutDashboard, Search, Settings, ShieldCheck, User, Users, LogOut, Heart, Bell, Wallet } from 'lucide-react';

export const CATEGORIES = [
  { id: 'machinery', name: 'Machinery', icon: '🚜' },
  { id: 'vehicles', name: 'Vehicles', icon: '🚗' },
  { id: 'property', name: 'Property', icon: '🏠' },
  { id: 'goods', name: 'Goods', icon: '📦' },
];

export const NAV_LINKS = [
  { label: 'Marketplace', icon: <Search className="w-5 h-5" />, href: '/' },
  { label: 'Auctions', icon: <Gavel className="w-5 h-5" />, href: '#auctions' },
  { label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, href: '#dashboard' },
  { label: 'Wallet', icon: <Wallet className="w-5 h-5" />, href: '#profile' },
];

export const ADMIN_LINKS = [
  { label: 'Verification', icon: <ShieldCheck className="w-5 h-5" />, href: '#verify' },
  { label: 'User Management', icon: <Users className="w-5 h-5" />, href: '#users' },
  { label: 'System Settings', icon: <Settings className="w-5 h-5" />, href: '#settings' },
];
