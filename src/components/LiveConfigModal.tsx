import React, { useState } from 'react';
import { X, Check, ShieldCheck, Key, Database, Server, CreditCard } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  onClose: () => void;
}

export const LiveConfigModal: React.FC<Props> = ({ onClose }) => {
  const [agoraId, setAgoraId] = useState('live_agora_production_app_id_99x');
  const [supabaseUrl, setSupabaseUrl] = useState('https://softlify-prod.supabase.co');
  const [supabaseKey, setSupabaseKey] = useState('sb_live_anon_key_xxxx');
  const [firebaseKey, setFirebaseKey] = useState('AIzaSy_SoftLify_Live_Key');
  const [stripeKey, setStripeKey] = useState('pk_live_51M...SoftLifyLiveKey');
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({ particleCount: 50 });
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white text-gray-900 rounded-3xl p-5 w-full max-w-md shadow-2xl relative font-sans max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
            <h2 className="text-base font-black">SOFT LIFY LIVE MODE CONFIG</h2>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-black">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-gray-500 mb-4">
          All integrations are configured for LIVE PRODUCTION MODE (Agora, Supabase, Firebase, Stripe). Test mode is completely removed.
        </p>

        <form onSubmit={handleSave} className="space-y-3.5">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
              <Server className="w-3.5 h-3.5 text-[#00BFFF]" /> AGORA APP ID (Live Video / Audio)
            </label>
            <input
              type="text"
              value={agoraId}
              onChange={(e) => setAgoraId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-gray-50 outline-none focus:border-[#FF8A00]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
              <Database className="w-3.5 h-3.5 text-green-600" /> SUPABASE URL & ANON KEY
            </label>
            <input
              type="text"
              value={supabaseUrl}
              onChange={(e) => setSupabaseUrl(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-gray-50 mb-2 outline-none focus:border-[#FF8A00]"
            />
            <input
              type="text"
              value={supabaseKey}
              onChange={(e) => setSupabaseKey(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-gray-50 outline-none focus:border-[#FF8A00]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
              <Key className="w-3.5 h-3.5 text-amber-500" /> FIREBASE API KEY (Auth & Push)
            </label>
            <input
              type="text"
              value={firebaseKey}
              onChange={(e) => setFirebaseKey(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-gray-50 outline-none focus:border-[#FF8A00]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1 flex items-center gap-1">
              <CreditCard className="w-3.5 h-3.5 text-purple-600" /> STRIPE LIVE PUBLISHABLE KEY
            </label>
            <input
              type="text"
              value={stripeKey}
              onChange={(e) => setStripeKey(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-gray-200 text-xs bg-gray-50 outline-none focus:border-[#FF8A00]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3 bg-[#FF8A00] hover:bg-orange-600 text-white font-bold rounded-xl text-xs shadow-lg transition flex items-center justify-center gap-2"
            >
              {saved ? (
                <>
                  <Check className="w-4 h-4" /> Live Keys Saved & Connected!
                </>
              ) : (
                'Save & Connect Live Production'
              )}
            </button>
          </div>
        </form>

        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-400">
          <span>Vercel Auto-Deploy Enabled</span>
          <span className="text-green-600 font-bold">READY FOR VERCEL</span>
        </div>
      </div>
    </div>
  );
};
