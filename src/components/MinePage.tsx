import React, { useState } from 'react';
import { UserProfile } from '../types';
import { WithdrawFlow } from './WithdrawFlow';
import {
  Wallet,
  Award,
  Sparkles,
  Gift,
  Users,
  Heart,
  Store,
  Shield,
  ChevronRight,
  Crown,
  Settings,
  Scan,
  Coins,
  CheckCircle2,
  XCircle,
  Copy,
  MessageCircle,
  HelpCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  user: UserProfile;
  onOpenAgentAccount: () => void;
  onOpenReward: () => void;
  onOpenRecharge: () => void;
  onOpenSystemNotice: () => void;
}

export const MinePage: React.FC<Props> = ({
  user,
  onOpenAgentAccount,
  onOpenReward,
  onOpenRecharge,
  onOpenSystemNotice,
}) => {
  const [currentView, setCurrentView] = useState<'profile' | 'points' | 'withdraw' | 'team' | 'approvals'>('profile');
  const [profileTab, setProfileTab] = useState<'users' | 'host' | 'agency'>('host');

  const handleExchangePoints = () => {
    confetti({ particleCount: 40 });
    alert('Successfully exchanged Points for Gold!');
  };

  if (currentView === 'withdraw') {
    return <WithdrawFlow user={user} onBack={() => setCurrentView('points')} onExchangeGold={handleExchangePoints} />;
  }

  if (currentView === 'points') {
    return (
      <div className="pb-28 pt-3 px-3 bg-white min-h-screen text-gray-900 font-sans max-w-md mx-auto">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
          <button onClick={() => setCurrentView('profile')} className="text-xl font-bold">&lt;</button>
          <h1 className="text-base font-bold">Points & Earnings</h1>
          <button onClick={() => alert('Points details')} className="text-xs text-[#00BFFF] font-bold">Details</button>
        </div>

        {/* Pink Gradient Card */}
        <div className="bg-gradient-to-r from-pink-600 via-rose-500 to-amber-400 p-5 rounded-2xl text-white shadow-xl mb-4">
          <p className="text-xs text-white/90">Available Points</p>
          <h2 className="text-3xl font-black mt-1">💖 {user.points.toLocaleString()}</h2>
          <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/20 text-xs">
            <span>Total Earned: 124,500</span>
            <span className="flex items-center gap-1">Unconfirmed: 0 <HelpCircle className="w-3.5 h-3.5" /></span>
          </div>
        </div>

        {/* Income filter */}
        <div className="flex justify-between items-center mb-3 text-xs font-bold text-gray-700 bg-gray-50 p-2.5 rounded-xl">
          <span>Income Breakdown (Last 30 days)</span>
          <span className="text-[#FF8A00]">Filter v</span>
        </div>

        <div className="space-y-2 mb-4 text-xs">
          <div className="flex justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-gray-700">Livestream Gold Gifts</span>
            <span className="font-bold text-pink-600">+45,200 Gold</span>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-gray-700">Party Audio Room</span>
            <span className="font-bold text-pink-600">+12,000 Gold</span>
          </div>
          <div className="flex justify-between p-3 bg-gray-50 rounded-xl">
            <span className="text-gray-700">Team Commission</span>
            <span className="font-bold text-pink-600">+27,300 Gold</span>
          </div>
        </div>

        <div className="space-y-2">
          <button
            onClick={() => setCurrentView('withdraw')}
            className="w-full py-3.5 bg-[#FF8A00] hover:bg-orange-600 text-white font-bold rounded-2xl shadow text-xs"
          >
            Withdraw Now
          </button>
          <button
            onClick={handleExchangePoints}
            className="w-full py-3.5 bg-white border-2 border-[#FF8A00] text-[#FF8A00] font-bold rounded-2xl text-xs hover:bg-amber-50"
          >
            Exchange Points for Gold
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-28 pt-3 px-3 bg-white min-h-screen text-gray-900 font-sans max-w-md mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-black">Me & Community</h1>
        <div className="flex items-center gap-3">
          <button onClick={() => setCurrentView('approvals')} className="text-amber-600 text-xs font-bold bg-amber-50 px-2.5 py-1 rounded-full border border-amber-200">
            Approvals
          </button>
          <button onClick={() => setCurrentView('team')} className="text-[#00BFFF] text-xs font-bold bg-sky-50 px-2.5 py-1 rounded-full border border-sky-200">
            My Team
          </button>
          <button onClick={() => alert('Settings opened')} className="text-gray-800">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* USER PROFILE CARD (WITH REAL UPLOADED PHOTO) */}
      <div className="flex items-center justify-between mb-4 bg-gray-50 p-3.5 rounded-2xl border border-gray-100 shadow-sm">
        <div className="flex items-center gap-3">
          {user.avatar ? (
            <img src={user.avatar} alt="avatar" className="w-16 h-16 rounded-full object-cover border-2 border-pink-400 shadow" />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-500">
              No Photo
            </div>
          )}
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-base font-black text-gray-900">{user.name}</span>
              <span className="text-xs">🇳🇬</span>
              <span className="bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                {user.role.replace('_', ' ')}
              </span>
              <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                {user.approvalStatus.toUpperCase()}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-1">ID: {user.id}</p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-md">
                🪙 {user.diamonds}
              </span>
              <span
                onClick={() => setCurrentView('points')}
                className="bg-pink-100 text-pink-700 text-[10px] font-bold px-2 py-0.5 rounded-md cursor-pointer hover:bg-pink-200"
              >
                💖 {user.points} Points &gt;
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* OFFICIAL SELLER REFERRAL LINK BOX */}
      <div className="bg-[#FFF8E1] border border-amber-200 p-3.5 rounded-2xl mb-4 shadow-sm">
        <p className="text-xs font-bold text-amber-900 mb-1">Your Official Gold Seller Link:</p>
        <div className="flex items-center gap-2">
          <input
            type="text"
            readOnly
            value={`https://softlify.com/join?ref=OFFICIAL-${user.id}`}
            className="w-full bg-white px-3 py-1.5 rounded-xl border border-amber-200 text-[11px] font-mono text-gray-700 outline-none"
          />
          <button
            onClick={() => alert('Official Gold Seller link copied to clipboard!')}
            className="px-3 py-1.5 bg-[#FF8A00] text-white text-xs font-bold rounded-xl shadow shrink-0 flex items-center gap-1"
          >
            <Copy className="w-3.5 h-3.5" /> Copy
          </button>
        </div>
        <button
          onClick={onOpenRecharge}
          className="w-full mt-2 py-2 bg-white border border-[#FF8A00] text-[#FF8A00] font-bold rounded-xl text-xs shadow-sm hover:bg-amber-50"
        >
          Buy Gold from My Official Gold Seller
        </button>
      </div>

      {/* PROFILE TABS */}
      <div className="bg-[#FFF8E1] p-1.5 rounded-2xl mb-4 flex justify-between shadow-sm border border-amber-200">
        {(['users', 'host', 'agency'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setProfileTab(tab)}
            className={`flex-1 py-2 text-xs font-bold rounded-xl transition uppercase ${
              profileTab === tab ? 'bg-[#FF8A00] text-white shadow' : 'text-gray-700 hover:text-black'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* GOLD & RECHARGE BALANCES */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div onClick={onOpenRecharge} className="bg-[#FFF8E1] border border-amber-200 p-3.5 rounded-2xl shadow-sm cursor-pointer hover:bg-amber-100 transition">
          <p className="text-xs text-gray-600 font-semibold">Gold Balance</p>
          <p className="text-xl font-black text-gray-900 mt-0.5">🪙 {user.gold.toLocaleString()}</p>
        </div>
        <div onClick={() => setCurrentView('points')} className="bg-pink-50 border border-pink-100 p-3.5 rounded-2xl shadow-sm cursor-pointer hover:bg-pink-100 transition">
          <p className="text-xs text-gray-600 font-semibold">Points Wallet</p>
          <p className="text-xl font-black text-pink-700 mt-0.5">💖 {user.points.toLocaleString()}</p>
        </div>
      </div>

      {/* AGENT TOOLS SECTION */}
      <div className="bg-[#FFF8E1] border border-amber-200 p-4 rounded-2xl mb-4 shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-xs font-extrabold text-amber-900 uppercase tracking-wide">Agent & Gold Center</h3>
          <button onClick={onOpenAgentAccount} className="text-xs font-bold text-[#FF8A00]">
            All &gt;
          </button>
        </div>
        <div className="grid grid-cols-4 gap-4 text-center">
          <div onClick={onOpenAgentAccount} className="flex flex-col items-center cursor-pointer group">
            <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-[#FF8A00] shadow-sm">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold mt-1">Agent</span>
          </div>
          <div onClick={onOpenAgentAccount} className="flex flex-col items-center cursor-pointer group">
            <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-purple-600 shadow-sm">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold mt-1">Add Host</span>
          </div>
          <div onClick={onOpenAgentAccount} className="flex flex-col items-center cursor-pointer group">
            <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-green-600 shadow-sm">
              <Shield className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold mt-1">Sellers</span>
          </div>
          <div onClick={onOpenAgentAccount} className="flex flex-col items-center cursor-pointer group">
            <div className="w-11 h-11 rounded-2xl bg-white flex items-center justify-center text-amber-600 shadow-sm">
              <Coins className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold mt-1">Trading</span>
          </div>
        </div>
      </div>
    </div>
  );
};
