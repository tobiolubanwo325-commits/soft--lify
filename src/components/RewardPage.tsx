import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Gift, Play, Flame, Award, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  onBack: () => void;
  onOpenRecharge: () => void;
}

export const RewardPage: React.FC<Props> = ({ onBack, onOpenRecharge }) => {
  const [mainTab, setMainTab] = useState<'regular' | 'activity'>('regular');
  const [regularSubTab, setRegularSubTab] = useState<'daily' | 'live' | 'party' | 'pk' | 'fan'>('daily');
  const [collapses, setCollapses] = useState<{ [key: string]: boolean }>({
    daily1: true,
    party1: true,
    pk1: true,
    fan1: true,
    act1: true,
  });
  const [timeLeft, setTimeLeft] = useState(178); // 02:58 seconds countdown

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 180));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `0${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const toggleCollapse = (key: string) => {
    setCollapses((prev) => ({ ...prev, [key]: !prev.key }));
  };

  return (
    <div className="pb-24 pt-3 px-3 bg-white min-h-screen text-gray-900 font-sans max-w-md mx-auto">
      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="text-xl font-bold text-gray-800">
          &lt;
        </button>
        <h1 className="text-base font-bold tracking-wide">Reward</h1>
        <button onClick={() => alert('Reward Task Rules & Guidelines')} className="text-gray-600">
          <HelpCircle className="w-5 h-5" />
        </button>
      </div>

      {/* Today's Task Earnings Box */}
      <div className="bg-[#FFF8E1] border border-amber-200 rounded-2xl p-4 mb-4 shadow-sm flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-600">Today's Task Earnings</p>
          <div className="flex items-center gap-4 mt-1">
            <span className="text-base font-black text-pink-600 flex items-center gap-1">
              🪙 0 <span className="text-[10px] font-normal text-gray-500">Pink Coin</span>
            </span>
            <span className="text-base font-black text-amber-600 flex items-center gap-1">
              🪙 0 <span className="text-[10px] font-normal text-gray-500">Gold Coin</span>
            </span>
          </div>
        </div>
        <button
          onClick={() => {
            confetti({ particleCount: 30 });
            alert('Claimed task rewards successfully!');
          }}
          className="bg-[#FF8A00] hover:bg-orange-600 text-white font-bold text-xs px-4 py-2 rounded-xl shadow transition"
        >
          Claim
        </button>
      </div>

      {/* Banner "Little Things, Big Joy" */}
      <div className="relative w-full h-32 rounded-2xl overflow-hidden mb-4 shadow bg-gradient-to-r from-pink-500 via-purple-500 to-amber-400 p-4 text-white flex items-center justify-between">
        <div>
          <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold">Featured Campaign</span>
          <h2 className="text-lg font-black mt-1">Little Things, Big Joy</h2>
          <p className="text-[10px] text-white/90 mt-0.5">16/11/2026 - 30/11/2026 (UTC+8)</p>
        </div>
        <img
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
          alt="girl"
          className="w-24 h-24 rounded-xl object-cover shadow border border-white/20"
        />
      </div>

      {/* Main Tabs (Regular | Activity) */}
      <div className="flex bg-gray-100 p-1 rounded-2xl mb-4">
        <button
          onClick={() => setMainTab('regular')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            mainTab === 'regular' ? 'bg-[#FF8A00] text-white shadow' : 'text-gray-600'
          }`}
        >
          Regular
        </button>
        <button
          onClick={() => setMainTab('activity')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            mainTab === 'activity' ? 'bg-[#FF8A00] text-white shadow' : 'text-gray-600'
          }`}
        >
          Activity
        </button>
      </div>

      {/* REGULAR TAB CONTENT */}
      {mainTab === 'regular' && (
        <>
          {/* Small scroll tabs: Daily, Live, Party, PK Mission, Fan Club */}
          <div className="flex gap-2 mb-4 overflow-x-auto no-scrollbar pb-1">
            {(['daily', 'live', 'party', 'pk', 'fan'] as const).map((sub) => (
              <button
                key={sub}
                onClick={() => setRegularSubTab(sub)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase transition whitespace-nowrap ${
                  regularSubTab === sub ? 'bg-[#00BFFF] text-white shadow' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {sub === 'pk' ? 'PK Mission' : sub}
              </button>
            ))}
          </div>

          {/* DAILY SUB-TAB */}
          {regularSubTab === 'daily' && (
            <div className="space-y-3">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5 shadow-sm">
                <div className="flex justify-between items-center cursor-pointer" onClick={() => toggleCollapse('daily1')}>
                  <div>
                    <p className="text-xs font-bold">Every referral rewards</p>
                    <p className="text-[11px] text-pink-600 font-semibold">+400 🪙 | +140,000 points</p>
                  </div>
                  {collapses.daily1 ? <ChevronUp className="w-4 h-4 text-gray-500" /> : <ChevronDown className="w-4 h-4 text-gray-500" />}
                </div>
                {collapses.daily1 && (
                  <div className="mt-3 pt-3 border-t border-gray-200 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Invite users to download</span>
                      <button onClick={() => alert('Invite link copied!')} className="px-3 py-1 bg-[#FF8A00] text-white rounded-lg font-bold">
                        +400 GO &gt;
                      </button>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Go-live invite bonus</span>
                      <button onClick={() => alert('Invite host opened')} className="px-3 py-1 bg-[#FF8A00] text-white rounded-lg font-bold">
                        +140k GO &gt;
                      </button>
                    </div>
                  </div>
                )}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 shadow-sm flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-amber-900">VIP Daily Rewards</p>
                  <p className="text-[11px] text-amber-700">+35,000 bonus coins for elite VIPs</p>
                </div>
                <button onClick={onOpenRecharge} className="px-3.5 py-1.5 bg-[#FF8A00] text-white rounded-xl text-xs font-bold shadow">
                  VIP &gt;
                </button>
              </div>
            </div>
          )}

          {/* LIVE SUB-TAB */}
          {regularSubTab === 'live' && (
            <div className="space-y-3">
              <div className="bg-[#FFF8E1] border border-amber-200 rounded-2xl p-4">
                <p className="text-xs font-bold text-gray-700">24/11 - 30/11 Earnings: 33,600</p>
                <div className="flex items-center justify-between my-2">
                  <span className="text-xs font-extrabold text-amber-800">Hourly Wage: 2,000/h ➔ 3,000/h</span>
                  <span className="text-xs text-red-600 font-bold">Still Need 116,400</span>
                </div>
                <div className="flex justify-between items-center mt-3 pt-3 border-t border-amber-200">
                  <span className="text-xs text-gray-600">Daily live duration &gt;= 60 mins (0/60)</span>
                  <button onClick={() => alert('Opening live broadcast')} className="px-3 py-1.5 bg-[#FF8A00] text-white rounded-xl text-xs font-bold shadow">
                    +2,000 GO &gt;
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PARTY SUB-TAB */}
          {regularSubTab === 'party' && (
            <div className="space-y-3">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5">
                <div className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-bold">Party Time Rewards</p>
                    <p className="text-[11px] text-pink-600 font-semibold">+1,600 bonus coins</p>
                  </div>
                  <button onClick={() => alert('Party room opened')} className="px-3 py-1.5 bg-[#00BFFF] text-white rounded-xl text-xs font-bold">
                    Join GO &gt;
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* PK MISSION SUB-TAB */}
          {regularSubTab === 'pk' && (
            <div className="space-y-3">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5">
                <p className="text-xs font-bold mb-1">Today's PK Record</p>
                <p className="text-[11px] text-gray-500 mb-3">Highest Effective Winning Streak: 0 | Effective Wins: 0</p>
                <div className="flex justify-between items-center pt-2 border-t border-gray-200">
                  <span className="text-xs text-gray-700">Win friend PK (0/1)</span>
                  <button onClick={() => alert('PK battle started')} className="px-3 py-1.5 bg-[#FF8A00] text-white rounded-xl text-xs font-bold">
                    +50 GO &gt;
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* FAN CLUB SUB-TAB */}
          {regularSubTab === 'fan' && (
            <div className="space-y-3">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5">
                <p className="text-xs font-bold mb-1">Fan Club Challenges +500</p>
                <p className="text-[11px] text-gray-500 mb-2">Daily Fan Power boost for loyal supporters</p>
                <button onClick={() => alert('Fan club challenge')} className="px-3 py-1.5 bg-purple-600 text-white rounded-xl text-xs font-bold">
                  Boost GO &gt;
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* ACTIVITY TAB CONTENT */}
      {mainTab === 'activity' && (
        <div className="space-y-3">
          <div className="bg-[#FFF8E1] border border-amber-200 rounded-2xl p-3.5 flex justify-between items-center">
            <div>
              <p className="text-xs font-bold">Receive lucky gifts to win points</p>
              <p className="text-[11px] text-amber-700">+50 / +500 / +5,000 bonus points</p>
            </div>
            <button onClick={onOpenRecharge} className="px-3 py-1.5 bg-[#FF8A00] text-white rounded-xl text-xs font-bold shadow">
              GO &gt;
            </button>
          </div>

          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5">
            <p className="text-xs font-bold">Watch live 300 seconds (0/300)</p>
            <p className="text-[11px] text-pink-600 font-semibold mb-2">+40 points reward</p>
            <button onClick={() => alert('Watch live task')} className="px-3 py-1.5 bg-[#00BFFF] text-white rounded-xl text-xs font-bold">
              Watch GO &gt;
            </button>
          </div>
        </div>
      )}

      {/* Countdown Timer Bottom Left */}
      <div className="fixed bottom-3 left-3 bg-black/70 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-full z-40 shadow pointer-events-none">
        ⏱️ {formatTime(timeLeft)}
      </div>
    </div>
  );
};
