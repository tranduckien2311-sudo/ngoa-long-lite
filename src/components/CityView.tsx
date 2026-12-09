import React, { useState } from 'react';
import {
  ArrowUpCircle,
  BookOpen,
  Building2,
  Coins,
  FlaskConical,
  Hammer,
  Home,
  LayoutGrid,
  Map as MapIcon,
  Shield,
  Sparkles,
  Wheat,
  X,
} from 'lucide-react';
import {
  BUILDING_LIST,
  BUILDINGS,
  getBuildingUpgradeCost,
  getTechUpgradeCost,
  TECH_LIST,
} from '../data/buildings';
import { BuildingId, SaveData, TechId } from '../types/game';

interface CityViewProps {
  save: SaveData;
  onUpgradeBuilding: (id: BuildingId) => void;
  onCollectTax: () => void;
  onHarvestFood: () => void;
  onUpgradeTech: (id: TechId) => void;
}

const BUILDING_ICONS: Record<BuildingId, React.ReactNode> = {
  main_hall: <Building2 className="w-5 h-5 text-amber-300" />,
  residence: <Home className="w-5 h-5 text-yellow-300" />,
  farm: <Wheat className="w-5 h-5 text-lime-300" />,
  barracks: <Shield className="w-5 h-5 text-red-300" />,
  academy: <BookOpen className="w-5 h-5 text-sky-300" />,
  smithy: <Hammer className="w-5 h-5 text-orange-300" />,
  tavern: <Sparkles className="w-5 h-5 text-purple-300" />,
};

interface BuildingMapConfig {
  x: number;
  y: number;
  image: string;
  sizeClass: string;
  badgeBg: string;
  zClass: string;
}

// Interactive Town Map coordinates & sprites — locked to 16:9 terrain plots
const BUILDING_MAP_CONFIG: Record<BuildingId, BuildingMapConfig> = {
  main_hall: {
    x: 50,
    y: 22,
    image: './assets/buildings/bldg_main_hall.webp',
    sizeClass: 'w-full',
    badgeBg: 'bg-amber-600',
    zClass: 'z-10 w-[26%]',
  },
  academy: {
    x: 21,
    y: 27,
    image: './assets/buildings/bldg_academy.webp',
    sizeClass: 'w-full',
    badgeBg: 'bg-sky-600',
    zClass: 'z-10 w-[18%]',
  },
  tavern: {
    x: 79,
    y: 27,
    image: './assets/buildings/bldg_tavern.webp',
    sizeClass: 'w-full',
    badgeBg: 'bg-purple-600',
    zClass: 'z-10 w-[18%]',
  },
  barracks: {
    x: 20,
    y: 54,
    image: './assets/buildings/bldg_barracks.webp',
    sizeClass: 'w-full',
    badgeBg: 'bg-red-600',
    zClass: 'z-20 w-[19%]',
  },
  smithy: {
    x: 80,
    y: 54,
    image: './assets/buildings/bldg_smithy.webp',
    sizeClass: 'w-full',
    badgeBg: 'bg-orange-600',
    zClass: 'z-20 w-[18%]',
  },
  residence: {
    x: 33,
    y: 76,
    image: './assets/buildings/bldg_residence.webp',
    sizeClass: 'w-full',
    badgeBg: 'bg-yellow-600',
    zClass: 'z-20 w-[19%]',
  },
  farm: {
    x: 68,
    y: 76,
    image: './assets/buildings/bldg_farm.webp',
    sizeClass: 'w-full',
    badgeBg: 'bg-lime-600',
    zClass: 'z-20 w-[21%]',
  },
};

