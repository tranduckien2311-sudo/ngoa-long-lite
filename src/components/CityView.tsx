import React, { useEffect, useState } from 'react';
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
import {
  COLLECTION_REGEN_MS,
  MAX_COLLECTION_CHARGES,
  syncCollectionCharges,
} from '../engine/gameLogic';
import { BuildingId, SaveData, TechId } from '../types/game';

function formatCountdown(ms: number): string {
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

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
  image: string;
  posClass: string;
  badgeBg: string;
  zClass: string;
}

// Responsive Town Map coordinates & sprites — tall vertical spread on mobile, balanced on desktop
const BUILDING_MAP_CONFIG: Record<BuildingId, BuildingMapConfig> = {
  main_hall: {
    image: './assets/buildings/bldg_main_hall.webp',
    posClass: 'left-[50%] top-[15%] w-[34%] max-w-[155px] md:w-[22%] md:max-w-[200px]',
    badgeBg: 'bg-amber-600',
    zClass: 'z-10',
  },
  academy: {
    image: './assets/buildings/bldg_academy.webp',
    posClass: 'left-[25%] top-[35%] w-[26%] max-w-[120px] md:left-[20%] md:top-[29%] md:w-[16%]',
    badgeBg: 'bg-sky-600',
    zClass: 'z-10',
  },
  tavern: {
    image: './assets/buildings/bldg_tavern.webp',
    posClass: 'left-[75%] top-[35%] w-[26%] max-w-[120px] md:left-[80%] md:top-[29%] md:w-[16%]',
    badgeBg: 'bg-purple-600',
    zClass: 'z-10',
  },
  barracks: {
    image: './assets/buildings/bldg_barracks.webp',
    posClass: 'left-[24%] top-[58%] w-[27%] max-w-[125px] md:left-[21%] md:top-[56%] md:w-[17%]',
    badgeBg: 'bg-red-600',
    zClass: 'z-20',
  },
  smithy: {
    image: './assets/buildings/bldg_smithy.webp',
    posClass: 'left-[76%] top-[58%] w-[26%] max-w-[120px] md:left-[79%] md:top-[56%] md:w-[16%]',
    badgeBg: 'bg-orange-600',
    zClass: 'z-20',
  },
  residence: {
    image: './assets/buildings/bldg_residence.webp',
    posClass: 'left-[27%] top-[81%] w-[27%] max-w-[125px] md:left-[33%] md:top-[78%] md:w-[17%]',
    badgeBg: 'bg-yellow-600',
    zClass: 'z-20',
  },
  farm: {
    image: './assets/buildings/bldg_farm.webp',
    posClass: 'left-[73%] top-[81%] w-[29%] max-w-[135px] md:left-[67%] md:top-[78%] md:w-[19%]',
    badgeBg: 'bg-lime-600',
    zClass: 'z-20',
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
  const [selectedBuildingId, setSelectedBuildingId] = useState<BuildingId | null>(null);
  const [now, setNow] = useState<number>(() => Date.now());

  const effectiveNow = Math.max(now, save.lastTaxRegenAt ?? 0, save.lastFoodRegenAt ?? 0);
  const syncedSave = syncCollectionCharges(save, effectiveNow);
  const taxCharges = syncedSave.taxCharges ?? MAX_COLLECTION_CHARGES;
  const foodCharges = syncedSave.foodCharges ?? MAX_COLLECTION_CHARGES;

  const needsTaxCountdown = !save.sandboxMode && taxCharges < MAX_COLLECTION_CHARGES;
  const needsFoodCountdown = !save.sandboxMode && foodCharges < MAX_COLLECTION_CHARGES;
  const needsCountdownTick = needsTaxCountdown || needsFoodCountdown;

  useEffect(() => {
    if (!needsCountdownTick) return;
    setNow(Date.now());
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [needsCountdownTick]);

  const taxRemainingMs = needsTaxCountdown
    ? Math.max(0, COLLECTION_REGEN_MS - (effectiveNow - (syncedSave.lastTaxRegenAt ?? effectiveNow)))
    : 0;
  const foodRemainingMs = needsFoodCountdown
    ? Math.max(0, COLLECTION_REGEN_MS - (effectiveNow - (syncedSave.lastFoodRegenAt ?? effectiveNow)))
    : 0;

  const taxDisabled = !save.sandboxMode && taxCharges <= 0;
  const foodDisabled = !save.sandboxMode && foodCharges <= 0;
  const taxChargeLabel = save.sandboxMode ? '(∞)' : `(${taxCharges}/${MAX_COLLECTION_CHARGES})`;
  const foodChargeLabel = save.sandboxMode ? '(∞)' : `(${foodCharges}/${MAX_COLLECTION_CHARGES})`;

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
            onClick={() => {
              setSelectedBuildingId(null);
              setSubTab('list');
            }}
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
            onClick={() => {
              setSelectedBuildingId(null);
              setSubTab('academy');
            }}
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
            disabled={taxDisabled}
            onClick={onCollectTax}
            className="btn-gold px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 active:scale-95 disabled:active:scale-100 transition-transform"
          >
            <Coins className="w-3.5 h-3.5 shrink-0" />
            <span>
              Thu Thuế (+{taxAmount.toLocaleString('vi-VN')}) {taxChargeLabel}
            </span>
            {needsTaxCountdown && (
              <span className="px-1.5 py-0.5 rounded bg-black/35 text-[10px] font-mono text-amber-100 leading-none">
                +1: {formatCountdown(taxRemainingMs)}
              </span>
            )}
          </button>
          <button
            type="button"
            disabled={foodDisabled}
            onClick={onHarvestFood}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 bg-emerald-800 hover:bg-emerald-700 disabled:hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed border border-emerald-500/70 text-emerald-50 active:scale-95 disabled:active:scale-100 transition-transform"
          >
            <Wheat className="w-3.5 h-3.5 shrink-0" />
            <span>
              Thu Hoạch (+{foodAmount.toLocaleString('vi-VN')}) {foodChargeLabel}
            </span>
            {needsFoodCountdown && (
              <span className="px-1.5 py-0.5 rounded bg-black/35 text-[10px] font-mono text-emerald-100 leading-none">
                +1: {formatCountdown(foodRemainingMs)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* ================= TAB 1: HEROES III / NGỌA LONG INTERACTIVE TOWN MAP ================= */}
      {subTab === 'town' && (
        <>
          <div
            className="relative isolate z-0 w-full h-[calc(100dvh-195px)] min-h-[480px] max-h-[760px] md:h-[520px] rounded-2xl overflow-hidden border-2 border-amber-700/60 shadow-2xl bg-cover bg-center select-none"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, rgba(12,10,9,0.06) 0%, rgba(12,10,9,0.42) 100%), url('./assets/buildings/bg_city_terrain.webp')",
            }}
          >
            {/* Compact Town Level Badge */}
            <div className="absolute top-2.5 left-2.5 z-30 px-2.5 py-1 rounded-lg bg-[#231409]/85 border border-amber-500/50 backdrop-blur-sm text-[11px] font-sans font-bold text-amber-200 shadow-lg pointer-events-none">
              Thành Trì Lv.{save.buildings.main_hall}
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
                  className={`absolute -translate-x-1/2 -translate-y-1/2 group flex flex-col items-center cursor-pointer focus:outline-none transition-all duration-200 ${cfg.posClass} ${cfg.zClass} ${
                    isSelected ? 'z-30' : 'hover:z-30'
                  }`}
                >
                  {/* Transparent Architectural Sprite */}
                  <img
                    src={cfg.image}
                    alt={b.name}
                    draggable={false}
                    className={`w-full h-auto object-contain pointer-events-none transition-all duration-200 ${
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
                      className={`px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] font-black leading-none text-white border border-white/25 shadow-sm ${cfg.badgeBg}`}
                    >
                      Lv.{lvl}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Building Upgrade Popup Modal / Bottom Sheet */}
          {selectedBuilding &&
            (() => {
              const b = selectedBuilding;
              const cfg = BUILDING_MAP_CONFIG[b.id];
              const lvl = save.buildings[b.id];
              const cost = getBuildingUpgradeCost(b.id, lvl);
              const isCapped = b.id !== 'main_hall' && lvl >= save.buildings.main_hall;
              const isMax = lvl >= b.maxLevel;
              const canAfford = save.resources.silver >= cost;

              return (
                <div
                  className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
                  onClick={() => setSelectedBuildingId(null)}
                >
                  <div
                    className="panel-ancient w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl p-4 sm:p-5 border-t-2 sm:border-2 border-amber-500/60 shadow-2xl space-y-3.5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {/* Header: Thumbnail + Title + Level + Close */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-14 h-14 rounded-xl bg-stone-950/90 border border-amber-600/50 flex items-center justify-center shrink-0 p-1.5 overflow-hidden">
                          <img
                            src={cfg.image}
                            alt={b.name}
                            draggable={false}
                            className="w-full h-full object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]"
                          />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="font-serif font-bold text-lg text-amber-100">{b.name}</h3>
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-600/25 border border-amber-500/50 text-amber-300">
                              Cấp {lvl} / {b.maxLevel}
                            </span>
                          </div>
                          <p className="text-xs text-stone-400 mt-1">{b.description}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedBuildingId(null)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-stone-100 hover:bg-stone-800/90 transition-colors shrink-0"
                        title="Đóng"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Current & Next Level Effects */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      <div className="px-3 py-2.5 rounded-lg bg-stone-950/85 border border-stone-800 text-emerald-300">
                        <div className="text-[11px] text-stone-400 mb-0.5">Hiệu quả hiện tại</div>
                        <strong className="text-xs sm:text-sm">{b.effectText(lvl)}</strong>
                      </div>
                      {!isMax && (
                        <div className="px-3 py-2.5 rounded-lg bg-stone-950/85 border border-amber-800/50 text-amber-200">
                          <div className="text-[11px] text-stone-400 mb-0.5">Cấp kế tiếp (Lv.{lvl + 1})</div>
                          <strong className="text-xs sm:text-sm">{b.effectText(lvl + 1)}</strong>
                        </div>
                      )}
                    </div>

                    {/* Upgrade Cost / Cap Notice */}
                    <div className="px-3 py-2 rounded-lg bg-stone-950/70 border border-stone-800/90 text-xs">
                      {isMax ? (
                        <span className="text-amber-400 font-bold">Đã đạt cấp tối đa</span>
                      ) : (
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="text-stone-400">Chi phí nâng cấp:</span>
                          <span className={canAfford ? 'text-amber-300 font-bold' : 'text-red-400 font-bold'}>
                            {cost.toLocaleString('vi-VN')} Bạc
                          </span>
                        </div>
                      )}
                      {isCapped && !isMax && (
                        <div className="text-[11px] text-orange-400 font-medium mt-1">
                          Cần nâng Phủ Thành Chủ lên Lv.{lvl + 1} trước
                        </div>
                      )}
                    </div>

                    {/* Quick Actions + Upgrade Button */}
                    <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                      {b.id === 'academy' && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedBuildingId(null);
                            setSubTab('academy');
                          }}
                          className="px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-sky-800 hover:bg-sky-700 border border-sky-500/70 text-sky-50 flex items-center gap-1.5 active:scale-95 transition-transform"
                        >
                          <FlaskConical className="w-4 h-4" /> Mở Nghiên Cứu
                        </button>
                      )}
                      {b.id === 'residence' && (
                        <button
                          type="button"
                          disabled={taxDisabled}
                          onClick={onCollectTax}
                          className="px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-amber-800 hover:bg-amber-700 disabled:hover:bg-amber-800 disabled:opacity-45 disabled:cursor-not-allowed border border-amber-500/70 text-amber-50 flex items-center gap-1.5 active:scale-95 disabled:active:scale-100 transition-transform"
                        >
                          <Coins className="w-4 h-4 shrink-0" />
                          <span>Thu Thuế {taxChargeLabel}</span>
                          {needsTaxCountdown && (
                            <span className="px-1.5 py-0.5 rounded bg-black/35 text-[10px] font-mono text-amber-100 leading-none">
                              +1: {formatCountdown(taxRemainingMs)}
                            </span>
                          )}
                        </button>
                      )}
                      {b.id === 'farm' && (
                        <button
                          type="button"
                          disabled={foodDisabled}
                          onClick={onHarvestFood}
                          className="px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-bold bg-emerald-800 hover:bg-emerald-700 disabled:hover:bg-emerald-800 disabled:opacity-45 disabled:cursor-not-allowed border border-emerald-500/70 text-emerald-50 flex items-center gap-1.5 active:scale-95 disabled:active:scale-100 transition-transform"
                        >
                          <Wheat className="w-4 h-4 shrink-0" />
                          <span>Thu Hoạch {foodChargeLabel}</span>
                          {needsFoodCountdown && (
                            <span className="px-1.5 py-0.5 rounded bg-black/35 text-[10px] font-mono text-emerald-100 leading-none">
                              +1: {formatCountdown(foodRemainingMs)}
                            </span>
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={isMax || isCapped || !canAfford}
                        onClick={() => onUpgradeBuilding(b.id)}
                        className="btn-gold flex-1 sm:flex-initial justify-center px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-1.5 active:scale-95 transition-transform"
                      >
                        <ArrowUpCircle className="w-4 h-4" /> Nâng Cấp
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
        </>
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
