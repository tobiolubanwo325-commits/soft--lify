import React, { useState } from 'react';
import { MOCK_NOTICES } from '../services/liveService';
import { SystemNotice } from '../types';
import { User, CheckCircle2, ChevronRight, Settings } from 'lucide-react';

interface Props {
  onBack: () => void;
  onOpenLottery: () => void;
}

export const SystemNoticePage: React.FC<Props> = ({ onBack, onOpenLottery }) => {
  const [notices, setNotices] = useState<SystemNotice[]>(MOCK_NOTICES);
  const [translatedMap, setTranslatedMap] = useState<{ [key: string]: boolean }>({});

  const toggleTranslate = (id: string) => {
    setTranslatedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="pb-24 pt-3 px-3 bg-white min-h-screen text-gray-900 font-sans max-w-md mx-auto">
      {/* TOP BAR */}
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-lg font-bold text-gray-800">
            &lt;
          </button>
          <h1 className="text-base font-bold">System Notice</h1>
          <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
            Official
          </span>
        </div>
        <button onClick={() => alert('Notice settings')} className="text-gray-700">
          <Settings className="w-5 h-5" />
        </button>
      </div>

      {/* NOTICES LIST */}
      <div className="space-y-4">
        {notices.map((n) => (
          <div key={n.id} className="flex flex-col items-center">
            <span className="text-[10px] text-gray-400 font-medium mb-2">{n.timestamp}</span>

            <div className="w-full flex gap-3">
              <div className="w-10 h-10 rounded-full bg-[#00BFFF] text-white flex items-center justify-center shrink-0 shadow-sm">
                <User className="w-5 h-5" />
              </div>

              <div className="flex-1 bg-gray-50 border border-gray-100 rounded-2xl p-3 shadow-sm">
                <p className="text-xs text-gray-900 leading-relaxed font-medium">{n.message}</p>

                {/* Lottery image & Click to view */}
                {n.type === 'lottery' && n.imageUrl && (
                  <div className="mt-2.5">
                    <img src={n.imageUrl} alt="lottery" className="w-full h-32 object-cover rounded-xl shadow mb-2" />
                    <button
                      onClick={onOpenLottery}
                      className="w-full py-2 bg-white border border-gray-200 hover:bg-gray-100 text-xs font-bold rounded-xl flex items-center justify-between px-3 text-gray-800 shadow-sm transition"
                    >
                      <span>Click to view</span>
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                )}

                {/* Translate option */}
                {n.hasTranslate && (
                  <div className="mt-2 pt-2 border-t border-gray-200">
                    {translatedMap[n.id] ? (
                      <p className="text-[11px] text-[#00BFFF] font-semibold italic">🌐 {n.translatedText}</p>
                    ) : (
                      <button
                        onClick={() => toggleTranslate(n.id)}
                        className="text-[10px] text-gray-400 hover:text-gray-600 flex items-center gap-1 font-semibold"
                      >
                        <span>🌐 Translate</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