export const CityView: React.FC<CityViewProps> = ({
  save,
  onUpgradeBuilding,
  onCollectTax,
  onHarvestFood,
  onUpgradeTech,
}) => {
  const [subTab, setSubTab] = useState<'town' | 'list' | 'academy'>('town');
  const [selectedBuildingId, setSelectedBuildingId] = useState<BuildingId | null>('main_hall');

  const taxAmount = 450 + save.buildings.residence * 280;
  const foodAmount = 400 + save.buildings.farm * 240;

  const selectedBuilding = selectedBuildingId ? BUILDINGS[selectedBuildingId] : null;

  return (
    <div className="space-y-3.5">
      {/* Top Action Bar: Mode tabs + Quick Tax/Harvest */}
      <div className="panel-ancient rounded-xl p-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab('town')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 border transition-colors ${
              subTab === 'town'
                ? 'bg-amber-600/30 border-amber-400 text-amber-100'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <MapIcon className="w-4 h-4" /> Thành Trì
          </button>
          <button
            type="button"
            onClick={() => setSubTab('list')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 border transition-colors ${
              subTab === 'list'
                ? 'bg-amber-600/30 border-amber-400 text-amber-100'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <LayoutGrid className="w-4 h-4" /> Danh Sách
          </button>
          <button
            type="button"
            onClick={() => setSubTab('academy')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold flex items-center gap-1.5 border transition-colors ${
              subTab === 'academy'
                ? 'bg-sky-600/30 border-sky-400 text-sky-100'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <FlaskConical className="w-4 h-4" /> Học Viện
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={onCollectTax}
            className="btn-gold px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 active:scale-95 transition-transform"
          >
            <Coins className="w-3.5 h-3.5" /> Thu Thuế (+{taxAmount.toLocaleString('vi-VN')})
          </button>
          <button
            type="button"
            onClick={onHarvestFood}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 bg-emerald-800 hover:bg-emerald-700 border border-emerald-500/70 text-emerald-50 active:scale-95 transition-transform"
          >
            <Wheat className="w-3.5 h-3.5" /> Thu Hoạch (+{foodAmount.toLocaleString('vi-VN')})
          </button>
        </div>
      </div>

      {/* ================= TAB 1: HEROES III / NGỌA LONG INTERACTIVE TOWN MAP ================= */}
      {subTab === 'town' && (
        <div className="space-y-3">
          <div
            className="relative isolate z-0 w-full aspect-[16/9] rounded-2xl overflow-hidden border-2 border-amber-700/60 shadow-2xl bg-cover bg-center select-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(12,10,9,0.06) 0%, rgba(12,10,9,0.42) 100%), url('./assets/buildings/bg_city_terrain.webp')",
            }}
          >
            {/* Subtle ancient town plaque */}
            <div className="absolute top-2.5 left-3 z-30 px-2.5 py-1 rounded-lg bg-[#231409]/85 border border-amber-500/50 backdrop-blur-sm text-[11px] font-serif text-amber-200 shadow-lg">
              Thành Trì Cấp {save.buildings.main_hall} • Bấm trực tiếp vào công trình để nâng cấp
            </div>

            {/* 7 Interactive Transparent Building Sprites */}
            {BUILDING_LIST.map((b) => {
              const cfg = BUILDING_MAP_CONFIG[b.id];
              const lvl = save.buildings[b.id];
              const cost = getBuildingUpgradeCost(b.id, lvl);
              const isCapped = b.id !== 'main_hall' && lvl >= save.buildings.main_hall;
              const isMax = lvl >= b.maxLevel;
              const canUpgrade = !isCapped && !isMax && save.resources.silver >= cost;
              const isSelected = selectedBuildingId === b.id;

              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedBuildingId(b.id)}
                  style={{ left: `${cfg.x}%`, top: `${cfg.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center cursor-pointer focus:outline-none transition-all duration-200 ${cfg.zClass} ${
                    isSelected ? 'z-30' : 'hover:z-30'
                  }`}
                >
                  {/* Transparent Architectural Sprite */}
                  <img
                    src={cfg.image}
                    alt={b.name}
                    draggable={false}
                    className={`${cfg.sizeClass} h-auto object-contain pointer-events-none transition-all duration-200 ${
                      isSelected
                        ? 'drop-shadow-[0_0_12px_rgba(251,191,36,0.9)] scale-105'
                        : 'drop-shadow-[0_8px_10px_rgba(0,0,0,0.75)] group-hover:drop-shadow-[0_0_12px_rgba(251,191,36,0.9)] group-hover:scale-105'
                    }`}
                  />

                  {/* Classical Wooden Nameplate underneath building base */}
                  <div
                    className={`-mt-1.5 sm:-mt-2 px-2 py-0.5 rounded-md flex items-center gap-1.5 whitespace-nowrap shadow-[0_4px_10px_rgba(0,0,0,0.85)] border transition-all duration-200 ${
                      isSelected
                        ? 'bg-gradient-to-b from-[#543218]/95 to-[#2b1709]/95 border-amber-300 ring-1 ring-amber-400/70'
                        : 'bg-gradient-to-b from-[#3d2412]/92 to-[#211207]/95 border-amber-700/80 group-hover:border-amber-400/90'
                    }`}
                  >
                    {canUpgrade && (
                      <span
                        className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_6px_rgba(52,211,153,0.95)] shrink-0"
                        title="Đủ Bạc nâng cấp"
                      />
                    )}
                    <span
                      className={`text-[10px] sm:text-xs font-sans font-bold tracking-wide drop-shadow ${
                        isSelected ? 'text-amber-100' : 'text-amber-100/90 group-hover:text-amber-50'
                      }`}
                    >
                      {b.name}
                    </span>
                    <span
                      className={`px-1.5 py-0.2 rounded text-[9px] sm:text-[10px] font-black text-white border border-white/25 shadow-sm ${cfg.badgeBg}`}
                    >
                      Lv.{lvl}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Building Inspector Card (compact, directly beneath map) */}
          {selectedBuilding && (() => {
            const b = selectedBuilding;
            const cfg = BUILDING_MAP_CONFIG[b.id];
            const lvl = save.buildings[b.id];
            const cost = getBuildingUpgradeCost(b.id, lvl);
            const isCapped = b.id !== 'main_hall' && lvl >= save.buildings.main_hall;
            const isMax = lvl >= b.maxLevel;
            const canAfford = save.resources.silver >= cost;

            return (
              <div className="panel-ancient rounded-xl p-3.5 sm:p-4 border-amber-500/50 space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-12 h-12 rounded-xl bg-stone-950/90 border border-amber-600/50 flex items-center justify-center shrink-0 p-1 overflow-hidden">
                      <img
                        src={cfg.image}
                        alt={b.name}
                        draggable={false}
                        className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-serif font-bold text-base text-amber-100">{b.name}</h3>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-600/25 border border-amber-500/50 text-amber-300">
                          Cấp {lvl} / {b.maxLevel}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400 mt-0.5">{b.description}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedBuildingId(null)}
                    className="p-1 rounded-lg text-stone-500 hover:text-stone-200 hover:bg-stone-800"
                    title="Đóng"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="px-3 py-2 rounded-lg bg-stone-950/80 border border-stone-800 text-emerald-300">
                    <span className="text-stone-400">Hiện tại: </span>
                    <strong>{b.effectText(lvl)}</strong>
                  </div>
                  {!isMax && (
                    <div className="px-3 py-2 rounded-lg bg-stone-950/80 border border-amber-800/40 text-amber-200">
                      <span className="text-stone-400">Cấp kế (Lv.{lvl + 1}): </span>
                      <strong>{b.effectText(lvl + 1)}</strong>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="text-xs">
                    {isMax ? (
                      <span className="text-amber-400 font-bold">Đã đạt cấp tối đa</span>
                    ) : (
                      <span className={canAfford ? 'text-amber-300 font-bold' : 'text-red-400 font-bold'}>
                        Chi phí nâng cấp: {cost.toLocaleString('vi-VN')} Bạc
                      </span>
                    )}
                    {isCapped && !isMax && (
                      <div className="text-[11px] text-orange-400 mt-0.5">
                        Cần nâng Phủ Thành Chủ lên Lv.{lvl + 1} trước
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    {b.id === 'academy' && (
                      <button
                        type="button"
                        onClick={() => setSubTab('academy')}
                        className="px-3 py-2 rounded-lg text-xs font-bold bg-sky-800 hover:bg-sky-700 border border-sky-500/70 text-sky-50 flex items-center gap-1"
                      >
                        <FlaskConical className="w-3.5 h-3.5" /> Mở Nghiên Cứu
                      </button>
                    )}
                    {b.id === 'residence' && (
                      <button
                        type="button"
                        onClick={onCollectTax}
                        className="px-3 py-2 rounded-lg text-xs font-bold bg-amber-800 hover:bg-amber-700 border border-amber-500/70 text-amber-50 flex items-center gap-1"
                      >
                        <Coins className="w-3.5 h-3.5" /> Thu Thuế
                      </button>
                    )}
                    {b.id === 'farm' && (
                      <button
                        type="button"
                        onClick={onHarvestFood}
                        className="px-3 py-2 rounded-lg text-xs font-bold bg-emerald-800 hover:bg-emerald-700 border border-emerald-500/70 text-emerald-50 flex items-center gap-1"
                      >
                        <Wheat className="w-3.5 h-3.5" /> Thu Hoạch
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={isMax || isCapped || !canAfford}
                      onClick={() => onUpgradeBuilding(b.id)}
                      className="btn-gold px-4 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5"
                    >
                      <ArrowUpCircle className="w-4 h-4" /> Nâng Cấp
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ================= TAB 2: CLASSIC LIST VIEW ================= */}
      {subTab === 'list' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {BUILDING_LIST.map((b) => {
            const lvl = save.buildings[b.id];
            const cost = getBuildingUpgradeCost(b.id, lvl);
            const isCappedByMainHall = b.id !== 'main_hall' && lvl >= save.buildings.main_hall;
            const isMax = lvl >= b.maxLevel;
            const canAfford = save.resources.silver >= cost;

            return (
              <div
                key={b.id}
                className={`panel-ancient rounded-xl p-3.5 flex flex-col justify-between gap-2.5 ${
                  b.id === 'main_hall' ? 'border-amber-500/60' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-stone-950 border border-stone-700 flex items-center justify-center shrink-0">
                        {BUILDING_ICONS[b.id]}
                      </div>
                      <div>
                        <h3 className="font-bold text-stone-100 text-sm">{b.name}</h3>
                        <div className="text-xs text-amber-400 font-semibold">
                          Cấp {lvl} / {b.maxLevel}
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-stone-400 mt-2">{b.description}</p>
                  <div className="mt-2 px-2.5 py-1.5 rounded-lg bg-stone-950/80 border border-stone-800 text-xs text-emerald-300">
                    {b.effectText(lvl)}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <div className="text-xs">
                    {isMax ? (
                      <span className="text-amber-400 font-semibold">Đã đạt tối đa</span>
                    ) : (
                      <span className={canAfford ? 'text-amber-300 font-semibold' : 'text-red-400 font-semibold'}>
                        {cost.toLocaleString('vi-VN')} Bạc
                      </span>
                    )}
                    {isCappedByMainHall && !isMax && (
                      <div className="text-[11px] text-orange-400">Cần Phủ Thành Chủ Lv.{lvl + 1}</div>
                    )}
                  </div>
                  <button
                    type="button"
                    disabled={isMax || isCappedByMainHall || !canAfford}
                    onClick={() => onUpgradeBuilding(b.id)}
                    className="btn-gold px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1"
                  >
                    <ArrowUpCircle className="w-3.5 h-3.5" /> Nâng Cấp
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ================= TAB 3: ACADEMY TECHS ================= */}
      {subTab === 'academy' && (
        <div className="space-y-3">
          <div className="text-xs text-stone-400 px-1">
            Cấp công nghệ tối đa hiện tại bằng cấp <strong className="text-sky-300">Học Viện (Lv.{save.buildings.academy})</strong>.
            Nghiên cứu tiêu tốn <strong className="text-sky-300">Chiến Công</strong>.
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
            {TECH_LIST.map((t) => {
              const lvl = save.techs[t.id];
              const cost = getTechUpgradeCost(t.id, lvl);
              const isCapped = lvl >= save.buildings.academy;
              const isMax = lvl >= t.maxLevel;
              const canAfford = save.resources.merit >= cost;

              return (
                <div key={t.id} className="panel-ancient rounded-xl p-3.5 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-stone-100 text-sm">{t.name}</h3>
                      <span className="text-xs font-bold text-sky-300">
                        Lv.{lvl}/{t.maxLevel}
                      </span>
                    </div>
                    <p className="text-[11px] text-stone-400 mt-1">{t.description}</p>
                    <div className="mt-2 px-2.5 py-1.5 rounded bg-stone-950/80 border border-stone-800 text-xs text-sky-300 font-medium">
                      {t.effectText(lvl)}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs">
                      {isMax ? (
                        <span className="text-amber-400">Tối đa</span>
                      ) : (
                        <span className={canAfford ? 'text-sky-300 font-semibold' : 'text-red-400 font-semibold'}>
                          {cost.toLocaleString('vi-VN')} CC
                        </span>
                      )}
                      {isCapped && !isMax && (
                        <div className="text-[10px] text-orange-400">Cần Học Viện Lv.{lvl + 1}</div>
                      )}
                    </div>
                    <button
                      type="button"
                      disabled={isMax || isCapped || !canAfford}
                      onClick={() => onUpgradeTech(t.id)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-sky-700 hover:bg-sky-600 disabled:opacity-40 disabled:cursor-not-allowed border border-sky-400/60 text-white"
                    >
                      Nghiên Cứu
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
