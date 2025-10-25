import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, DollarSign, Link, Trophy } from 'lucide-react';
import RevenueChart from './RevenueChart';
import { useUserStore } from '../store/userStore';

const Dashboard: React.FC = () => {
  const { user, earnings } = useUserStore();

  const stats = [
    {
      label: 'Total Earnings',
      value: `$${earnings.total.toFixed(2)}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-success',
    },
    {
      label: 'Volume Routed',
      value: `$${(earnings.volumeRouted / 1000).toFixed(1)}K`,
      change: '+8.2%',
      icon: TrendingUp,
      color: 'text-primary',
    },
    {
      label: 'Skip Links',
      value: user?.skipLinks || 0,
      change: '+2',
      icon: Link,
      color: 'text-warning',
    },
    {
      label: 'Quest Badges',
      value: user?.badgesEarned || 0,
      change: '+1',
      icon: Trophy,
      color: 'text-accent',
    },
  ];

  const chainBreakdown = [
    { chain: 'SOL', amount: earnings.sol, color: 'bg-primary' },
    { chain: 'ETH', amount: earnings.eth, color: 'bg-success' },
    { chain: 'USDC', amount: earnings.usdc, color: 'bg-warning' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Welcome back, Skipper! 🚀</h2>
        <p className="text-text-muted text-lg">
          You've earned <span className="text-primary font-semibold">${earnings.total.toFixed(2)}</span> from routing swaps this week
        </p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 rounded-xl hover:shadow-card-hover transition-all duration-300"
          >
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              <span className="text-sm font-medium text-success">{stat.change}</span>
            </div>
            <div>
              <p className="text-text-muted text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Revenue Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card p-6 rounded-xl"
      >
        <h3 className="text-xl font-semibold mb-6">Revenue Trends</h3>
        <RevenueChart />
      </motion.div>

      {/* Chain Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6 rounded-xl"
      >
        <h3 className="text-xl font-semibold mb-6">Earnings by Chain</h3>
        <div className="space-y-4">
          {chainBreakdown.map((item) => (
            <div key={item.chain} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                <span className="font-medium">{item.chain}</span>
              </div>
              <span className="font-bold">${item.amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
        
        <button className="w-full mt-6 bg-primary text-bg py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors">
          Claim Earnings
        </button>
      </motion.div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Link className="w-8 h-8 text-primary" />
          </div>
          <h4 className="text-lg font-semibold mb-2">Create Skip Link</h4>
          <p className="text-text-muted mb-4">Share branded swap links with your community</p>
          <button className="bg-primary text-bg px-6 py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors">
            Get Started
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-8 h-8 text-success" />
          </div>
          <h4 className="text-lg font-semibold mb-2">Active Quests</h4>
          <p className="text-text-muted mb-4">Complete challenges for bonus rewards</p>
          <button className="bg-success text-white px-6 py-2 rounded-lg font-medium hover:bg-success/80 transition-colors">
            View Quests
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;