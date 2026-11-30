export type UserRole = 'normal_user' | 'normal_host' | 'agency' | 'bd_admin' | 'admin' | 'official';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface UserProfile {
  id: string;
  name: string;
  stageName?: string;
  role: UserRole;
  avatar: string; // real uploaded photo or empty string
  country: string;
  countryCode: string;
  phone: string;
  gold: number;
  points: number;
  diamonds: number;
  followers: number;
  following: number;
  friends: number;
  visitors: number;
  agencyId?: string;
  bdAdminId?: string;
  adminId?: string;
  officialId?: string;
  approvalStatus: ApprovalStatus;
  rejectionReason?: string;
  officialSellerId?: string;
  joinedViaLink?: boolean;
  vipLevel: number;
  isVerified: boolean;
}

export interface LiveRoom {
  id: string;
  title: string;
  hostName: string;
  hostAvatar: string;
  hostId: string;
  viewersCount: number;
  isAudioRoom?: boolean;
  category: string;
  country: string;
  hourlyRate: string;
  progress: number;
}

export interface GiftItem {
  id: string;
  name: string;
  price: number;
  icon: string;
  category: 'like' | 'hot' | 'fan' | 'exclusive' | 'effects';
}

export interface SystemNotice {
  id: string;
  timestamp: string;
  message: string;
  hasTranslate?: boolean;
  translatedText?: string;
  type: 'processing' | 'lottery' | 'level' | 'gift' | 'expired' | 'approval';
  actionUrl?: string;
  imageUrl?: string;
}

export interface GoldSeller {
  id: string;
  name: string;
  sellerId: string;
  avatar: string;
  whatsapp: string;
  paymentMethods: string[];
  priceRate: string;
  refLink: string;
}
