import React, { useState } from 'react';
import { LiveRoom, UserProfile } from '../types';
import { X, Mic, MicOff, Gift, Sparkles, Smile, Share2, Users, Trophy } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  room: LiveRoom;
  user: UserProfile;
  onClose: () => void;
  onOpenRecharge: () => void;
}

export const AudioLiveRoom: React.FC<Props> = ({ room, user, onClose, onOpenRecharge }) => {
  const [chatMessages, setChatMessages] = useState([
    { id: '1', sender: 'System', text: 'Welcome to SOFT LIFY Audio Stage Room.' },
    { id: '2', sender: 'SOFT BOSS', text: '👋 Joined audio stage', isJoin: true },
  ]);
  const [inputMsg, setInputMsg] = useState('');
  const [isMuted, setIsMuted] = useState(false);
  const [isTalking, setIsTalking] = useState(false);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages((prev) => [...prev, { id: Date.now().toString(), sender: user.name, text: inputMsg }]);
    setInputMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-purple-950 via-indigo-900 to-black max-w-md mx-auto overflow-hidden flex flex-col font-sans text-white select-none">
      {/* TOP BAR */}
      <div className="px-4 pt-3 flex items-center justify-between">
        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md rounded-full px-3 py-1 border border-white/10">
          <img src={room.hostAvatar} alt="host" className="w-8 h-8 rounded-full object-cover border-2 border-amber-400" />
          <div>
            <p className="text-xs font-bold leading-tight">{room.hostName}</p>
            <p className="text-[10px] text-gray-300">Room ID: 1000046</p>
          </div>
          <button className="bg-[#00BFFF] text-white text-[10px] font-bold px-2 py-0.5 rounded-full ml-1">
            + Follow
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-full text-[10px] font-bold">
            100+ Hour
          </span>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center hover:bg-red-600 transition">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* MIDDLE STAGE & SEATS */}
      <div className="flex-1 px-4 flex flex-col items-center justify-center relative">
        {/* Host Avatar Big Circle with Mic Crown */}
        <div className="relative mb-6">
          <div className="w-28 h-28 rounded-full border-4 border-[#FFD700] p-1 shadow-2xl animate-pulse">
            <img src={room.hostAvatar} alt="host" className="w-full h-full rounded-full object-cover" />
          </div>
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFD700] text-black text-[10px] font-black px-3 py-0.5 rounded-full shadow">
            👑 Host
          </span>
          <span className={`absolute bottom-0 right-0 w-7 h-7 rounded-full flex items-center justify-center shadow ${isTalking ? 'bg-green-500 animate-ping' : 'bg-gray-700'}`}>
            <Mic className="w-4 h-4 text-white" />
          </span>
        </div>

        {/* Pink Chat Bubble */}
        <div className="bg-pink-500/90 text-white px-4 py-2 rounded-2xl text-xs font-semibold shadow-lg mb-4 animate-bounce">
          Come to my room to play ~ 🎙️✨
        </div>

        {/* Seat grid for audio users */}
        <div className="grid grid-cols-4 gap-4 w-full px-6 mb-4">
          {[1, 2, 3, 4].map((seat) => (
            <div key={seat} className="flex flex-col items-center">
              <div className="w-14 h-14 rounded-full bg-white/10 border-2 border-dashed border-white/30 flex items-center justify-center text-white/50 text-xs font-bold">
                Seat {seat}
              </div>
              <span className="text-[10px] text-gray-300 mt-1">Empty</span>
            </div>
          ))}
        </div>

        {/* Chat Feed */}
        <div className="w-full max-h-36 overflow-y-auto no-scrollbar space-y-1.5 px-2">
          {chatMessages.map((msg) => (
            <div key={msg.id} className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-xl text-xs text-white w-fit">
              <span className="text-[#FFD700] font-bold mr-1">{msg.sender}:</span>
              <span>{msg.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="bg-black/80 backdrop-blur-md px-4 py-3 flex items-center gap-3 border-t border-white/10">
        <form onSubmit={handleSendChat} className="flex-1 flex items-center bg-white/10 rounded-full px-3 py-2 border border-white/10">
          <input
            type="text"
            value={inputMsg}
            onChange={(e) => setInputMsg(e.target.value)}
            placeholder="Say something to audio stage..."
            className="w-full bg-transparent text-white text-xs outline-none placeholder-gray-400"
          />
        </form>

        {/* Hold to Talk button */}
        <button
          onMouseDown={() => setIsTalking(true)}
          onMouseUp={() => setIsTalking(false)}
          onTouchStart={() => setIsTalking(true)}
          onTouchEnd={() => setIsTalking(false)}
          className={`px-4 py-2 rounded-full font-bold text-xs shadow-lg transition flex items-center gap-1 ${
            isTalking ? 'bg-green-500 text-white animate-pulse' : 'bg-[#00BFFF] text-white'
          }`}
        >
          <Mic className="w-4 h-4" /> {isTalking ? 'Talking...' : 'Hold Talk'}
        </button>

        <button
          onClick={() => {
            confetti({ particleCount: 40 });
            setChatMessages((prev) => [...prev, { id: Date.now().toString(), sender: user.name, text: 'Sent Rose 🌹' }]);
          }}
          className="w-10 h-10 rounded-full bg-pink-500 text-white flex items-center justify-center shadow"
        >
          <Gift className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
