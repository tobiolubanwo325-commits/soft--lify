import React, { useState } from 'react';
import { LiveRoom, UserProfile, GiftItem } from '../types';
import {
  X,
  Heart,
  Gift,
  Smile,
  Shield,
  Video,
  Sparkles,
  Users,
  Trophy,
  Star,
  Settings,
  MessageCircle,
  Camera,
  Sliders,
  Flame,
  Award,
  Search,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  room: LiveRoom;
  user: UserProfile;
  onClose: () => void;
  onOpenRecharge: () => void;
}

interface ExtendedGift extends GiftItem {
  image?: string;
  isWorldBroadcast?: boolean;
}

const GIFTS_BY_CATEGORY: { [key: string]: ExtendedGift[] } = {
  sweet: [
    { id: 'sw1', name: 'Pink Lollipop', price: 10, icon: '🍭', category: 'like', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.37_PM_693d22e8.jpeg' },
    { id: 'sw2', name: 'Color Candies', price: 20, icon: '🍬', category: 'like', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.37_PM_693d22e8.jpeg' },
    { id: 'sw3', name: 'Cupcake', price: 50, icon: '🧁', category: 'hot', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.37_PM_693d22e8.jpeg' },
    { id: 'sw4', name: 'Chocolate Box', price: 99, icon: '🍫', category: 'hot', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.37_PM_693d22e8.jpeg' },
    { id: 'sw5', name: 'Pink Heart', price: 199, icon: '💖', category: 'hot', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.37_PM_693d22e8.jpeg' },
  ],
  love: [
    { id: 'lv1', name: 'Love Card', price: 199, icon: '💌', category: 'fan', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.38_PM_bf6f81a5.jpeg' },
    { id: 'lv2', name: 'Gift Card', price: 299, icon: '🎁', category: 'fan', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.38_PM_bf6f81a5.jpeg' },
    { id: 'lv3', name: 'Teddy Bear', price: 499, icon: '🧸', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.38_PM_bf6f81a5.jpeg' },
    { id: 'lv4', name: 'Diamond Ring', price: 999, icon: '💍', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.38_PM_bf6f81a5.jpeg' },
    { id: 'lv5', name: 'Red Rose', price: 999, icon: '🌹', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.38_PM_bf6f81a5.jpeg' },
  ],
  luxury: [
    { id: 'lx1', name: 'Blue Gift Box', price: 1999, icon: '📦', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.39_PM_8142b5a8.jpeg' },
    { id: 'lx2', name: 'Guitar', price: 2999, icon: '🎸', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.39_PM_8142b5a8.jpeg' },
    { id: 'lx3', name: 'Perfume', price: 3999, icon: '🌸', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.39_PM_8142b5a8.jpeg' },
    { id: 'lx4', name: 'Diamond Necklace', price: 4999, icon: '📿', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.39_PM_8142b5a8.jpeg' },
    { id: 'lx5', name: 'Red Lips', price: 5999, icon: '💋', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.31.39_PM_8142b5a8.jpeg' },
  ],
  vip: [
    { id: 'vp1', name: 'Crown', price: 9999, icon: '👑', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.41.43_PM_9dde4815.jpeg' },
    { id: 'vp2', name: 'Private Jet', price: 19999, icon: '✈️', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.41.43_PM_9dde4815.jpeg' },
    { id: 'vp3', name: 'Yacht', price: 29999, icon: '🛥️', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.41.43_PM_9dde4815.jpeg' },
    { id: 'vp4', name: 'Gold Watch', price: 49999, icon: '⌚', category: 'exclusive', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.41.43_PM_9dde4815.jpeg' },
    { id: 'vp5', name: 'Villa / Mansion', price: 99999, icon: '🏰', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.41.43_PM_9dde4815.jpeg' },
  ],
  world: [
    { id: 'wb1', name: 'Giant Golden Tiger', price: 10000, icon: '🐅', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.43.23_PM_755e223f.jpeg', isWorldBroadcast: true },
    { id: 'wb2', name: 'King Lion Fire Mane', price: 25000, icon: '🦁', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.43.23_PM_755e223f.jpeg', isWorldBroadcast: true },
    { id: 'wb3', name: 'Golden Shark Diamond', price: 40000, icon: '🦈', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.43.23_PM_755e223f.jpeg', isWorldBroadcast: true },
    { id: 'wb4', name: 'Giant Eagle Lightning', price: 60000, icon: '🦅', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.43.23_PM_755e223f.jpeg', isWorldBroadcast: true },
    { id: 'wb5', name: 'Golden Whale Flying', price: 80000, icon: '🐋', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.43.23_PM_755e223f.jpeg', isWorldBroadcast: true },
    { id: 'wb6', name: 'Golden Galaxy Universe', price: 100000, icon: '🌌', category: 'effects', image: '/assets/aistudio/WhatsApp_Image_2026-11-29_at_8.43.24_PM_ebad3e7a.jpeg', isWorldBroadcast: true },
  ],
};

export const LiveRoomView: React.FC<Props> = ({ room, user, onClose, onOpenRecharge }) => {
  const [chatMessages, setChatMessages] = useState<Array<{ id: string; sender: string; text: string; isJoin?: boolean }>>([
    { id: '1', sender: 'System', text: 'Like Boost is active! Encourage viewers to double-tap for likes to boost traffic.' },
    { id: '2', sender: 'SOFT BOSS', text: '👋 Joined', isJoin: true },
    { id: '3', sender: 'Skyian', text: 'Sent Crown 👑 x1' },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [showToolsModal, setShowToolsModal] = useState(false);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [showAdminsModal, setShowAdminsModal] = useState(false);
  const [activeGiftTab, setActiveGiftTab] = useState<'sweet' | 'love' | 'luxury' | 'vip' | 'world'>('sweet');
  const [selectedGift, setSelectedGift] = useState<ExtendedGift>(GIFTS_BY_CATEGORY['sweet'][0]);
  const [giftQuantity, setGiftQuantity] = useState(1);
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeChatTab, setActiveChatTab] = useState<'all' | 'room' | 'chat'>('all');
  const [endConfirm, setEndConfirm] = useState(false);
  const [worldBroadcastPopup, setWorldBroadcastPopup] = useState<string | null>(null);

  const isHostOrAgency = user.role !== 'normal_user';

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages((prev) => [...prev, { id: Date.now().toString(), sender: user.name, text: inputMsg }]);
    setInputMsg('');
  };

  const handleDoubleTap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setHearts((prev) => [...prev, { id: Date.now(), x, y }]);
    confetti({
      particleCount: 10,
      spread: 70,
      origin: { x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight },
    });

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => Date.now() - h.id < 1000));
    }, 1000);
  };

  const handleSendGiftAction = () => {
    const totalCost = selectedGift.price * giftQuantity;
    if (user.gold < totalCost) {
      alert('Insufficient gold! Please recharge.');
      onOpenRecharge();
      return;
    }
    confetti({ particleCount: 70, spread: 90, origin: { y: 0.5 } });

    if (selectedGift.isWorldBroadcast) {
      setWorldBroadcastPopup(`${user.name} sent WORLD BROADCAST GIFT: ${selectedGift.name}! 🌟🔥`);
      setTimeout(() => setWorldBroadcastPopup(null), 4000);
    }

    setChatMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), sender: user.name, text: `Sent ${selectedGift.name} ${selectedGift.icon} x${giftQuantity} to ${room.hostName}` },
    ]);
    setShowGiftModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black max-w-md mx-auto overflow-hidden flex flex-col font-sans select-none">
      {/* Background Video / Avatar Stream */}
      <div onClick={handleDoubleTap} className="absolute inset-0 z-0 cursor-pointer">
        <img src={room.hostAvatar} alt="stream" className="w-full h-full object-cover filter brightness-90 blur-xs scale-105" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/80"></div>
      </div>

      {/* World Broadcast Full Screen Effect Overlay */}
      {worldBroadcastPopup && (
        <div className="absolute inset-0 z-50 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center animate-fadeIn">
          <div className="w-40 h-40 rounded-full border-4 border-[#FFD700] p-2 mb-4 animate-bounce">
            <img src={selectedGift.image} alt="gift" className="w-full h-full rounded-full object-cover shadow-2xl" />
          </div>
          <h2 className="text-2xl font-black text-[#FFD700] mb-2 drop-shadow-lg">WORLD BROADCAST EVENT!</h2>
          <p className="text-sm font-bold text-white mb-4">{worldBroadcastPopup}</p>
          <span className="bg-[#FFD700] text-black font-extrabold px-6 py-2 rounded-full text-xs shadow-xl">
            🪙 {selectedGift.price * giftQuantity} COINS
          </span>
        </div>
      )}

      {/* Floating Hearts Animation */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute text-pink-500 animate-floatUp text-2xl z-30 pointer-events-none"
          style={{ left: h.x, top: h.y }}
        >
          ❤️
        </span>
      ))}

      {/* TOP BAR */}
      <div className="relative z-20 px-3 pt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md rounded-full px-2.5 py-1 border border-white/10">
          <img src={room.hostAvatar} alt="host" className="w-8 h-8 rounded-full object-cover border border-pink-400" />
          <div className="text-white">
            <p className="text-xs font-bold leading-tight truncate max-w-[80px]">{room.hostName}</p>
            <p className="text-[10px] text-gray-300">0 viewers</p>
          </div>
          {!isFollowing && (
            <button
              onClick={() => setIsFollowing(true)}
              className="bg-[#00BFFF] hover:bg-sky-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow transition"
            >
              + Follow
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-white text-[11px]">
          <span className="bg-[#FFD700] text-black font-extrabold px-1.5 py-0.5 rounded text-[10px]">Hour 100+</span>
          <span className="text-[#FFD700] font-bold">2,000/h</span>
          <button onClick={() => alert('Make A Wish feature activated!')} className="bg-amber-500/80 p-1 rounded-full text-white">
            <Star className="w-3 h-3 fill-white" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setEndConfirm(true)}
            className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md text-white flex items-center justify-center hover:bg-red-600 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Sub-top progress bar & Gift Banner */}
      <div className="relative z-20 px-3 mt-2 flex flex-col gap-1.5">
        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1 rounded-xl text-white text-xs w-fit border border-white/10">
          <span className="text-gray-300">27.53%</span>
          <div className="w-16 h-1.5 bg-white/20 rounded-full overflow-hidden">
            <div className="w-[27.53%] h-full bg-[#FFD700]"></div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-500/90 to-[#FFD700]/90 backdrop-blur-md text-black px-3 py-1.5 rounded-xl shadow-lg flex items-center justify-between border border-amber-300/40">
          <div className="flex items-center gap-1.5">
            <span className="text-base">👑</span>
            <div>
              <p className="text-xs font-black">Skyian sent 👑 Crown</p>
              <p className="text-[10px] font-semibold text-amber-900">won 116,233 🪙</p>
            </div>
          </div>
          <span className="text-[10px] font-bold bg-white/40 px-2 py-0.5 rounded-full">Gift Banner</span>
        </div>
      </div>

      {/* MIDDLE FEED */}
      <div className="flex-1 relative z-20 px-3 flex flex-col justify-end pb-3 overflow-hidden pointer-events-none">
        <div className="pointer-events-auto bg-black/60 backdrop-blur-md border border-white/10 p-2.5 rounded-2xl mb-2 text-white text-xs shadow-md">
          <div className="flex items-center gap-1.5 mb-1 text-[#00BFFF] font-bold">
            <Sparkles className="w-4 h-4" /> Live Assistant
          </div>
          <p className="text-[11px] text-gray-200 leading-snug">
            Hey, I'm your Live Assistant. Send World Broadcast gifts to engage all viewers instantly!
          </p>
        </div>

        <p className="text-[10px] text-amber-300/95 bg-black/40 backdrop-blur-sm p-1.5 rounded-lg mb-2 leading-tight">
          Gift-for-cash rebate transactions are strictly prohibited. Administrators conduct 24-hour monitoring.
        </p>

        <div className="absolute left-3 top-1/3 flex flex-col gap-2 pointer-events-auto">
          {['all', 'room', 'chat'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveChatTab(tab as any)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition shadow uppercase ${
                activeChatTab === tab ? 'bg-[#00BFFF] text-white' : 'bg-black/50 text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="max-h-44 overflow-y-auto no-scrollbar space-y-1.5 mb-2 pointer-events-auto">
          {chatMessages.map((msg) => (
            <div key={msg.id} className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-xl text-xs text-white w-fit max-w-[90%] border border-white/5">
              <span className="text-[#FFD700] font-bold mr-1.5">{msg.sender}:</span>
              <span className="text-gray-100">{msg.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="relative z-30 bg-black/80 backdrop-blur-md px-3 py-2.5 flex items-center gap-2 border-t border-white/10">
        <form onSubmit={handleSendChat} className="flex-1 flex items-center bg-white/10 rounded-full px-3 py-1.5 border border-white/10">
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            placeholder="Say something..."
            className="w-full bg-transparent text-white text-xs outline-none placeholder-gray-400"
          />
          <Smile className="w-4 h-4 text-gray-300 ml-1 cursor-pointer hover:text-white" />
        </form>

        <button
          onClick={() => setShowGiftModal(true)}
          className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-500 to-rose-500 text-white flex items-center justify-center shadow-lg hover:scale-105 transition shrink-0"
        >
          <Gift className="w-5 h-5" />
        </button>

        <button
          onClick={() => alert('PK Match Battle started!')}
          className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white font-black text-xs flex items-center justify-center shadow-lg hover:scale-105 transition shrink-0"
        >
          PK
        </button>

        <button
          onClick={() => setShowToolsModal(true)}
          className="w-10 h-10 rounded-full bg-white/20 text-white flex items-center justify-center shadow hover:bg-white/30 transition shrink-0"
        >
          <Sliders className="w-5 h-5" />
        </button>

        {isHostOrAgency && (
          <button
            onClick={() => setEndConfirm(true)}
            className="px-3 py-2 rounded-xl bg-red-600 text-white text-xs font-bold shadow hover:bg-red-700 transition shrink-0"
          >
            End Live
          </button>
        )}
      </div>

      {/* END CONFIRMATION */}
      {endConfirm && (
        <div className="absolute inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-2xl p-5 w-full max-w-xs shadow-2xl text-center">
            <h3 className="text-base font-bold mb-2">End Live Stream?</h3>
            <p className="text-xs text-gray-500 mb-4">Are you sure you want to end your live broadcast?</p>
            <div className="flex gap-2">
              <button onClick={() => setEndConfirm(false)} className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-xs">
                No
              </button>
              <button onClick={onClose} className="flex-1 py-2.5 bg-red-600 text-white rounded-xl font-bold text-xs shadow">
                Yes, End Live
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TOOLS MODAL */}
      {showToolsModal && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm flex flex-col justify-end animate-fadeIn">
          <div className="bg-black/95 text-white rounded-t-3xl p-4 max-h-[85vh] overflow-y-auto border-t border-white/20 shadow-2xl">
            <div className="flex justify-between items-center mb-4 pb-2 border-b border-white/10">
              <h3 className="text-sm font-bold tracking-wide">Live Room Tools</h3>
              <button onClick={() => setShowToolsModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {isHostOrAgency && (
              <div className="mb-4">
                <p className="text-[11px] font-bold text-gray-400 mb-3 uppercase tracking-wider">Host Tools</p>
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div onClick={() => { setShowToolsModal(false); setShowAdminsModal(true); }} className="flex flex-col items-center cursor-pointer group">
                    <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white group-hover:bg-[#FF8A00] transition shadow">
                      <Shield className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold mt-1.5">Admins</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ADMINS MODAL */}
      {showAdminsModal && (
        <div className="absolute inset-0 z-50 bg-white text-gray-900 flex flex-col animate-fadeIn">
          <div className="px-4 py-3 border-b border-gray-200 flex items-center justify-between bg-white shadow-sm">
            <div className="flex items-center gap-3">
              <button onClick={() => setShowAdminsModal(false)} className="text-gray-700 font-bold">&lt;</button>
              <h2 className="text-base font-bold">Admins</h2>
            </div>
            <button onClick={() => alert('+ Add Admin')} className="bg-[#00BFFF] text-white text-xs font-bold px-3 py-1.5 rounded-full shadow">
              + Add
            </button>
          </div>
          <div className="p-4 flex-1 overflow-y-auto">
            <p className="text-xs text-gray-500">Manage room admins, moderators, and streaming assistants here.</p>
          </div>
        </div>
      )}

      {/* GIFT PANEL MODAL WITH 5 EXACT TABS & UPLOADED IMAGE ASSETS */}
      {showGiftModal && (
        <div className="absolute inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end animate-fadeIn">
          <div className="bg-white text-gray-900 rounded-t-3xl p-4 max-h-[85vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <img src={room.hostAvatar} alt="host" className="w-8 h-8 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-bold">{room.hostName}</p>
                  <span className="text-[10px] bg-gray-100 px-2 py-0.5 rounded text-gray-600 font-semibold">Send to All</span>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-[#FFF8E1] px-3 py-1 rounded-full border border-amber-200 flex items-center gap-1">
                  <span className="text-xs font-bold text-amber-800">🪙 {user.gold.toLocaleString()}</span>
                  <button onClick={onOpenRecharge} className="text-[10px] bg-[#FF8A00] text-white font-bold px-2 py-0.5 rounded-full">
                    Recharge
                  </button>
                </div>
                <button onClick={() => setShowGiftModal(false)} className="text-gray-400 hover:text-black">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* 5 GIFT TABS: Sweet, Love, Luxury, VIP, World Broadcast */}
            <div className="flex gap-3 border-b border-gray-100 mb-3 text-xs font-bold overflow-x-auto no-scrollbar">
              {(['sweet', 'love', 'luxury', 'vip', 'world'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveGiftTab(tab);
                    setSelectedGift(GIFTS_BY_CATEGORY[tab][0]);
                  }}
                  className={`pb-2 capitalize transition whitespace-nowrap ${
                    activeGiftTab === tab ? 'text-[#FF8A00] border-b-2 border-[#FF8A00]' : 'text-gray-400 hover:text-gray-700'
                  }`}
                >
                  {tab === 'world' ? '🌟 World Broadcast' : tab}
                </button>
              ))}
            </div>

            {/* Gift Grid */}
            <div className="grid grid-cols-3 gap-2.5 overflow-y-auto max-h-64 p-1">
              {GIFTS_BY_CATEGORY[activeGiftTab].map((g) => (
                <div
                  key={g.id}
                  onClick={() => setSelectedGift(g)}
                  className={`flex flex-col items-center p-2.5 rounded-2xl cursor-pointer transition border-2 ${
                    selectedGift.id === g.id ? 'border-[#FFD700] bg-amber-50 shadow-md' : 'border-gray-100 bg-gray-50 hover:bg-gray-100'
                  }`}
                >
                  {g.image ? (
                    <img src={g.image} alt={g.name} className="w-14 h-14 object-cover rounded-xl mb-1 shadow" />
                  ) : (
                    <span className="text-3xl mb-1">{g.icon}</span>
                  )}
                  <p className="text-[11px] font-bold text-gray-900 truncate max-w-full">{g.name}</p>
                  <p className="text-[10px] text-amber-700 font-black">🪙 {g.price.toLocaleString()}</p>
                </div>
              ))}
            </div>

            {/* Bottom Actions with GOLD Send Button */}
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2 bg-gray-100 px-3 py-1.5 rounded-xl">
                <span className="text-xs font-bold text-gray-600">Qty:</span>
                <button onClick={() => setGiftQuantity(Math.max(1, giftQuantity - 1))} className="text-sm font-bold px-1 text-gray-500">-</button>
                <span className="text-xs font-bold">{giftQuantity}</span>
                <button onClick={() => setGiftQuantity(giftQuantity + 1)} className="text-sm font-bold px-1 text-gray-500">+</button>
              </div>

              <button
                onClick={handleSendGiftAction}
                className="px-6 py-2.5 bg-[#FFD700] hover:bg-amber-400 text-black font-black text-xs rounded-xl shadow-lg transition"
              >
                Send ({ (selectedGift.price * giftQuantity).toLocaleString() } 🪙)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
