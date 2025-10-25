import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Target, Zap, Clock, CheckCircle } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const Quests: React.FC = () => {
  const { user, completeQuest, activeQuests } = useUserStore();

  const questTypes = [
    {
      id: 'volume-1k',
      title: 'Volume Rookie',
      description: 'Route $1,000 in swap volume',
      target: 1000,
      reward: '1.5x APY Boost (7 days)',
      badge: '🚀',
      difficulty: 'Easy',
      timeLeft: '5 days',
      progress: 750,
    },
    {
      id: 'multi-chain',
      title: 'Chain Hopper',
      description: 'Complete swaps on 3 different chains',
      target: 3,
      reward: '2x APY Boost (7 days)',
      badge: '🌐',
      difficulty: 'Medium',
      timeLeft: '3 days',
      progress: 2,
    },
    {
      id: 'creator-share',
      title: 'Community Builder',
      description: 'Generate $500 volume through your Skip Link',
      target: 500,
      reward: 'Legendary Badge + 3x Boost',
      badge: '👑',
      difficulty: 'Hard',
      timeLeft: '2 days',
      progress: 320,
    },
    {
      id: 'daily-streaks',
      title: 'Daily Grind',
      description: 'Complete swaps for 7 consecutive days',
      target: 7,
      reward: 'Consistency Badge + 1.8x Boost',
      badge: '🔥',
      difficulty: 'Medium',
      timeLeft: '6 days',
      progress: 5,
    },
  ];

  const completedQuests = [
    {
      title: 'First Swap',
      badge: '🎯',
      completedAt: '2024-01-15',
      reward: '10 $SKIP',
    },
    {
      title: 'Vault Staker',
      badge: '🏦',
      completedAt: '2024-01-14',
      reward: '1.2x APY Boost',
    },
  ];

  const handleCompleteQuest = (questId: string) => {
    completeQuest(questId);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-success';
      case 'Medium':
        return 'text-warning';
      case 'Hard':
        return 'text-danger';
      default:
        return 'text-text-muted';
    }
  };

  const getProgressPercentage = (progress: number, target: number) => {
    return Math.min((progress / target) * 100, 100);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Volume Quests</h2>
        <p className="text-text-muted text-lg">
          Complete challenges to earn NFT badges and APY multipliers. Active until Sunday 8pm.
        </p>
      </motion.div>

      {/* Quest Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <Trophy className="w-8 h-8 text-primary mx-auto mb-3" />
          <p className="text-2xl font-bold">{user?.badgesEarned || 0}</p>
          <p className="text-text-muted">Badges Earned</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <Zap className="w-8 h-8 text-warning mx-auto mb-3" />
          <p className="text-2xl font-bold">2.5x</p>
          <p className="text-text-muted">Active Multiplier</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 rounded-xl text-center"
        >
          <Target className="w-8 h-8 text-success mx-auto mb-3" />
          <p className="text-2xl font-bold">3</p>
          <p className="text-text-muted">Active Quests</p>
        </motion.div>
      </div>

      {/* Active Quests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-semibold">Active Quests</h3>
        <div className="grid gap-4">
          {questTypes.map((quest, index) => {
            const progressPercentage = getProgressPercentage(quest.progress, quest.target);
            const isCompleted = progressPercentage >= 100;

            return (
              <motion.div
                key={quest.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className={`glass-card p-6 rounded-xl ${
                  isCompleted ? 'ring-2 ring-primary shadow-glow' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{quest.badge}</div>
                    <div>
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="text-lg font-semibold">{quest.title}</h4>
                        <span className={`text-xs px-2 py-1 rounded-full bg-surface ${getDifficultyColor(quest.difficulty)}`}>
                          {quest.difficulty}
                        </span>
                      </div>
                      <p className="text-text-muted mb-2">{quest.description}</p>
                      <p className="text-sm text-primary font-medium">{quest.reward}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 text-text-muted text-sm mb-2">
                      <Clock className="w-4 h-4" />
                      <span>{quest.timeLeft}</span>
                    </div>
                    {isCompleted && (
                      <CheckCircle className="w-6 h-6 text-success" />
                    )}
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-text-muted">Progress</span>
                    <span>
                      {quest.progress.toLocaleString()} / {quest.target.toLocaleString()}
                      {quest.id === 'volume-1k' || quest.id === 'creator-share' ? ' USD' : ''}
                    </span>
                  </div>
                  
                  <div className="w-full bg-surface rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>

                  {isCompleted && (
                    <button
                      onClick={() => handleCompleteQuest(quest.id)}
                      className="w-full bg-primary text-bg py-2 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                    >
                      Claim Reward
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Completed Quests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-semibold">Badge Collection</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {completedQuests.map((quest, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="glass-card p-4 rounded-xl text-center"
            >
              <div className="text-4xl mb-2">{quest.badge}</div>
              <h4 className="font-medium mb-1">{quest.title}</h4>
              <p className="text-xs text-text-muted mb-2">{quest.completedAt}</p>
              <p className="text-xs text-success">{quest.reward}</p>
            </motion.div>
          ))}
          
          {/* Locked badges */}
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={`locked-${index}`} className="glass-card p-4 rounded-xl text-center opacity-50">
              <div className="text-4xl mb-2">🔒</div>
              <h4 className="font-medium mb-1">Locked</h4>
              <p className="text-xs text-text-muted">Complete quests to unlock</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Quests;