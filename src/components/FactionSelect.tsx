import React, { useState } from 'react';
import { Crown, Flame, Shield, Swords } from 'lucide-react';
import { PlayerFaction } from '../types/game';

interface FactionSelectProps {
  onSelect: (faction: PlayerFaction, playerName: string) => void;
}

const FACTION_OPTIONS: Array<{
  id: PlayerFaction;
  name: string;
  lord: string;
  vanguard: string;
  slogan: string;
  desc: string;
  themeClass: string;
  accentText: string;
  icon: React.ReactNode;
}> = [
  {
    id: 'wei',
    name: 'Tào Ngụy',
    lord: 'Tào Tháo',
    vanguard: 'Hạ Hầu Đôn',
    slogan: 'Ninh ngã phụ thiên hạ nhân',
    desc: 'Phòng tuyến thép vững chắc cùng binh đoàn Kỵ - Mưu sĩ áp đảo. Khởi đầu nhận Hạ Hầu Đôn, Bùi Nguyên Thiệu & Tiểu Kiều.',
    themeClass: 'border-blue-500/60 hover:border-blue-400 bg-gradient-to-b from-blue-950/60 to-stone-950',
    accentText: 'text-blue-300',
    icon: <Shield className="w-7 h-7 text-blue-400" />,
  },
  {
    id: 'shu',
    name: 'Thục Hán',
    lord: 'Lưu Bị',
    vanguard: 'Trương Phi',
    slogan: 'Hưng phục Hán thất, nhân nghĩa định thiên hạ',
    desc: 'Ngũ Hổ Tướng chiến pháp liên hoàn sĩ khí cực mạnh cùng Gia Cát Lượng. Khởi đầu nhận Trương Phi, Bùi Nguyên Thiệu & Tiểu Kiều.',
    themeClass: 'border-emerald-500/60 hover:border-emerald-400 bg-gradient-to-b from-emerald-950/60 to-stone-950',
    accentText: 'text-emerald-300',
    icon: <Swords className="w-7 h-7 text-emerald-400" />,
  },
  {
    id: 'wu',
    name: 'Đông Ngô',
    lord: 'Tôn Quyền',
    vanguard: 'Cam Ninh',
    slogan: 'Giang Đông anh kiệt, hỏa thiêu Xích Bích',
    desc: 'Chuyên hỏa công thiêu đốt và cung kỵ bạo kích dữ dội. Khởi đầu nhận Cam Ninh, Bùi Nguyên Thiệu & Tiểu Kiều.',
    themeClass: 'border-red-500/60 hover:border-red-400 bg-gradient-to-b from-red-950/60 to-stone-950',
    accentText: 'text-red-300',
    icon: <Flame className="w-7 h-7 text-red-400" />,
  },
];

export const FactionSelect: React.FC<FactionSelectProps> = ({ onSelect }) => {
  const [name, setName] = useState('Chúa Công');
  const [picked, setPicked] = useState<PlayerFaction>('shu');

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex items-center justify-center p-4 bg-[radial-gradient(ellipse_at_top,_rgba(180,83,9,0.22),_transparent_65%)]">
      <div className="w-full max-w-4xl panel-ancient rounded-2xl p-6 md:p-8">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/40 border border-amber-500/40 text-amber-300 text-xs font-medium mb-3">
            <Crown className="w-4 h-4" /> Chiến Thuật Tam Quốc 9 Ô — Offline 100%
          </div>
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-wide text-amber-200">
            NGỌA LONG LITE
          </h1>
          <p className="text-stone-400 text-sm md:text-base mt-2 max-w-xl mx-auto">
            Thiên hạ đại loạn, quần hùng tranh bá. Hãy xưng danh hiệu và chọn thế lực để khởi dựng bá nghiệp!
          </p>
        </div>

        <div className="max-w-sm mx-auto mb-6">
          <label className="block text-xs uppercase tracking-wider text-amber-300/90 mb-1.5 font-semibold">
            Danh Hiệu Chúa Công
          </label>
          <input
            type="text"
            maxLength={20}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nhập tên của bạn..."
            className="w-full px-4 py-2.5 rounded-lg bg-stone-900/90 border border-amber-600/40 focus:border-amber-400 focus:outline-none text-stone-100 text-center font-semibold"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-7">
          {FACTION_OPTIONS.map((f) => {
            const active = picked === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setPicked(f.id)}
                className={`text-left rounded-xl p-4 border-2 transition-all duration-200 ${f.themeClass} ${
                  active ? 'ring-2 ring-amber-400 scale-[1.01] shadow-lg shadow-amber-900/30' : 'opacity-85 hover:opacity-100'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-stone-900/80 border border-stone-700">
                      {f.icon}
                    </div>
                    <div>
                      <h2 className={`text-lg font-serif font-bold ${f.accentText}`}>{f.name}</h2>
                      <p className="text-xs text-stone-400">Chủ công: {f.lord}</p>
                    </div>
                  </div>
                  {active && (
                    <span className="text-xs px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400/60 text-amber-200 font-semibold">
                      Đã chọn
                    </span>
                  )}
                </div>
                <p className="text-xs italic text-amber-200/80 mb-2">"{f.slogan}"</p>
                <p className="text-xs text-stone-300 leading-relaxed">{f.desc}</p>
                <div className="mt-3 pt-2 border-t border-stone-800 text-xs text-stone-400">
                  Tướng tiên phong: <span className="text-amber-300 font-semibold">{f.vanguard}</span>
                </div>
              </button>
            );
          })}
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => onSelect(picked, name)}
            className="btn-gold px-8 py-3 rounded-xl font-bold text-base tracking-wide inline-flex items-center gap-2 transition-transform active:scale-95"
          >
            <Swords className="w-5 h-5" /> Khởi Dựng Bá Nghiệp
          </button>
          <p className="text-xs text-stone-500 mt-3">
            Gợi ý: Sau khi vào game bạn vẫn có thể chiêu mộ danh tướng của cả 3 nước Ngụy - Thục - Ngô & Quần Hùng.
          </p>
        </div>
      </div>
    </div>
  );
};
