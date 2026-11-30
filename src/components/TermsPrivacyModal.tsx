import React from 'react';
import { X } from 'lucide-react';

interface Props {
  type: 'terms' | 'privacy';
  onClose: () => void;
}

export const TermsPrivacyModal: React.FC<Props> = ({ type, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white text-gray-900 rounded-3xl p-5 w-full max-w-md shadow-2xl relative font-sans max-h-[85vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100">
          <h2 className="text-base font-black">
            {type === 'terms' ? 'SOFT LIFY Terms of Service' : 'SOFT LIFY Privacy Policy'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 text-xs text-gray-700 leading-relaxed">
          {type === 'terms' ? (
            <>
              <p className="font-bold">1. Acceptance of Terms</p>
              <p>By downloading, installing, or using SOFT LIFY, you agree to comply with and be bound by these Terms of Service in Live Production Mode.</p>
              <p className="font-bold">2. User Conduct & Live Streaming</p>
              <p>Users must maintain respectful behavior during live video broadcasts, audio rooms, and P2P coin transactions. Gift-for-cash rebate transactions are strictly prohibited and monitored 24/7.</p>
              <p className="font-bold">3. Coins and Virtual Currency</p>
              <p>Coins and diamonds purchased via Stripe, USDT, or C2C coin sellers are non-refundable virtual items used for tipping and supporting creators on SOFT LIFY.</p>
            </>
          ) : (
            <>
              <p className="font-bold">1. Information We Collect</p>
              <p>SOFT LIFY collects profile information, phone numbers, country details, and live streaming interaction data to provide a seamless social and live broadcasting experience.</p>
              <p className="font-bold">2. Data Security</p>
              <p>We use industry-standard encryption and secure Supabase & Firebase production endpoints to protect your personal information and transactions.</p>
              <p className="font-bold">3. Third-Party Services</p>
              <p>Payment processing is securely handled via Stripe and verified official C2C coin sellers. Agora handles real-time live video and audio streaming.</p>
            </>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full mt-5 py-2.5 bg-[#FF8A00] text-white font-bold rounded-xl text-xs shadow"
        >
          Got It
        </button>
      </div>
    </div>
  );
};
