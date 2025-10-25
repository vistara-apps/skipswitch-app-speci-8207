import { create } from 'zustand';

interface User {
  fid: string;
  walletAddress: string;
  totalVolumeRouted: number;
  currentStakeAmount: number;
  lockTier: number;
  lockExpiryTimestamp: number;
  badgesEarned: number;
  creatorMode: boolean;
  skipLinks: number;
}

interface SkipLink {
  linkId: string;
  creatorFid: string;
  customSlug: string;
  brandingColor: string;
  totalVolumeRouted: number;
  revenueEarned: number;
  createdAt: string;
}

interface Earnings {
  total: number;
  sol: number;
  eth: number;
  usdc: number;
  volumeRouted: number;
}

interface Quest {
  questId: string;
  title: string;
  description: string;
  completed: boolean;
  completedAt?: string;
}

interface UserStore {
  user: User | null;
  earnings: Earnings;
  skipLinks: SkipLink[];
  activeQuests: Quest[];
  
  // Actions
  setUser: (user: User) => void;
  updateUserStake: (stakeData: { amount: number; lockTier: number; lockDuration: number; multiplier: number }) => void;
  createSkipLink: (linkData: { customSlug: string; brandingColor: string }) => void;
  completeQuest: (questId: string) => void;
}

export const useUserStore = create<UserStore>((set, get) => ({
  user: {
    fid: 'user123',
    walletAddress: '0x123...abc',
    totalVolumeRouted: 15420,
    currentStakeAmount: 1500,
    lockTier: 2,
    lockExpiryTimestamp: Date.now() + 90 * 24 * 60 * 60 * 1000, // 90 days from now
    badgesEarned: 3,
    creatorMode: true,
    skipLinks: 2,
  },
  
  earnings: {
    total: 47.85,
    sol: 18.30,
    eth: 21.45,
    usdc: 8.10,
    volumeRouted: 15420,
  },
  
  skipLinks: [
    {
      linkId: 'link1',
      creatorFid: 'user123',
      customSlug: 'cryptodegen',
      brandingColor: '#84cc16',
      totalVolumeRouted: 8520,
      revenueEarned: 25.56,
      createdAt: '2024-01-10T00:00:00Z',
    },
    {
      linkId: 'link2',
      creatorFid: 'user123',
      customSlug: 'defimaxi',
      brandingColor: '#10b981',
      totalVolumeRouted: 6900,
      revenueEarned: 20.70,
      createdAt: '2024-01-08T00:00:00Z',
    },
  ],
  
  activeQuests: [],
  
  setUser: (user) => set({ user }),
  
  updateUserStake: (stakeData) => set((state) => ({
    user: state.user ? {
      ...state.user,
      currentStakeAmount: stakeData.amount,
      lockTier: stakeData.lockTier,
      lockExpiryTimestamp: Date.now() + stakeData.lockDuration * 24 * 60 * 60 * 1000,
    } : null,
  })),
  
  createSkipLink: (linkData) => set((state) => {
    const newLink: SkipLink = {
      linkId: `link_${Date.now()}`,
      creatorFid: state.user?.fid || '',
      customSlug: linkData.customSlug,
      brandingColor: linkData.brandingColor,
      totalVolumeRouted: 0,
      revenueEarned: 0,
      createdAt: new Date().toISOString(),
    };
    
    return {
      skipLinks: [...state.skipLinks, newLink],
      user: state.user ? {
        ...state.user,
        skipLinks: state.user.skipLinks + 1,
      } : null,
    };
  }),
  
  completeQuest: (questId) => set((state) => ({
    user: state.user ? {
      ...state.user,
      badgesEarned: state.user.badgesEarned + 1,
    } : null,
  })),
}));