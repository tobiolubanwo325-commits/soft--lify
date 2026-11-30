import React from 'react';
import { Home, Gamepad2, Sparkles, MessageSquare, User } from 'lucide-react';

interface Props {
  activeTab: string;
  onChangeTab: (tab: string) => void;
  unreadMessagesCount?: number;
}

export const BottomNav: React.FC<Props> = ({ activeTab, onChangeTab, unreadMessagesCount = 1 }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white/95 backdrop-blur-md border-t border-gray-100 px-4 py-2 flex justify-between items-center z-50 shadow-lg">
      <button
        onClick={() => onChangeTab('home')}
        className={`flex flex-col items-center transition ${
          activeTab === 'home' ? 'text-[#00BFFF]' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <Home className="w-6 h-6" />
        <span className="text-[10px] font-semibold mt-1">Home</span>
      </button>

      <button
        onClick={() => onChangeTab('game')}
        className={`flex flex-col items-center transition ${
          activeTab === 'game' ? 'text-[#00BFFF]' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <Gamepad2 className="w-6 h-6" />
        <span className="text-[10px] font-semibold mt-1">Game</span>
      </button>

      <button
        onClick={() => onChangeTab('moment')}
        className={`flex flex-col items-center transition ${
          activeTab === 'moment' ? 'text-[#00BFFF]' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <Sparkles className="w-6 h-6" />
        <span className="text-[10px] font-semibold mt-1">Moment</span>
      </button>

      <button
        onClick={() => onChangeTab('message')}
        className={`flex flex-col items-center relative transition ${
          activeTab === 'message' ? 'text-[#00BFFF]' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <MessageSquare className="w-6 h-6" />
        {unreadMessagesCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow">
            {unreadMessagesCount}
          </span>
        )}
        <span className="text-[10px] font-semibold mt-1">Message</span>
      </button>

      <button
        onClick={() => onChangeTab('mine')}
        className={`flex flex-col items-center transition ${
          activeTab === 'mine' ? 'text-[#00BFFF]' : 'text-gray-400 hover:text-gray-600'
        }`}
      >
        <User className="w-6 h-6" />
        <span className="text-[10px] font-semibold mt-1">Mine</span>
      </button>
    </div>
  );
};
