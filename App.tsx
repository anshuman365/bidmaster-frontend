
import React, { useState } from 'react';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AuctionDetailsPage from './pages/AuctionDetailsPage';
import DashboardPage from './pages/DashboardPage';
import WalletPage from './pages/WalletPage';
import AuthGate from './components/AuthGate';
import { auctions } from './mockData';
import { User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('/');
  const [selectedAuctionId, setSelectedAuctionId] = useState<string | null>(null);

  if (!user) {
    return <AuthGate onLogin={setUser} />;
  }

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    setSelectedAuctionId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuctionClick = (id: string) => {
    setSelectedAuctionId(id);
    setActiveTab('auction-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    if (activeTab === 'auction-detail' && selectedAuctionId) {
      const auction = auctions.find(a => a.id === selectedAuctionId);
      return auction ? <AuctionDetailsPage auction={auction} /> : <HomePage onAuctionClick={handleAuctionClick} />;
    }

    switch (activeTab) {
      case '/':
      case '#auctions':
        return <HomePage onAuctionClick={handleAuctionClick} />;
      case '#dashboard':
        return <DashboardPage />;
      case '#profile':
        return <WalletPage />;
      default:
        return <HomePage onAuctionClick={handleAuctionClick} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onNavigate={handleNavigate}>
      {renderContent()}
    </Layout>
  );
};

export default App;
