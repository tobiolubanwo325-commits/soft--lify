import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, ArrowRight, HelpCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  user: UserProfile;
  onBack: () => void;
  onOpenRecharge: () => void;
}

export const AgentAccountPage: React.FC<Props> = ({ user, onBack, onOpenRecharge }) => {
  const [targetUserId, setTargetUserId] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetUserId || !transferAmount) return;
    setShowConfirm(true);
  };

  const confirmTransfer = () => {
    confetti({ particleCount: 40 });
    alert(`Successfully transferred ${transferAmount} Gold to User ID ${targetUserId}!`);
    setShowConfirm(false);
    setTargetUserId('');
    setTransferAmount('');
  };

  return (
    <div className="pb-24 pt-3 px-3 bg-white min-h-screen text-gray-900 font-sans max-w-md mx-auto">
      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="text-xl font-bold text-gray-800">
          &lt;
        </button>
        <h1 className="text-base font-bold">Agent Gold Center</h1>
        <div className="w-5"></div>
      </div>

      {/* TOP CARD LIGHT YELLOW */}
      <div className="bg-[#FFF8E1] border border-amber-200 rounded-2xl p-4 mb-4 shadow-sm">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="text-xs text-gray-600 font-semibold">Gold Balance</p>
            <h2 className="text-2xl font-black text-gray-900 mt-0.5">{user.gold.toLocaleString()}</h2>
          </div>
          <button
            onClick={() => alert('Agent gold history')}
            className="text-xs font-bold text-[#FF8A00] bg-white px-3 py-1.5 rounded-full border border-amber-200 shadow-sm"
          >
            Details &gt;
          </button>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => alert('Exchange points for gold')}
            className="flex-1 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-xl text-xs font-bold shadow transition"
          >
            Exchange
          </button>
          <button
            onClick={onOpenRecharge}
            className="flex-1 py-2 bg-[#FF8A00] hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow transition"
          >
            Top-up
          </button>
        </div>
      </div>

      {/* TRANSFER FORM */}
      <form onSubmit={handleTransferSubmit} className="space-y-4 mb-4">
        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Transfer To *</label>
            <div className="relative">
              <input
                type="text"
                required
                value={targetUserId}
                onChange={(e) => setTargetUserId(e.target.value)}
                placeholder="User ID"
                className="w-full px-4 py-2.5 bg-white rounded-xl border border-gray-200 text-xs outline-none focus:border-[#FF8A00]"
              />
              <User className="absolute right-3 top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Transfer Amount *</label>
            <input
              type="number"
              required
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              placeholder="Please enter gold amount"
              className="w-full px-4 py-2.5 bg-white rounded-xl border border-gray-200 text-xs outline-none focus:border-[#FF8A00]"
            />
          </div>
        </div>

        <button
          type="submit"
          className={`w-full py-3.5 rounded-2xl text-white font-bold text-xs shadow-lg transition ${
            targetUserId && transferAmount ? 'bg-[#FF8A00] hover:bg-orange-600' : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Transfer Gold
        </button>
      </form>

      {showConfirm && (
        <div className="absolute inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-gray-900 rounded-2xl p-5 w-full max-w-xs shadow-2xl text-center">
            <h3 className="text-base font-bold mb-2">Confirm Gold Transfer</h3>
            <p className="text-xs text-gray-600 mb-4">
              Transfer <span className="font-black text-amber-600">{transferAmount} Gold</span> to User ID <span className="font-bold">{targetUserId}</span>?
            </p>
            <div className="flex gap-2">
              <button onClick={() => setShowConfirm(false)} className="flex-1 py-2.5 bg-gray-100 text-gray-700 rounded-xl font-bold text-xs">
                Cancel
              </button>
              <button onClick={confirmTransfer} className="flex-1 py-2.5 bg-[#FF8A00] text-white rounded-xl font-bold text-xs shadow">
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
