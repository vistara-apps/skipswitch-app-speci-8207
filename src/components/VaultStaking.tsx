import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, TrendingUp, Shield, Zap } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const VaultStaking: React.FC = () => {
  const { user, updateUserStake } = useUserStore();
  const [selectedTier, setSelectedTier] = useState(0);
  const [stakeAmount, setStakeAmount] = useState('');

  const tiers = [
    {
      duration: '7 days',
      multiplier: '1x',
      apy: '8.2%',
      perks: ['Basic analytics', 'Standard support'],
      color: 'border-text-muted',
      lockDays: 7,
    },
    {
      duration: '30 days',
      multiplier: '1.5x',
      apy: '12.3%',
      perks: ['Basic analytics', 'Priority support', 'Quest notifications'],
      color: 'border-warning',
      lockDays: 30,
    },
    {
      duration: '90 days',
      multiplier: '2.5x',
      apy: '20.5%',
      perks: ['Whale tracker', 'Private analytics', 'Rug-rescue priority'],
      color: 'border-success',
      lockDays: 90,
    },
    {
      duration: '180 days',
      multiplier: '4x',
      apy: '32.8%',
      perks: ['Whale tracker', 'Private analytics', 'Rug-rescue priority', 'Early partner alpha'],
      color: 'border-primary',
      lockDays: 180,
    },
  ];

  const handleStake = () => {
    if (stakeAmount && selectedTier !== null) {
      const amount = parseFloat(stakeAmount);
      const tier = tiers[selectedTier];
      
      updateUserStake({
        amount,
        lockTier: selectedTier,
        lockDuration: tier.lockDays,
        multiplier: parseFloat(tier.multiplier.replace('x', '')),
      });

      setStakeAmount('');
      alert(`Successfully staked ${amount} $SKIP for ${tier.duration}!`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Vault Staking</h2>
        <p className="text-text-muted text-lg">
          Lock $SKIP to earn protocol revenue. Longer locks = higher multipliers + exclusive perks.
        </p>
      </motion.div>

      {/* Current Stake Info */}
      {user?.currentStakeAmount && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 rounded-xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold mb-2">Your Active Stake</h3>
              <p className="text-3xl font-bold text-primary">{user.currentStakeAmount} $SKIP</p>
              <p className="text-text-muted">
                Locked for {tiers[user.lockTier]?.duration} • {tiers[user.lockTier]?.multiplier} multiplier
              </p>
            </div>
            <div className="text-right">
              <p className="text-text-muted text-sm">Current APY</p>
              <p className="text-2xl font-bold text-success">{tiers[user.lockTier]?.apy}</p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Tier Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tiers.map((tier, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className={`glass-card p-6 rounded-xl cursor-pointer transition-all duration-300 border-2 ${
              selectedTier === index
                ? `${tier.color} shadow-glow`
                : 'border-transparent hover:border-border'
            }`}
            onClick={() => setSelectedTier(index)}
          >
            <div className="text-center mb-4">
              <Lock className="w-8 h-8 mx-auto mb-2 text-primary" />
              <h3 className="text-lg font-semibold">{tier.duration}</h3>
              <p className="text-3xl font-bold text-primary">{tier.multiplier}</p>
              <p className="text-text-muted">multiplier</p>
            </div>

            <div className="bg-surface/50 p-3 rounded-lg mb-4">
              <div className="flex items-center justify-center space-x-2">
                <TrendingUp className="w-4 h-4 text-success" />
                <span className="text-xl font-bold text-success">{tier.apy}</span>
                <span className="text-text-muted">APY</span>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-text-muted">Perks included:</p>
              {tier.perks.map((perk, perkIndex) => (
                <div key={perkIndex} className="flex items-center space-x-2">
                  <Zap className="w-3 h-3 text-primary" />
                  <span className="text-xs text-text-muted">{perk}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Staking Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6 rounded-xl max-w-md mx-auto"
      >
        <h3 className="text-xl font-semibold mb-6 text-center">Stake $SKIP</h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              Amount (minimum 100 $SKIP)
            </label>
            <input
              type="number"
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e.target.value)}
              placeholder="1000"
              min="100"
              className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {selectedTier !== null && stakeAmount && (
            <div className="bg-surface/50 p-4 rounded-lg space-y-2">
              <div className="flex justify-between">
                <span className="text-text-muted">Lock Duration:</span>
                <span className="font-medium">{tiers[selectedTier].duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">APY Multiplier:</span>
                <span className="font-medium">{tiers[selectedTier].multiplier}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Projected APY:</span>
                <span className="font-bold text-success">{tiers[selectedTier].apy}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Estimated Earnings (30d):</span>
                <span className="font-bold text-primary">
                  ${((parseFloat(stakeAmount) * parseFloat(tiers[selectedTier].apy.replace('%', '')) / 100) / 12).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <button
            onClick={handleStake}
            disabled={!stakeAmount || parseFloat(stakeAmount) < 100 || selectedTier === null}
            className="w-full bg-primary text-bg py-3 rounded-lg font-semibold hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Stake $SKIP
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default VaultStaking;