import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, Palette, Share2, TrendingUp, Copy } from 'lucide-react';
import { useUserStore } from '../store/userStore';

const CreatorMode: React.FC = () => {
  const { createSkipLink, skipLinks } = useUserStore();
  const [linkSlug, setLinkSlug] = useState('');
  const [brandingColor, setBrandingColor] = useState('#84cc16');
  const [isCreating, setIsCreating] = useState(false);

  const presetColors = [
    '#84cc16', // Primary lime
    '#10b981', // Success green
    '#f59e0b', // Warning orange
    '#ef4444', // Danger red
    '#8b5cf6', // Purple
    '#06b6d4', // Cyan
  ];

  const handleCreateLink = async () => {
    if (!linkSlug) return;
    
    setIsCreating(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    createSkipLink({
      customSlug: linkSlug,
      brandingColor,
    });
    
    setLinkSlug('');
    setIsCreating(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <h2 className="text-4xl font-bold mb-4">Creator Mode</h2>
        <p className="text-text-muted text-lg">
          Create branded Skip Links and earn revenue share when your community swaps.
        </p>
      </motion.div>

      {/* Link Creation Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6 rounded-xl max-w-2xl mx-auto"
      >
        <h3 className="text-xl font-semibold mb-6 flex items-center">
          <Link className="w-6 h-6 mr-2 text-primary" />
          Create Skip Link
        </h3>

        <div className="space-y-6">
          {/* Custom Slug */}
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2">
              Custom Slug
            </label>
            <div className="flex">
              <span className="bg-surface border border-border border-r-0 rounded-l-lg px-4 py-3 text-text-muted">
                skipad.xyz/
              </span>
              <input
                type="text"
                value={linkSlug}
                onChange={(e) => setLinkSlug(e.target.value)}
                placeholder="cryptodegen"
                className="flex-1 bg-surface border border-border rounded-r-lg px-4 py-3 text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          {/* Branding Color */}
          <div>
            <label className="block text-sm font-medium text-text-muted mb-2 flex items-center">
              <Palette className="w-4 h-4 mr-1" />
              Branding Color
            </label>
            <div className="flex items-center space-x-4">
              <div className="flex space-x-2">
                {presetColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setBrandingColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${
                      brandingColor === color ? 'border-text scale-110' : 'border-border'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <input
                type="color"
                value={brandingColor}
                onChange={(e) => setBrandingColor(e.target.value)}
                className="w-8 h-8 rounded border border-border"
              />
            </div>
          </div>

          {/* Preview */}
          {linkSlug && (
            <div className="bg-surface/50 p-4 rounded-lg">
              <p className="text-sm text-text-muted mb-3">Preview:</p>
              <div
                className="p-4 rounded-lg border-2 transition-all"
                style={{ 
                  borderColor: brandingColor,
                  backgroundColor: `${brandingColor}10`
                }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold">Swap on SkipSwitch</h4>
                    <p className="text-sm text-text-muted">via {linkSlug}</p>
                  </div>
                  <button
                    className="px-4 py-2 rounded-lg font-medium transition-colors"
                    style={{ 
                      backgroundColor: brandingColor,
                      color: '#000'
                    }}
                  >
                    Swap Now
                  </button>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleCreateLink}
            disabled={!linkSlug || isCreating}
            className="w-full bg-primary text-bg py-3 rounded-lg font-semibold hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isCreating ? 'Creating...' : 'Create Skip Link'}
          </button>
        </div>
      </motion.div>

      {/* Existing Links */}
      {skipLinks.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <h3 className="text-xl font-semibold">Your Skip Links</h3>
          <div className="grid gap-4">
            {skipLinks.map((link) => (
              <div key={link.linkId} className="glass-card p-6 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-semibold">skipad.xyz/{link.customSlug}</h4>
                    <p className="text-text-muted">Created {new Date(link.createdAt).toLocaleDateString()}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(`https://skipad.xyz/${link.customSlug}`)}
                    className="p-2 bg-surface hover:bg-surface-hover rounded-lg transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-surface/50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-primary" />
                      <span className="text-sm text-text-muted">Volume Routed</span>
                    </div>
                    <p className="text-xl font-bold">${link.totalVolumeRouted.toLocaleString()}</p>
                  </div>

                  <div className="bg-surface/50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Share2 className="w-4 h-4 text-success" />
                      <span className="text-sm text-text-muted">Revenue Earned</span>
                    </div>
                    <p className="text-xl font-bold text-success">${link.revenueEarned.toFixed(2)}</p>
                  </div>

                  <div className="bg-surface/50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Palette className="w-4 h-4" style={{ color: link.brandingColor }} />
                      <span className="text-sm text-text-muted">Brand Color</span>
                    </div>
                    <div
                      className="w-full h-8 rounded"
                      style={{ backgroundColor: link.brandingColor }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default CreatorMode;