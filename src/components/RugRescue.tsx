import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Shield, Search, ArrowRight, Clock } from 'lucide-react';

const RugRescue: React.FC = () => {
  const [tokenAddress, setTokenAddress] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const handleScan = async () => {
    if (!tokenAddress) return;
    
    setIsScanning(true);
    
    // Simulate API call to scan for liquidity
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setScanResult({
      token: 'PEPE2.0',
      currentPrice: '$0.00000012',
      priceChange: '-78.5%',
      availableLiquidity: '$340.50',
      slippage: '15.2%',
      estimatedOutput: '$340.50',
      rescueFee: '$1.70',
      routes: [
        { dex: 'Jupiter', liquidity: '$120.30' },
        { dex: '1inch', liquidity: '$95.80' },
        { dex: 'Odos', liquidity: '$124.40' },
      ]
    });
    
    setIsScanning(false);
  };

  const handleRescue = () => {
    alert('Emergency rescue executed! Funds recovered.');
    setScanResult(null);
    setTokenAddress('');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="flex items-center justify-center mb-4">
          <div className="w-16 h-16 bg-danger/20 rounded-full flex items-center justify-center">
            <Shield className="w-8 h-8 text-danger" />
          </div>
        </div>
        <h2 className="text-4xl font-bold mb-4">Rug-Rescue</h2>
        <p className="text-text-muted text-lg">
          Emergency exit for crashing or rugged tokens. We scan all DEXs for available liquidity.
        </p>
      </motion.div>

      {/* Emergency Notice */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-danger/10 border border-danger/30 p-4 rounded-xl"
      >
        <div className="flex items-start space-x-3">
          <AlertTriangle className="w-6 h-6 text-danger mt-0.5" />
          <div>
            <h4 className="font-semibold text-danger mb-1">Emergency Use Only</h4>
            <p className="text-sm text-text-muted">
              This tool is designed for emergency exits when tokens crash or get rugged. 
              A 0.5% rescue fee is charged to cover gas and goes to vault stakers.
            </p>
          </div>
        </div>
      </motion.div>

      {/* Token Scanner */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-6 rounded-xl max-w-2xl mx-auto"
      >
        <h3 className="text-xl font-semibold mb-6 flex items-center">
          <Search className="w-6 h-6 mr-2 text-primary" />
          Token Rescue Scanner
        </h3>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              Token Contract Address
            </label>
            <input
              type="text"
              value={tokenAddress}
              onChange={(e) => setTokenAddress(e.target.value)}
              placeholder="0x123...abc or token-mint-address"
              className="w-full bg-surface border border-border rounded-lg px-4 py-3 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-danger"
            />
          </div>

          <button
            onClick={handleScan}
            disabled={!tokenAddress || isScanning}
            className="w-full bg-danger text-white py-3 rounded-lg font-semibold hover:bg-danger/80 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
          >
            {isScanning ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Scanning all DEXs...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>Scan for Liquidity</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Scan Results */}
      {scanResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 rounded-xl max-w-2xl mx-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-semibold">Rescue Analysis</h3>
            <div className="flex items-center space-x-2 text-danger">
              <Clock className="w-4 h-4" />
              <span className="text-sm">Price updating live</span>
            </div>
          </div>

          <div className="space-y-6">
            {/* Token Info */}
            <div className="bg-surface/50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">{scanResult.token}</span>
                <span className="text-danger font-bold">{scanResult.priceChange}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-muted">Current Price:</span>
                <span>{scanResult.currentPrice}</span>
              </div>
            </div>

            {/* Rescue Summary */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface/50 p-4 rounded-lg">
                <p className="text-text-muted text-sm mb-1">Available to Rescue</p>
                <p className="text-xl font-bold text-success">{scanResult.availableLiquidity}</p>
              </div>
              <div className="bg-surface/50 p-4 rounded-lg">
                <p className="text-text-muted text-sm mb-1">Expected Slippage</p>
                <p className="text-xl font-bold text-warning">{scanResult.slippage}</p>
              </div>
            </div>

            {/* Route Breakdown */}
            <div>
              <h4 className="font-medium mb-3">Best Routes Found:</h4>
              <div className="space-y-2">
                {scanResult.routes.map((route, index) => (
                  <div key={index} className="flex justify-between items-center bg-surface/30 p-3 rounded-lg">
                    <span className="font-medium">{route.dex}</span>
                    <span className="text-success">{route.liquidity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Final Summary */}
            <div className="bg-danger/10 border border-danger/30 p-4 rounded-lg">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Total Recoverable:</span>
                  <span className="font-bold">{scanResult.estimatedOutput}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-text-muted">Rescue Fee (0.5%):</span>
                  <span className="text-text-muted">{scanResult.rescueFee}</span>
                </div>
                <hr className="border-danger/20" />
                <div className="flex justify-between font-bold">
                  <span>You'll Receive:</span>
                  <span className="text-success">
                    ${(parseFloat(scanResult.estimatedOutput.replace('$', '')) - parseFloat(scanResult.rescueFee.replace('$', ''))).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleRescue}
              className="w-full bg-danger text-white py-4 rounded-lg font-semibold hover:bg-danger/80 transition-colors flex items-center justify-center space-x-2"
            >
              <Shield className="w-5 h-5" />
              <span>Execute Emergency Rescue</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Recent Rescues */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="space-y-4"
      >
        <h3 className="text-xl font-semibold">Recent Community Rescues</h3>
        <div className="grid gap-4">
          {[
            { token: 'SCAM1', rescued: '$1,250', time: '2 minutes ago' },
            { token: 'RUGGED', rescued: '$890', time: '15 minutes ago' },
            { token: 'FAKE2.0', rescued: '$2,100', time: '1 hour ago' },
          ].map((rescue, index) => (
            <div key={index} className="glass-card p-4 rounded-xl flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-success/20 rounded-full flex items-center justify-center">
                  <Shield className="w-4 h-4 text-success" />
                </div>
                <div>
                  <p className="font-medium">{rescue.token}</p>
                  <p className="text-text-muted text-sm">{rescue.time}</p>
                </div>
              </div>
              <span className="text-success font-bold">{rescue.rescued}</span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default RugRescue;