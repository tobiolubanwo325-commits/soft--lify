import React, { useState, useEffect } from 'react';
import { UserProfile, UserRole } from '../types';
import { ALL_COUNTRIES, Country } from '../services/countries';
import { TermsPrivacyModal } from './TermsPrivacyModal';
import { Camera, Search, Globe, ChevronDown, ShieldCheck, UserCheck } from 'lucide-react';

interface Props {
  onComplete: (user: UserProfile) => void;
  onOpenConfig: () => void;
}

export const SplashOrAuth: React.FC<Props> = ({ onComplete, onOpenConfig }) => {
  const [role, setRole] = useState<UserRole>('normal_user');
  const [fullName, setFullName] = useState('SOFT BOSS');
  const [stageName, setStageName] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country>(ALL_COUNTRIES[0]);
  const [phone, setPhone] = useState('8012345678');
  const [avatar, setAvatar] = useState<string>(''); // No plain default avatar!
  const [showCountryPicker, setShowCountryPicker] = useState(false);
  const [countrySearch, setCountrySearch] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Female');
  const [agencyName, setAgencyName] = useState('');
  const [assignedManager, setAssignedManager] = useState('Kings & Queens Agency (Agency #3797)');
  const [modalType, setModalType] = useState<'terms' | 'privacy' | null>(null);
  const [refCode, setRefCode] = useState<string>('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('ref');
    if (ref) {
      setRefCode(ref);
    }
  }, []);

  const filteredCountries = ALL_COUNTRIES.filter(
    (c) =>
      c.name.toLowerCase().includes(countrySearch.toLowerCase()) ||
      c.code.includes(countrySearch)
  );

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          setAvatar(reader.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!avatar) {
      alert('Please upload your real profile photo to continue.');
      return;
    }

    const newUser: UserProfile = {
      id: Math.floor(10000000 + Math.random() * 90000000).toString(),
      name: fullName,
      stageName: stageName || fullName,
      role,
      avatar,
      country: selectedCountry.name,
      countryCode: selectedCountry.code,
      phone,
      gold: role === 'agency' ? 50000 : 9113,
      points: 84577,
      diamonds: 2000,
      followers: 67,
      following: 45,
      friends: 26,
      visitors: 0,
      approvalStatus: role === 'normal_user' || role === 'official' ? 'approved' : 'pending',
      officialSellerId: refCode ? refCode : '3545855',
      joinedViaLink: !!refCode,
      vipLevel: 4,
      isVerified: role !== 'normal_user',
    };
    onComplete(newUser);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col items-center justify-center p-4 max-w-md mx-auto relative overflow-hidden font-sans pb-12">
      {/* Top Banner / Live Mode Indicator */}
      <div className="absolute top-3 right-3 flex items-center gap-2 z-20">
        <span className="bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full flex items-center gap-1 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          LIVE MODE
        </span>
        <button
          onClick={onOpenConfig}
          className="text-xs bg-[#FFF8E1] text-[#FF8A00] font-bold px-3 py-1 rounded-full border border-amber-200 shadow-sm hover:bg-amber-100 transition"
        >
          Live Keys
        </button>
      </div>

      {/* Header Cover Banner (Using user's fine banner image) */}
      <div className="w-full h-36 rounded-2xl overflow-hidden mb-3 shadow-md relative">
        <img
          src="/public/assets/aistudio/WhatsApp_Image_2026-11-30_at_2.37.02_PM_16a4bdf9.jpeg"
          alt="SOFT LIFY Live Entertainment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-3">
          <h1 className="text-white font-black text-lg tracking-wide drop-shadow">SOFT LIFY - Live Entertainment</h1>
        </div>
      </div>

      {/* Role Selection Tabs */}
      <div className="w-full bg-[#FFF8E1] p-1.5 rounded-2xl mb-4 flex justify-between shadow-sm border border-amber-200 overflow-x-auto no-scrollbar">
        {(['normal_user', 'normal_host', 'agency', 'bd_admin', 'admin', 'official'] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`px-3 py-2 text-[11px] font-bold rounded-xl transition uppercase whitespace-nowrap ${
              role === r ? 'bg-[#FF8A00] text-white shadow' : 'text-gray-700 hover:text-black'
            }`}
          >
            {r.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Form Container */}
      <form onSubmit={handleSubmit} className="w-full space-y-3.5">
        {/* Real Photo Upload (NO PLAIN AVATAR) */}
        <div className="flex flex-col items-center justify-center mb-2">
          <label className="relative w-20 h-20 rounded-full border-4 border-pink-300 shadow-md cursor-pointer overflow-hidden group bg-gray-100 flex items-center justify-center">
            {avatar ? (
              <img src={avatar} alt="Real Avatar" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center text-gray-400 p-2 text-center">
                <Camera className="w-7 h-7 text-[#FF8A00] animate-bounce mb-0.5" />
                <span className="text-[9px] font-bold text-gray-600">Upload Photo</span>
              </div>
            )}
            <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
          </label>
          <span className="text-[10px] text-gray-500 mt-1 font-medium">
            {avatar ? '✅ Real Photo Uploaded' : 'Tap to upload your real photo'}
          </span>
        </div>

        {/* Form Inputs */}
        {role === 'agency' ? (
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Agency Name *</label>
            <input
              type="text"
              required
              value={agencyName}
              onChange={(e) => setAgencyName(e.target.value)}
              placeholder="e.g. Kings & Queens Agency"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] outline-none text-sm bg-gray-50"
            />
          </div>
        ) : (
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. SOFT BOSS"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] outline-none text-sm bg-gray-50"
            />
          </div>
        )}

        {(role === 'normal_host' || role === 'official') && (
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Stage Name *</label>
            <input
              type="text"
              required
              value={stageName}
              onChange={(e) => setStageName(e.target.value)}
              placeholder="Stage Name"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:border-[#FF8A00] outline-none text-sm bg-gray-50"
            />
          </div>
        )}

        {/* Approval Chain Manager selection for Host / Agency / BD / Admin */}
        {role === 'normal_host' && (
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Select Agency for Approval *</label>
            <select
              value={assignedManager}
              onChange={(e) => setAssignedManager(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs font-semibold outline-none"
            >
              <option value="Kings & Queens Agency (#3797)">Kings & Queens Agency (#3797)</option>
              <option value="Global Star Agency (#4502)">Global Star Agency (#4502)</option>
            </select>
            <p className="text-[10px] text-amber-600 mt-1 font-medium">⚠️ Host status will be PENDING until Agency approves.</p>
          </div>
        )}

        {role === 'agency' && (
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Select BD Admin for Approval *</label>
            <select
              value={assignedManager}
              onChange={(e) => setAssignedManager(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-xs font-semibold outline-none"
            >
              <option value="BD Admin Tobi (#BD101)">BD Admin Tobi (#BD101)</option>
              <option value="BD Admin Sarah (#BD102)">BD Admin Sarah (#BD102)</option>
            </select>
          </div>
        )}

        {/* Country Selector */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">Country *</label>
          <div
            onClick={() => setShowCountryPicker(true)}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm flex items-center justify-between cursor-pointer hover:border-[#FF8A00] transition"
          >
            <span className="flex items-center gap-2 font-medium">
              <span>{selectedCountry.flag}</span>
              <span>{selectedCountry.name}</span>
              <span className="text-gray-400 font-mono">({selectedCountry.code})</span>
            </span>
            <ChevronDown className="w-4 h-4 text-gray-500" />
          </div>

          {showCountryPicker && (
            <div className="absolute inset-0 z-50 bg-white p-4 flex flex-col font-sans animate-fadeIn">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold text-sm">Select Country</h3>
                <button type="button" onClick={() => setShowCountryPicker(false)} className="text-xs font-bold text-[#FF8A00]">
                  Done
                </button>
              </div>
              <div className="relative mb-3">
                <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={countrySearch}
                  onChange={(e) => setCountrySearch(e.target.value)}
                  placeholder="Search country..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-xs outline-none bg-gray-50"
                />
              </div>
              <div className="flex-1 overflow-y-auto space-y-1 divide-y divide-gray-100">
                {filteredCountries.map((c, idx) => (
                  <div
                    key={`${c.name}-${idx}`}
                    onClick={() => {
                      setSelectedCountry(c);
                      setShowCountryPicker(false);
                      setCountrySearch('');
                    }}
                    className="flex items-center justify-between py-2.5 px-2 hover:bg-amber-50 rounded-xl cursor-pointer text-xs font-semibold"
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-base">{c.flag}</span>
                      <span>{c.name}</span>
                    </span>
                    <span className="font-mono text-gray-500">{c.code}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number *</label>
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-gray-200 bg-gray-100 text-gray-700 text-xs font-mono font-bold">
              {selectedCountry.code}
            </span>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number..."
              className="w-full px-3 py-2.5 rounded-r-xl border border-gray-200 bg-gray-50 text-sm focus:border-[#FF8A00] outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3.5 bg-[#FF8A00] hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg transition duration-200 text-sm tracking-wide mt-2"
        >
          Complete Sign Up & Claim Reward
        </button>
      </form>

      {/* Terms & Privacy */}
      <p className="text-[11px] text-gray-500 text-center mt-3 leading-relaxed">
        By continuing, you agree to SOFT LIFY{' '}
        <span onClick={() => setModalType('terms')} className="text-[#00BFFF] underline cursor-pointer font-semibold">
          Terms of Service
        </span>{' '}
        &{' '}
        <span onClick={() => setModalType('privacy')} className="text-[#00BFFF] underline cursor-pointer font-semibold">
          Privacy Policy
        </span>
      </p>

      {modalType && <TermsPrivacyModal type={modalType} onClose={() => setModalType(null)} />}
    </div>
  );
};
