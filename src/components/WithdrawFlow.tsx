import React, { useState } from 'react';
import { UserProfile } from '../types';
import { ArrowLeft, CheckCircle2, Eye, HelpCircle, Shield, Upload, X } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  user: UserProfile;
  onBack: () => void;
  onExchangeGold: () => void;
}

export const WithdrawFlow: React.FC<Props> = ({ user, onBack, onExchangeGold }) => {
  const [step, setStep] = useState<'methods' | 'password' | 'amount' | 'support' | 'success'>('methods');
  const [selectedMethod, setSelectedMethod] = useState<'bank' | 'epay' | 'usdt' | 'binance' | 'payoneer'>('bank');
  const [pin, setPin] = useState<string[]>(['', '', '', '', '', '']);
  const [amount, setAmount] = useState('');
  const [supportText, setSupportText] = useState('');

  const handlePinInput = (num: string) => {
    const idx = pin.findIndex((p) => p === '');
    if (idx !== -1) {
      const newPin = [...pin];
      newPin[idx] = num;
      setPin(newPin);
      if (idx === 5) {
        // Pin complete -> proceed to amount or submit
        setTimeout(() => setStep('amount'), 500);
      }
    }
  };

  const handlePinDelete = () => {
    const lastFilled = pin.map((p, i) => (p !== '' ? i : -1)).filter((i) => i !== -1).pop();
    if (lastFilled !== undefined) {
      const newPin = [...pin];
      newPin[lastFilled] = '';
      setPin(newPin);
    }
  };

  const handleAmountSubmit = () => {
    if (!amount || Number(amount) <= 0) {
      alert('Please enter a valid withdrawal amount.');
      return;
    }
    confetti({ particleCount: 50 });
    setStep('success');
  };

  return (
    <div className="pb-24 pt-3 px-3 bg-white min-h-screen text-gray-900 font-sans max-w-md mx-auto relative">
      {/* SCREEN 1: METHOD */}
      {step === 'methods' && (
        <>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button onClick={onBack} className="text-xl font-bold">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-base font-bold">Method</h1>
            </div>
            <span className="text-xs font-bold text-[#FF8A00]">ES &gt;</span>
          </div>

          <div className="bg-[#FFF8E1] border border-amber-200 p-2.5 rounded-xl mb-4 text-[11px] text-amber-900 font-medium">
            ⚠️ Gift trading among users is not allowed.
          </div>

          <div className="space-y-3">
            {/* PayPal (EUR) - Disabled */}
            <div className="p-3.5 bg-gray-100 rounded-2xl border border-gray-200 opacity-60 flex justify-between items-center">
              <div>
                <p className="text-xs font-bold text-gray-500">PayPal (EUR)</p>
                <p className="text-[10px] text-red-500 font-semibold">PayPal is temporarily unavailable</p>
              </div>
              <span className="text-[10px] bg-gray-300 text-gray-600 px-2.5 py-1 rounded-lg font-bold">Disabled</span>
            </div>

            {/* Bank Transfer */}
            <div className={`p-3.5 rounded-2xl border-2 transition ${selectedMethod === 'bank' ? 'border-[#00BFFF] bg-sky-50' : 'border-gray-100 bg-gray-50'}`}>
              <div className="flex justify-between items-center mb-1">
                <p className="text-xs font-bold">Bank Transfer (EUR)</p>
                <span className="text-[10px] text-green-600 font-bold">Fee: 3-8% | Arrival: 24h</span>
              </div>
              <p className="text-[11px] text-gray-600 font-mono mb-2">Account: **** 0814</p>
              <div className="flex gap-2">
                <button onClick={() => setSelectedMethod('bank')} className="px-3 py-1 bg-[#00BFFF] text-white text-xs font-bold rounded-lg shadow">
                  Selected
                </button>
                <button onClick={() => alert('View bank account details')} className="px-3 py-1 bg-white text-gray-700 text-xs font-bold rounded-lg border">
                  View
                </button>
              </div>
            </div>

            {/* Epay */}
            <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-xs font-bold">Epay</p>
                <p className="text-[10px] text-gray-500">Fee: 10,000 pts | Arrival: 1 hour</p>
              </div>
              <button onClick={() => setStep('password')} className="px-3 py-1.5 bg-[#FF8A00] text-white text-xs font-bold rounded-xl shadow">
                Bind
              </button>
            </div>

            {/* USDT-TRC20 */}
            <div className="p-3.5 bg-gray-50 rounded-2xl border border-gray-100 flex justify-between items-center">
              <div>
                <p className="text-xs font-bold">USDT-TRC20</p>
                <p className="text-[10px] text-gray-500">Fee: 1.5% | Arrival: 1 hour</p>
              </div>
              <button onClick={() => setStep('password')} className="px-3 py-1.5 bg-[#FF8A00] text-white text-xs font-bold rounded-xl shadow">
                Bind
              </button>
            </div>
          </div>

          <div className="mt-6">
            <button
              onClick={() => setStep('password')}
              className="w-full py-3.5 bg-[#00BFFF] hover:bg-sky-500 text-white font-bold rounded-2xl shadow-lg text-xs"
            >
              Continue to Withdraw
            </button>
          </div>
        </>
      )}

      {/* SCREEN 2: SECURITY PASSWORD */}
      {step === 'password' && (
        <div className="py-6 text-center">
          <h2 className="text-base font-black mb-1">Please enter the security password</h2>
          <p className="text-xs text-gray-400 mb-6">Enter your 6-digit transaction pin</p>

          <div className="flex justify-center gap-3 mb-8">
            {pin.map((p, idx) => (
              <div key={idx} className="w-11 h-12 rounded-xl border-2 border-gray-300 flex items-center justify-center text-lg font-bold bg-gray-50">
                {p ? '•' : ''}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto mb-4">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map((val, i) => (
              <button
                key={i}
                onClick={() => {
                  if (val === '⌫') handlePinDelete();
                  else if (val) handlePinInput(val);
                }}
                className="py-3 bg-gray-100 hover:bg-gray-200 rounded-xl font-bold text-base shadow-sm"
              >
                {val}
              </button>
            ))}
          </div>

          <button onClick={() => alert('Password reset link sent to phone')} className="text-xs text-[#00BFFF] underline">
            Forgot security password?
          </button>
        </div>
      )}

      {/* SCREEN 3: WITHDRAW AMOUNT */}
      {step === 'amount' && (
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-4 pb-2 border-b border-gray-100">
            <button onClick={() => setStep('methods')} className="text-xl font-bold">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-base font-bold">Withdraw</h1>
          </div>

          <div className="bg-gradient-to-r from-purple-800 to-indigo-900 text-white p-4 rounded-2xl shadow-lg">
            <p className="text-xs text-purple-200">Withdrawable Balance</p>
            <p className="text-2xl font-black mt-1">$ {user.points / 10000}.00</p>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Withdrawal Amount ($)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Please enter amount..."
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm outline-none focus:border-[#FF8A00]"
            />
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setStep('support')}
              className="flex-1 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold text-xs"
            >
              Contact Support
            </button>
            <button
              onClick={handleAmountSubmit}
              className="flex-1 py-3 bg-[#FF8A00] hover:bg-orange-600 text-white rounded-xl font-bold text-xs shadow"
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {/* SCREEN 4: CONTACT CUSTOMER SERVICE */}
      {step === 'support' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <button onClick={() => setStep('amount')} className="text-xl font-bold">
                <ArrowLeft className="w-5 h-5" />
              </button>
              <h1 className="text-base font-bold">Contact Customer Service</h1>
            </div>
            <button onClick={() => alert('Draft saved')} className="text-xs font-bold text-[#00BFFF]">
              Save Draft
            </button>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">*Please describe your issue</label>
            <textarea
              rows={5}
              value={supportText}
              onChange={(e) => setSupportText(e.target.value)}
              placeholder="Please describe your problem in detail so that we can help you ASAP~~"
              maxLength={250}
              className="w-full p-3 rounded-xl border border-gray-200 bg-gray-50 text-xs outline-none resize-none focus:border-[#FF8A00]"
            ></textarea>
            <p className="text-[10px] text-gray-400 text-right">{supportText.length}/250</p>
          </div>

          <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center cursor-pointer hover:border-[#FF8A00] transition">
            <Upload className="w-6 h-6 text-gray-400 mx-auto mb-1" />
            <p className="text-[11px] font-bold text-gray-600">Upload Screenshot / Video</p>
            <p className="text-[10px] text-gray-400">If you have photos/videos, please provide for assistance.</p>
          </div>

          <button
            onClick={() => {
              confetti({ particleCount: 30 });
              alert('Support ticket submitted successfully!');
              setStep('success');
            }}
            className="w-full py-3.5 bg-[#00BFFF] hover:bg-sky-500 text-white font-bold rounded-xl text-xs shadow"
          >
            Submit
          </button>
        </div>
      )}

      {/* SCREEN 5: SUCCESS */}
      {step === 'success' && (
        <div className="py-12 text-center space-y-4">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-xl font-black">Request Submitted Successfully!</h2>
          <p className="text-xs text-gray-500 max-w-xs mx-auto">
            Your withdrawal or support request is being processed. Funds will arrive within 24 hours.
          </p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-[#FF8A00] text-white font-bold rounded-xl text-xs shadow-lg"
          >
            Back to Profile
          </button>
        </div>
      )}
    </div>
  );
};
