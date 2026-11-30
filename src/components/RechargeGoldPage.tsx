import React, { useState } from 'react';
import { UserProfile, GoldSeller } from '../types';
import { MOCK_GOLD_SELLERS } from '../services/liveService';
import { ChevronRight, Globe, HelpCircle, MessageCircle, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  user: UserProfile;
  onBack: () => void;
}

export const RechargeGoldPage: React.FC<Props> = ({ user, onBack }) => {
  const [activeTab, setActiveTab] = useState<'recharge' | 'c2c'>('c2c');
  const [selectedNetwork, setSelectedNetwork] = useState<string>('BNB Smart Chain (BEP20)');
  const [selectedMethod, setSelectedMethod] = useState<'USDT' | 'Epay' | 'USDC'>('USDT');

  const handleChooseNetwork = (net: string) => {
    setSelectedNetwork(net);
    confetti({ particleCount: 25 });
    alert(`Selected Network: ${net}. Ready for live gold transaction via Stripe.`);
  };

  const handleOpenSellerChat = (seller: GoldSeller) => {
    alert(`Opening live chat with Official Gold Seller: ${seller.name} (${seller.whatsapp})`);
  };

  return (
    <div className="pb-24 pt-3 px-3 bg-white min-h-screen text-gray-900 font-sans max-w-md mx-auto">
      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={onBack} className="text-xl font-bold text-gray-800">
          &lt;
        </button>
        <h1 className="text-base font-bold">Recharge Gold</h1>
        <button onClick={() => alert('Country selector')} className="text-xs font-bold text-[#FF8A00] flex items-center gap-1">
          Spain &gt;
        </button>
      </div>

      {/* TOP YELLOW CARD */}
      <div className="bg-[#FFF8E1] border border-amber-200 rounded-2xl p-4 mb-3 shadow-sm">
        <div className="flex justify-between items-start mb-2">
          <div>
            <p className="text-xs text-gray-600 font-semibold">Gold Balance</p>
            <h2 className="text-2xl font-black text-gray-900 mt-0.5">🪙 {user.gold.toLocaleString()}</h2>
          </div>
          <button
            onClick={() => alert('Gold transaction history')}
            className="text-xs font-bold text-gray-700 bg-white px-3 py-1.5 rounded-full border border-amber-200 shadow-sm"
          >
            Gold Details
          </button>
        </div>
        <p className="text-[11px] text-amber-800 font-medium">✨ [60*****87] 11-30 18:51 $0.50 recharged</p>
      </div>

      {/* TABS (Recharge | c2c) */}
      <div className="flex bg-gray-100 p-1 rounded-2xl mb-4">
        <button
          onClick={() => setActiveTab('recharge')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            activeTab === 'recharge' ? 'bg-[#FF8A00] text-white shadow' : 'text-gray-600'
          }`}
        >
          Recharge
        </button>
        <button
          onClick={() => setActiveTab('c2c')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition ${
            activeTab === 'c2c' ? 'bg-[#FF8A00] text-white shadow' : 'text-gray-600'
          }`}
        >
          c2c Gold Sellers
        </button>
      </div>

      {activeTab === 'recharge' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {['USDT', 'Epay', 'USDC'].map((m) => (
              <div
                key={m}
                onClick={() => setSelectedMethod(m as any)}
                className={`p-3 rounded-2xl border-2 cursor-pointer flex flex-col items-center ${
                  selectedMethod === m ? 'border-[#00BFFF] bg-sky-50' : 'border-gray-100 bg-gray-50'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center font-bold text-xs mb-1">
                  {m[0]}
                </span>
                <p className="text-[11px] font-bold">{m}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3">
              <p className="text-[10px] text-gray-500 font-bold uppercase">Recharge Ratio</p>
              <p className="text-xs font-black text-gray-900 mt-1">1 USDT = 🪙 9,900 Gold</p>
            </div>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-3">
              <p className="text-[10px] text-gray-500 font-bold uppercase">Network Selected</p>
              <p className="text-xs font-black text-[#FF8A00] mt-1 truncate">{selectedNetwork}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'c2c' && (
        <div className="space-y-4">
          <div className="bg-[#FFF8E1] border border-amber-200 rounded-2xl p-3 text-center">
            <p className="text-xs font-bold text-amber-900">Official Gold Sellers - Secure & Verified</p>
          </div>

          <div className="space-y-3">
            {MOCK_GOLD_SELLERS.map((seller) => (
              <div key={seller.id} className="bg-gray-50 border border-gray-100 rounded-2xl p-3.5 shadow-sm space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img src={seller.avatar} alt="seller" className="w-10 h-10 rounded-full object-cover border" />
                    <div>
                      <div className="flex items-center gap-1">
                        <p className="text-xs font-bold">{seller.name}</p>
                        <span className="bg-blue-100 text-blue-700 text-[9px] font-bold px-1.5 py-0.5 rounded">Official Gold Seller</span>
                      </div>
                      <p className="text-[10px] text-gray-500">ID: {seller.sellerId}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => alert(`Price rate: ${seller.priceRate}`)}
                      className="px-3 py-1 bg-[#FFF8E1] text-[#FF8A00] border border-amber-200 rounded-xl text-xs font-bold shadow-sm"
                    >
                      Price
                    </button>
                    <button
                      onClick={() => handleOpenSellerChat(seller)}
                      className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center shadow hover:bg-green-600"
                    >
                      <MessageCircle className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-200 text-[10px] text-gray-500">
                  <span>Accepted: {seller.paymentMethods.join(', ')}</span>
                  <span className="font-bold text-gray-700">{seller.priceRate}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="text-center mt-6">
        <button onClick={() => alert('Connecting to live customer service agent...')} className="text-xs font-bold text-[#FF8A00] underline">
          &gt;&gt;Top up customer service&lt;&lt;
        </button>
      </div>
    </div>
  );
};
