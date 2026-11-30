import { UserProfile, LiveRoom, GiftItem, SystemNotice, GoldSeller } from '../types';

export const MOCK_LIVE_ROOMS: LiveRoom[] = [
  {
    id: '1000045',
    title: 'Be my top one ❤️👑',
    hostName: 'SOFT BOSS',
    hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300',
    hostId: '42709202',
    viewersCount: 78,
    category: 'Popular',
    country: 'Nigeria',
    hourlyRate: '2,000/h',
    progress: 27.53,
  },
  {
    id: '1000046',
    title: 'Hiiii 🇳🇬 💃',
    hostName: 'Queen Diamond',
    hostAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300',
    hostId: '3545855',
    viewersCount: 119,
    category: 'Philippines',
    country: 'Philippines',
    hourlyRate: '2,500/h',
    progress: 45.0,
  },
  {
    id: '1000047',
    title: 'PoppO n More.. 🇳🇬',
    hostName: 'Princess Ada',
    hostAvatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=300',
    hostId: '70287414',
    viewersCount: 1900,
    category: 'Nepal',
    country: 'Nepal',
    hourlyRate: '3,000/h',
    progress: 88.2,
  },
  {
    id: '1000048',
    title: 'S-IDOL DESTINY 5:30 PM - 8:00 PM',
    hostName: 'Destiny Live',
    hostAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300',
    hostId: '78108443',
    viewersCount: 114,
    category: 'India',
    country: 'India',
    hourlyRate: '4,000/h',
    progress: 60.0,
  },
];

export const MOCK_NOTICES: SystemNotice[] = [
  {
    id: 'n1',
    timestamp: '2026-05-11 16:00:02',
    message: '2051266736237580288 has been successfully processed on 2026-05-11 16:00:02 (SGT).',
    hasTranslate: true,
    translatedText: 'Withdrawal/Transaction successfully processed.',
    type: 'processing',
  },
  {
    id: 'n2',
    timestamp: '2026-06-06 18:13',
    message: 'Congratulations! You have been approved by Official / Agency. You can now work.',
    type: 'approval',
  },
];

export const MOCK_GOLD_SELLERS: GoldSeller[] = [
  {
    id: 's1',
    name: 'Sweetheart Goldseller',
    sellerId: '3545855',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    whatsapp: '+2348012345678',
    paymentMethods: ['Bank', 'Binance', 'PalmPay', 'OPay'],
    priceRate: '1 USDT = 9,900 Gold',
    refLink: 'https://softlify.com/join?ref=OFFICIAL-SELLER-3545855',
  },
  {
    id: 's2',
    name: 'ACE GOLD Official',
    sellerId: '70287414',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    whatsapp: '+233241234567',
    paymentMethods: ['OPay', 'PayPal', 'Revolut'],
    priceRate: '1 USD = 9,900 Gold',
    refLink: 'https://softlify.com/join?ref=OFFICIAL-SELLER-70287414',
  },
];

// Local storage state helpers
const CURRENT_USER_KEY = 'soft_lify_current_user_v3';

export function getStoredUser(): UserProfile | null {
  const data = localStorage.getItem(CURRENT_USER_KEY);
  if (!data) return null;
  try {
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export function saveStoredUser(user: UserProfile) {
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
}

export function logoutUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}
