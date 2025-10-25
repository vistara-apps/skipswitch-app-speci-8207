import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import VaultStaking from './components/VaultStaking';
import CreatorMode from './components/CreatorMode';
import Quests from './components/Quests';
import RugRescue from './components/RugRescue';
import FloatingOrbs from './components/FloatingOrbs';
import { useUserStore } from './store/userStore';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const { user } = useUserStore();

  const tabs = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'vault', label: 'Vault' },
    { id: 'creator', label: 'Creator' },
    { id: 'quests', label: 'Quests' },
    { id: 'rescue', label: 'Rescue' },
  ];

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'vault':
        return <VaultStaking />;
      case 'creator':
        return <CreatorMode />;
      case 'quests':
        return <Quests />;
      case 'rescue':
        return <RugRescue />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      <FloatingOrbs />
      
      <div className="relative z-10">
        <Header />
        
        {user ? (
          <main className="container mx-auto px-4 md:px-6 py-8">
            {/* Navigation Tabs */}
            <nav className="mb-8">
              <div className="flex space-x-1 bg-surface/30 backdrop-blur-sm rounded-xl p-1 max-w-fit mx-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? 'bg-primary text-bg font-semibold shadow-glow'
                        : 'text-text-muted hover:text-text hover:bg-surface-hover'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </nav>

            {/* Active Component */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                {renderActiveComponent()}
              </motion.div>
            </AnimatePresence>
          </main>
        ) : (
          /* Welcome Screen */
          <main className="container mx-auto px-4 md:px-6 py-16">
            <div className="text-center max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                  Skip the ads.{' '}
                  <span className="text-primary">Keep the vibes.</span>
                </h1>
                <p className="text-xl md:text-2xl text-text-muted mb-8 leading-relaxed">
                  Earn real yield routing swaps across chains while creating branded links for your community.
                </p>
                
                <div className="grid md:grid-cols-3 gap-6 mt-16">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="glass-card p-6 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">🔗</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Skip Links</h3>
                    <p className="text-text-muted">Create branded swap links and earn revenue share from your community.</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="glass-card p-6 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">🏦</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Vault Staking</h3>
                    <p className="text-text-muted">Lock $SKIP for higher APY multipliers and exclusive perks.</p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="glass-card p-6 rounded-xl"
                  >
                    <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center mb-4">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Volume Quests</h3>
                    <p className="text-text-muted">Complete challenges for NFT badges and APY boosts.</p>
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}

export default App;