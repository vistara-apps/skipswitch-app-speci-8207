import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="border-b border-border/50 bg-surface/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-archivo">SkipSwitch</h1>
              <p className="text-xs text-text-muted">Cross-Chain Revenue Hub</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <ConnectButton />
          </motion.div>
        </div>
      </div>
    </header>
  );
};

export default Header;