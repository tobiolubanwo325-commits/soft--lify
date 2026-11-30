import React, { useState, useEffect } from 'react';
import { LiveRoom, UserProfile } from '../types';
import { MOCK_LIVE_ROOMS } from '../services/liveService';
import { Search, Trophy, Globe, Radio, Video, Users, Sparkles, Plus, Gift, Flame, Download } from 'lucide-react';

interface Props {
  user: UserProfile;
  onOpenLiveRoom: (room: LiveRoom) => void;
  onOpenAudioRoom: (room: LiveRoom) => void;
  onOpenReward: () => void;
  onOpenRecharge: () => void;
}

const COUNTRIES_FILTER = ['Popular', 'Philippines', 'Nepal', 'India', 'Spain'];

const SLIDING_BANNERS = [
  {
    title: 'Just Playing live 🎶',
    subtitle: 'Top Creator Live Broadcast - Join now!',
    image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=400',
  },
  {
    title: 'Fresh starts & happy returns',
    subtitle: 'Win up to 500,000 coins in live PK events!',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
  },
  {
    title: 'VIP Elite Gala Night 👑',
    subtitle: 'Exclusive rewards for top agency hosts.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400',
  },
];

export const HomeExplore: React.FC<Props> = ({
  user,
  onOpenLiveRoom,
  onOpenAudioRoom,
  onOpenReward,
  onOpenRecharge,
}) => {
  const [topTab, setTopTab] = useState<'following' | 'explore' | 'foryou' | 'new'>('explore');
  const [selectedCountry, setSelectedCountry] = useState('Popular');
  const [currentBanner, setCurrentBanner] = useState(0);
  const [showInstallPrompt, setShowInstallPrompt] = useState(true);

  useEffect(() => {
    const bannerTimer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % SLIDING_BANNERS.length);
    }, 3500);
    return () => clearInterval(bannerTimer);
  }, []);

  const banner = SLIDING_BANNERS[currentBanner];

  return (
    <div className="pb-24 pt-2 px-3 bg-white min-h-screen text-gray-950 font-sans max-w-md mx-auto">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-3 pt-2">
        <div className="flex gap-4 text-sm font-semibold text-gray-500 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setTopTab('following')}
            className={`pb-1 whitespace-nowrap transition ${
              topTab === 'following' ? 'text-gray-900 font-bold border-b-2 border-gray-900' : ''
            }`}
          >
            Following
          </button>
          <button
            onClick={() => setTopTab('explore')}
            className={`pb-1 whitespace-nowrap transition ${
              topTab === 'explore' ? 'text-gray-900 font-bold border-b-2 border-[#FF8A00]' : ''
            }`}
          >
            Explore
          </button>
          <button
            onClick={() => setTopTab('foryou')}
            className={`pb-1 whitespace-nowrap transition ${
              topTab === 'foryou' ? 'text-gray-900 font-bold border-b-2 border-gray-900' : ''
            }`}
          >
            For You
          </button>
          <button
            onClick={() => setTopTab('new')}
            className={`pb-1 whitespace-nowrap transition ${
              topTab === 'new' ? 'text-gray-900 font-bold border-b-2 border-gray-900' : ''
            }`}
          >
            New
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={() => alert('Search SOFT LIFY rooms')} className="text-gray-700 hover:text-black">
            <Search className="w-5 h-5" />
          </button>
          <button onClick={() => alert('Leaderboard & Rankings')} className="text-[#FFD700] hover:scale-105 transition">
            <Trophy className="w-6 h-6 fill-[#FFD700]" />
          </button>
        </div>
      </div>

      {/* PWA Install Banner */}
      {showInstallPrompt && (
        <div className="bg-[#FFF8E1] border border-amber-200 p-2.5 rounded-2xl mb-3 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#FF8A00] text-white flex items-center justify-center font-bold text-xs shadow">
              SL
            </div>
            <div>
              <p className="text-xs font-bold text-gray-900">Install SOFT LIFY App</p>
              <p className="text-[10px] text-gray-500">Add to home screen for fast full-screen experience</p>
            </div>
          </div>
          <button
            onClick={() => {
              alert('SOFT LIFY PWA Installed successfully on your device!');
              setShowInstallPrompt(false);
            }}
            className="px-3 py-1.5 bg-[#FF8A00] text-white rounded-xl text-xs font-bold shadow flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" /> Install
          </button>
        </div>
      )}

      {/* Sliding Banner ("Just Playing" / Live Banners) */}
      <div className="relative w-full h-32 rounded-2xl overflow-hidden mb-4 shadow-md bg-gradient-to-r from-purple-600 via-pink-500 to-amber-400 p-4 text-white flex items-center justify-between">
        <div className="z-10">
          <span className="bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase">
            🔥 Just Playing
          </span>
          <h2 className="text-xl font-black mt-1 leading-tight">{banner.title}</h2>
          <p className="text-xs text-white/90 mt-0.5">{banner.subtitle}</p>
        </div>
        <div className="absolute right-2 bottom-0 w-28 h-28 opacity-95">
          <img src={banner.image} alt="banner" className="w-full h-full object-cover rounded-xl shadow" />
        </div>
      </div>

      {/* Top 3 Feature Cards */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        <div
          onClick={onOpenRecharge}
          className="bg-[#FFF8E1] p-3 rounded-2xl border border-amber-200 shadow-sm flex flex-col items-center cursor-pointer hover:bg-amber-100 transition"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-[#FF8A00] flex items-center justify-center text-white mb-1 shadow">
            <Gift className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-gray-800">Gift</span>
          <span className="text-[10px] text-gray-500">Recharge</span>
        </div>

        <div
          onClick={() => alert('Gift Wall: View top collector achievements!')}
          className="bg-purple-50 p-3 rounded-2xl border border-purple-100 shadow-sm flex flex-col items-center cursor-pointer hover:bg-purple-100 transition"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center text-white mb-1 shadow">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-purple-900">Gift Wall</span>
          <span className="text-[10px] text-purple-600">Active Lv.1</span>
        </div>

        <div
          onClick={onOpenReward}
          className="bg-pink-50 p-3 rounded-2xl border border-pink-100 shadow-sm flex flex-col items-center cursor-pointer hover:bg-pink-100 transition"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-500 to-rose-600 flex items-center justify-center text-white mb-1 shadow">
            <Flame className="w-5 h-5" />
          </div>
          <span className="text-xs font-bold text-pink-900">Activity</span>
          <span className="text-[10px] text-pink-600">Daily Task</span>
        </div>
      </div>

      {/* Mode Filters */}
      <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => onOpenAudioRoom(MOCK_LIVE_ROOMS[0])}
          className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-sky-400 to-[#00BFFF] text-white rounded-full text-xs font-bold shadow-md hover:scale-105 transition shrink-0"
        >
          <Radio className="w-3.5 h-3.5" /> Stage (Audio)
        </button>
        <button
          onClick={() => onOpenLiveRoom(MOCK_LIVE_ROOMS[0])}
          className="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full text-xs font-bold shadow-md hover:scale-105 transition shrink-0"
        >
          <Video className="w-3.5 h-3.5" /> Video Live
        </button>
        <button
          onClick={() => onOpenAudioRoom(MOCK_LIVE_ROOMS[1])}
          className="flex items-center gap-1.5 px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-xs font-bold shadow-sm border border-amber-200 hover:bg-amber-200 transition shrink-0"
        >
          <Users className="w-3.5 h-3.5 text-amber-600" /> Party Room
        </button>
      </div>

      {/* Country Filter Pills */}
      <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar">
        {COUNTRIES_FILTER.map((country) => (
          <button
            key={country}
            onClick={() => setSelectedCountry(country)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
              selectedCountry === country
                ? 'bg-[#00BFFF] text-white shadow-sm'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {country === 'Popular' ? '🔥 Popular' : country}
          </button>
        ))}
      </div>

      {/* Live Rooms Grid */}
      <div className="grid grid-cols-2 gap-3">
        {MOCK_LIVE_ROOMS.map((room) => (
          <div
            key={room.id}
            onClick={() => (room.isAudioRoom ? onOpenAudioRoom(room) : onOpenLiveRoom(room))}
            className="relative bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 cursor-pointer group hover:shadow-xl transition flex flex-col"
          >
            <div className="relative w-full h-44 bg-gray-200 overflow-hidden">
              <img
                src={room.hostAvatar}
                alt={room.hostName}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

              <span className="absolute top-2 left-2 bg-pink-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow flex items-center gap-1">
                PK
              </span>

              <span className="absolute top-2 right-2 bg-black/40 backdrop-blur-sm text-white text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                ill {room.viewersCount}
              </span>

              <div className="absolute bottom-2 left-2 right-2 text-white">
                <p className="text-xs font-bold truncate drop-shadow">{room.title}</p>
                <div className="flex items-center gap-1 mt-1">
                  <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded text-white font-medium">
                    🇳🇬 {room.hostName}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Floating Go Live Button */}
      <button
        onClick={() => onOpenLiveRoom(MOCK_LIVE_ROOMS[0])}
        className="fixed bottom-20 right-6 z-40 bg-gradient-to-r from-[#00BFFF] to-pink-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition flex items-center gap-2 font-bold text-xs"
      >
        <Video className="w-5 h-5 animate-bounce" />
        <span className="hidden sm:inline">Go Live</span>
      </button>
    </div>
  );
};
