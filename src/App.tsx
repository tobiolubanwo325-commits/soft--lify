import React, { useState, useEffect } from 'react';
import { UserProfile, LiveRoom } from './types';
import { getStoredUser, saveStoredUser, logoutUser, MOCK_LIVE_ROOMS } from './services/liveService';
import { SplashOrAuth } from './components/SplashOrAuth';
import { BottomNav } from './components/BottomNav';
import { HomeExplore } from './components/HomeExplore';
import { LiveRoomView } from './components/LiveRoom';
import { AudioLiveRoom } from './components/AudioLiveRoom';
import { RewardPage } from './components/RewardPage';
import { SystemNoticePage } from './components/SystemNoticePage';
import { AgentAccountPage } from './components/AgentAccountPage';
import { RechargeGoldPage } from './components/RechargeGoldPage';
import { MinePage } from './components/MinePage';
import { LiveConfigModal } from './components/LiveConfigModal';

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [currentView, setCurrentView] = useState<
    'main' | 'live_room' | 'audio_room' | 'reward' | 'system_notice' | 'agent_account' | 'recharge'
  >('main');
  const [activeLiveRoom, setActiveLiveRoom] = useState<LiveRoom>(MOCK_LIVE_ROOMS[0]);
  const [showConfigModal, setShowConfigModal] = useState<boolean>(false);

  useEffect(() => {
    const stored = getStoredUser();
    if (stored) {
      setUser(stored);
    }
  }, []);

  const handleCompleteAuth = (newUser: UserProfile) => {
    setUser(newUser);
    saveStoredUser(newUser);
    setCurrentView('main');
    setActiveTab('home');
  };

  if (!user) {
    return (
      <>
        <SplashOrAuth onComplete={handleCompleteAuth} onOpenConfig={() => setShowConfigModal(true)} />
        {showConfigModal && <LiveConfigModal onClose={() => setShowConfigModal(false)} />}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans max-w-md mx-auto relative overflow-x-hidden shadow-2xl">
      <div className="absolute top-2 right-2 z-40 flex items-center gap-1.5 pointer-events-auto">
        <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          LIVE MODE
        </span>
        <button
          onClick={() => setShowConfigModal(true)}
          className="text-[10px] bg-[#FFF8E1] text-[#FF8A00] font-bold px-2.5 py-0.5 rounded-full border border-amber-200 shadow-sm hover:bg-amber-100 transition"
        >
          Keys
        </button>
      </div>

      {currentView === 'live_room' && (
        <LiveRoomView
          room={activeLiveRoom}
          user={user}
          onClose={() => setCurrentView('main')}
          onOpenRecharge={() => setCurrentView('recharge')}
        />
      )}

      {currentView === 'audio_room' && (
        <AudioLiveRoom
          room={activeLiveRoom}
          user={user}
          onClose={() => setCurrentView('main')}
          onOpenRecharge={() => setCurrentView('recharge')}
        />
      )}

      {currentView === 'reward' && (
        <RewardPage onBack={() => setCurrentView('main')} onOpenRecharge={() => setCurrentView('recharge')} />
      )}

      {currentView === 'system_notice' && (
        <SystemNoticePage onBack={() => setCurrentView('main')} onOpenLottery={() => setCurrentView('reward')} />
      )}

      {currentView === 'agent_account' && (
        <AgentAccountPage user={user} onBack={() => setCurrentView('main')} onOpenRecharge={() => setCurrentView('recharge')} />
      )}

      {currentView === 'recharge' && <RechargeGoldPage user={user} onBack={() => setCurrentView('main')} />}

      {currentView === 'main' && (
        <>
          {activeTab === 'home' && (
            <HomeExplore
              user={user}
              onOpenLiveRoom={(room) => {
                setActiveLiveRoom(room);
                setCurrentView('live_room');
              }}
              onOpenAudioRoom={(room) => {
                setActiveLiveRoom(room);
                setCurrentView('audio_room');
              }}
              onOpenReward={() => setCurrentView('reward')}
              onOpenRecharge={() => setCurrentView('recharge')}
            />
          )}

          {activeTab === 'game' && (
            <div className="p-4 pt-12 text-center">
              <h2 className="text-xl font-bold mb-2">SOFT LIFY Games & Gold Arena</h2>
              <p className="text-xs text-gray-500 mb-4">Play live interactive games with hosts and win gold rewards.</p>
              <button
                onClick={() => setCurrentView('reward')}
                className="px-6 py-3 bg-[#FF8A00] text-white rounded-xl font-bold text-xs shadow"
              >
                Go to Reward Tasks
              </button>
            </div>
          )}

          {activeTab === 'moment' && (
            <div className="p-4 pt-12 text-center">
              <h2 className="text-xl font-bold mb-2">SOFT LIFY Moments</h2>
              <p className="text-xs text-gray-500 mb-4">Share short videos, photos and connect with fans globally.</p>
              <button
                onClick={() => setCurrentView('system_notice')}
                className="px-6 py-3 bg-[#00BFFF] text-white rounded-xl font-bold text-xs shadow"
              >
                View System Notices
              </button>
            </div>
          )}

          {activeTab === 'message' && (
            <div className="p-4 pt-12 text-center space-y-3">
              <h2 className="text-xl font-bold">Messages & Notices</h2>
              <button
                onClick={() => setCurrentView('system_notice')}
                className="w-full py-3 bg-gray-100 hover:bg-gray-200 rounded-xl text-xs font-bold flex items-center justify-between px-4 shadow-sm"
              >
                <span>System Notice (Official)</span>
                <span>&gt;</span>
              </button>
            </div>
          )}

          {activeTab === 'mine' && (
            <MinePage
              user={user}
              onOpenAgentAccount={() => setCurrentView('agent_account')}
              onOpenReward={() => setCurrentView('reward')}
              onOpenRecharge={() => setCurrentView('recharge')}
              onOpenSystemNotice={() => setCurrentView('system_notice')}
            />
          )}

          <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} />
        </>
      )}

      {showConfigModal && <LiveConfigModal onClose={() => setShowConfigModal(false)} />}
    </div>
  );
}
