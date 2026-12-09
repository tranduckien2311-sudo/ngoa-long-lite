import React, { useMemo, useState } from 'react';
import {
  ArrowUpCircle,
  Award,
  CheckCircle2,
  Coins,
  Crown,
  Flame,
  Gem,
  Hammer,
  Heart,
  Lock,
  RefreshCw,
  ScrollText,
  Shield,
  Sparkles,
  Star,
  Swords,
  Trophy,
  Wheat,
} from 'lucide-react';
import {
  ARENA_RANKS,
  ARMY_SEALS,
  CONFIDANTS,
  MAX_FEAST_LEVEL,
  MAX_REBIRTH_LEVEL,
  MAX_TROOP_TIER,
  TROOP_TIER_NAMES,
  generateArenaStage,
  getArmySealBonus,
  getArmySealCost,
  getConfidantCost,
  getFeastBonus,
  getFeastCost,
  getRebirthBonus,
  getRebirthCost,
  getReforgeCost,
  getTroopTierMultiplier,
  getTroopTierUpgradeCost,
} from '../data/phase3';
import { GENERALS } from '../data/generals';
import { EQUIPMENT_LIST, EQUIPMENTS } from '../data/equipment';
import type {
  ArmySealId,
  Quality,
  ReforgeGrade,
  SaveData,
  StageDef,
  TroopType,
} from '../types/game';
import { GeneralAvatar } from './GeneralAvatar';
import { ItemIcon } from './ItemIcon';

export interface EndgameViewProps {
  save: SaveData;
  onUpgradeSeal: (sealId: ArmySealId) => void;
  onGiftConfidant: (confidantId: string) => void;
  onReforgeEquip: (equipmentUid: string) => void;
  onChallengeArena: (stage: StageDef) => void;
  onUpgradeTroopTier: (generalId: string) => void;
  onRebirthGeneral: (generalId: string) => void;
  onFeastGeneral: (generalId: string) => void;
}

type EndgameSubTab = 'arena' | 'seals' | 'cultivate' | 'confidants' | 'reforge';
type ArenaSortMode = 'nearest' | 'asc' | 'desc';
type ReforgeFilter = 'all' | 'equipped' | 'high';

const SUB_TABS: ReadonlyArray<{
  id: EndgameSubTab;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
}> = [
  { id: 'arena', label: 'Lôi Đài Tam Quốc', shortLabel: 'Lôi Đài', icon: Swords },
  { id: 'seals', label: 'Quân Ấn Toàn Đội', shortLabel: 'Quân Ấn', icon: Shield },
  { id: 'cultivate', label: 'Tu Luyện Tướng', shortLabel: 'Tu Luyện', icon: Flame },
  { id: 'confidants', label: 'Tri Kỷ Tam Quốc', shortLabel: 'Tri Kỷ', icon: Heart },
  { id: 'reforge', label: 'Lò Đúc Trang Bị', shortLabel: 'Lò Đúc', icon: Hammer },
];

const QUALITY_META: Record<
  Quality,
  { label: string; textClass: string; badgeClass: string; borderClass: string }
> = {
  white: {
    label: 'Trắng',
    textClass: 'text-stone-200',
    badgeClass: 'bg-stone-700/70 text-stone-200 border-stone-500/60',
    borderClass: 'border-stone-700/80',
  },
  blue: {
    label: 'Lam',
    textClass: 'text-sky-300',
    badgeClass: 'bg-sky-950/70 text-sky-300 border-sky-500/60',
    borderClass: 'border-sky-800/70',
  },
  green: {
    label: 'Lục',
    textClass: 'text-emerald-300',
    badgeClass: 'bg-emerald-950/70 text-emerald-300 border-emerald-500/60',
    borderClass: 'border-emerald-800/70',
  },
  gold: {
    label: 'Vàng',
    textClass: 'text-amber-300',
    badgeClass: 'bg-amber-950/70 text-amber-300 border-amber-400/70',
    borderClass: 'border-amber-600/60',
  },
  red: {
    label: 'Đỏ',
    textClass: 'text-red-300',
    badgeClass: 'bg-red-950/80 text-red-300 border-red-500/80',
    borderClass: 'border-red-700/70',
  },
};

const GRADE_STYLE: Record<ReforgeGrade, { badge: string; value: string }> = {
  S: {
    badge:
      'bg-gradient-to-r from-amber-400/30 to-yellow-300/25 text-amber-200 border-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.45)]',
    value: 'text-amber-300 font-bold',
  },
  A: {
    badge: 'bg-purple-500/25 text-purple-200 border-purple-400/80',
    value: 'text-purple-300 font-semibold',
  },
  B: {
    badge: 'bg-sky-500/25 text-sky-200 border-sky-400/80',
    value: 'text-sky-300 font-semibold',
  },
  C: {
    badge: 'bg-emerald-500/25 text-emerald-200 border-emerald-400/80',
    value: 'text-emerald-300 font-medium',
  },
  D: {
    badge: 'bg-stone-700/70 text-stone-300 border-stone-500/70',
    value: 'text-stone-300',
  },
};

const SEAL_ACCENTS: Record<ArmySealId, string> = {
  atk_seal: 'from-red-900/50 to-stone-900 border-red-700/50',
  def_seal: 'from-sky-900/45 to-stone-900 border-sky-700/50',
  hp_seal: 'from-emerald-900/45 to-stone-900 border-emerald-700/50',
  tactics_seal: 'from-amber-900/45 to-stone-900 border-amber-700/50',
  strat_seal: 'from-purple-900/45 to-stone-900 border-purple-700/50',
  crit_seal: 'from-rose-900/50 to-stone-900 border-rose-700/50',
};

function formatNum(value: number): string {
  return Math.floor(value).toLocaleString('vi-VN');
}

export const EndgameView: React.FC<EndgameViewProps> = ({
  save,
  onUpgradeSeal,
  onGiftConfidant,
  onReforgeEquip,
  onChallengeArena,
  onUpgradeTroopTier,
  onRebirthGeneral,
  onFeastGeneral,
}) => {
  const [activeTab, setActiveTab] = useState<EndgameSubTab>('arena');
  const [arenaSort, setArenaSort] = useState<ArenaSortMode>('nearest');
  const [selectedGeneralId, setSelectedGeneralId] = useState<string>(
    () => save.generals[0]?.generalId ?? '',
  );
  const [reforgeFilter, setReforgeFilter] = useState<ReforgeFilter>('all');

  const currentRank = save.arenaRank ?? 21;
  const mainHallLevel = save.buildings.main_hall ?? 1;

  const generalDefMap = useMemo(() => {
    const map = new Map<string, (typeof GENERALS)[string]>();
    for (const g of Object.values(GENERALS)) {
      map.set(g.id, g);
    }
    return map;
  }, []);

  const equipTemplateMap = useMemo(() => {
    const map = new Map<string, (typeof EQUIPMENT_LIST)[number]>();
    for (const tpl of EQUIPMENT_LIST) {
      map.set(tpl.id, tpl);
    }
    return map;
  }, []);

  const equippedOwnerMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const g of save.generals) {
      const slots = g.equipment ? Object.values(g.equipment) : [];
      for (const uid of slots) {
        if (uid) {
          map.set(uid, g.generalId);
        }
      }
    }
    return map;
  }, [save.generals]);

  const sortedArenaRanks = useMemo(() => {
    const list = [...ARENA_RANKS];
    if (arenaSort === 'asc') {
      return list.sort((a, b) => a.rank - b.rank);
    }
    if (arenaSort === 'desc') {
      return list.sort((a, b) => b.rank - a.rank);
    }
    const nextTarget = Math.max(1, Math.min(20, currentRank - 1));
    const ahead = list
      .filter((r) => r.rank <= nextTarget)
      .sort((a, b) => b.rank - a.rank);
    const conquered = list
      .filter((r) => r.rank > nextTarget)
      .sort((a, b) => a.rank - b.rank);
    return [...ahead, ...conquered];
  }, [arenaSort, currentRank]);

  const activeGeneral = useMemo(() => {
    return (
      save.generals.find((g) => g.generalId === selectedGeneralId) ??
      save.generals[0] ??
      null
    );
  }, [save.generals, selectedGeneralId]);

  const filteredInventory = useMemo(() => {
    const items = save.inventory.filter((item) => {
      if (reforgeFilter === 'equipped') {
        return equippedOwnerMap.has(item.uid);
      }
      if (reforgeFilter === 'high') {
        const tpl = equipTemplateMap.get(item.defId);
        return tpl?.quality === 'gold' || tpl?.quality === 'red';
      }
      return true;
    });

    const qualityOrder: Record<Quality, number> = {
      red: 5,
      gold: 4,
      green: 3,
      blue: 2,
      white: 1,
    };

    return items.sort((a, b) => {
      const eqA = equippedOwnerMap.has(a.uid) ? 1 : 0;
      const eqB = equippedOwnerMap.has(b.uid) ? 1 : 0;
      if (eqA !== eqB) return eqB - eqA;
      const qA = qualityOrder[equipTemplateMap.get(a.defId)?.quality ?? 'white'];
      const qB = qualityOrder[equipTemplateMap.get(b.defId)?.quality ?? 'white'];
      if (qA !== qB) return qB - qA;
      return b.level - a.level;
    });
  }, [save.inventory, reforgeFilter, equippedOwnerMap, equipTemplateMap]);

  const totalSealLevels = useMemo(() => {
    return ARMY_SEALS.reduce((sum, s) => sum + (save.armySeals?.[s.id] ?? 0), 0);
  }, [save.armySeals]);

  const totalConfidantLevels = useMemo(() => {
    return CONFIDANTS.reduce((sum, c) => sum + (save.confidants?.[c.id] ?? 0), 0);
  }, [save.confidants]);

  const renderArenaTab = () => {
    const nextChallengeRank = Math.max(1, Math.min(20, currentRank - 1));
    const conqueredCount = currentRank <= 20 ? 21 - currentRank : 0;

    return (
      <div className="space-y-4">
        {/* Player Arena Banner */}
        <div className="relative overflow-hidden rounded-xl border border-amber-500/40 bg-gradient-to-br from-red-950/60 via-stone-900 to-amber-950/40 p-4 shadow-lg">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/60 bg-gradient-to-br from-amber-500/30 to-red-800/40 shadow-inner">
                {currentRank <= 20 ? (
                  <Crown className="h-6 w-6 text-amber-300" />
                ) : (
                  <Trophy className="h-6 w-6 text-stone-300" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-base font-bold text-amber-200">
                    Lôi Đài Xếp Hạng Tam Quốc
                  </h3>
                  {currentRank <= 20 ? (
                    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400 bg-gradient-to-r from-amber-500/30 to-yellow-500/20 px-2.5 py-0.5 text-xs font-extrabold text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.35)]">
                      <Crown className="h-3.5 w-3.5 text-amber-300" />
                      Hạng #{currentRank}
                    </span>
                  ) : (
                    <span className="rounded-full border border-stone-600 bg-stone-800/80 px-2.5 py-0.5 text-xs font-semibold text-stone-300">
                      Chưa Xếp Hạng (#21+)
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-stone-400">
                  Khiêu chiến 20 danh tướng từ Hạng 20 đến Thiên Hạ Đệ Nhất Lữ Bố • Không tốn Lương Thảo.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="rounded-lg border border-stone-700/80 bg-stone-950/70 px-3 py-1.5 text-right">
                <div className="text-[10px] uppercase tracking-wider text-stone-400">
                  Tiến độ chinh phục
                </div>
                <div className="text-sm font-bold text-amber-300">
                  {conqueredCount} / 20 Bậc
                </div>
              </div>
            </div>
          </div>

          {/* Sort Controls */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-amber-500/15 pt-3">
            <span className="text-xs text-stone-400">
              {currentRank === 1
                ? 'Chúc mừng Chủ Công đã xưng bá Thiên Hạ Đệ Nhất!'
                : `Mục tiêu kế tiếp: Hạng #${nextChallengeRank}`}
            </span>
            <div className="inline-flex rounded-lg border border-stone-700 bg-stone-950/80 p-0.5 text-xs">
              {(
                [
                  { id: 'nearest', label: 'Gần nhất' },
                  { id: 'asc', label: 'Top 1 → 20' },
                  { id: 'desc', label: 'Hạng 20 → 1' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setArenaSort(opt.id)}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                    arenaSort === opt.id
                      ? 'bg-amber-600/80 text-stone-950 shadow'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 20 Arena Rank Cards */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {sortedArenaRanks.map((item) => {
            const isPlayerRank = item.rank === currentRank;
            const isNextTarget = currentRank > 1 && item.rank === nextChallengeRank;
            const isConquered =
              item.rank >= currentRank ||
              Boolean(save.clearedStages[`arena_r${item.rank}`]);

            const rankBadgeStyle =
              item.rank === 1
                ? 'bg-gradient-to-br from-amber-400 to-yellow-600 text-stone-950 border-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.5)]'
                : item.rank === 2
                  ? 'bg-gradient-to-br from-stone-200 to-stone-400 text-stone-950 border-white/70'
                  : item.rank === 3
                    ? 'bg-gradient-to-br from-amber-600 to-orange-800 text-amber-100 border-amber-400/70'
                    : 'bg-stone-800 text-amber-300 border-amber-700/50';

            return (
              <div
                key={item.rank}
                className={`relative rounded-xl border p-3.5 transition-all ${
                  isNextTarget
                    ? 'border-amber-400/80 bg-gradient-to-r from-amber-950/40 via-stone-900 to-red-950/35 shadow-[0_0_18px_rgba(245,158,11,0.16)]'
                    : isPlayerRank
                      ? 'border-emerald-500/60 bg-gradient-to-r from-emerald-950/30 via-stone-900 to-stone-900'
                      : 'border-stone-800 bg-stone-900/90 hover:border-amber-700/50'
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Rank Number & Avatar */}
                  <div className="relative shrink-0">
                    <GeneralAvatar
                      generalId={item.bossGeneralId}
                      name={item.bossName}
                      avatarChar={generalDefMap.get(item.bossGeneralId)?.avatarChar ?? '將'}
                      accentColor={generalDefMap.get(item.bossGeneralId)?.accentColor ?? '#d97706'}
                    />
                    <span
                      className={`absolute -left-2 -top-2 flex h-6 min-w-6 items-center justify-center rounded-md border px-1 text-[11px] font-black ${rankBadgeStyle}`}
                    >
                      #{item.rank}
                    </span>
                  </div>

                  {/* Opponent Info */}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="truncate text-sm font-bold text-stone-100">
                        {item.bossName}
                      </span>
                      <span className="text-xs font-medium text-amber-400/90">
                        • {item.title}
                      </span>
                    </div>

                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {isPlayerRank && (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                          <Crown className="h-3 w-3" /> Hạng hiện tại
                        </span>
                      )}
                      {isNextTarget && (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-500/25 px-1.5 py-0.5 text-[10px] font-bold text-amber-200">
                          <Sparkles className="h-3 w-3" /> Mục tiêu kế tiếp
                        </span>
                      )}
                      {isConquered && !isPlayerRank && (
                        <span className="inline-flex items-center gap-1 rounded bg-stone-800 px-1.5 py-0.5 text-[10px] font-medium text-stone-400">
                          <CheckCircle2 className="h-3 w-3 text-emerald-400" /> Đã vượt
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 rounded bg-stone-950/80 px-1.5 py-0.5 text-[11px] text-stone-300">
                        <Swords className="h-3 w-3 text-red-400" />
                        Lực chiến: <strong className="text-amber-300">{formatNum(item.recommendedPower)}</strong>
                      </span>
                    </div>

                    {/* First Clear Rewards */}
                    <div className="mt-2 rounded-lg border border-stone-800/90 bg-stone-950/60 px-2.5 py-1.5">
                      <div className="text-[10px] font-semibold uppercase tracking-wide text-stone-400">
                        {isConquered
                          ? 'Thưởng vượt hạng lần đầu (Đã nhận)'
                          : 'Thưởng vượt hạng lần đầu'}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                        <span className="inline-flex items-center gap-1 text-amber-300">
                          <Gem className="h-3 w-3" />
                          {formatNum(item.firstReward.gold)} Vàng
                        </span>
                        <span className="inline-flex items-center gap-1 text-stone-200">
                          <Coins className="h-3 w-3 text-amber-400" />
                          {formatNum(item.firstReward.silver)} Bạc
                        </span>
                        <span className="inline-flex items-center gap-1 text-red-300">
                          <Swords className="h-3 w-3" />
                          {formatNum(item.firstReward.merit)} C.Công
                        </span>
                        <span className="inline-flex items-center gap-1 text-purple-300">
                          <Award className="h-3 w-3" />
                          {formatNum(item.firstReward.prestige)} Uy Danh
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-stone-800/80 pt-2.5">
                  <div className="text-[11px] text-stone-400">
                    Đánh lại: +{formatNum(item.repeatReward.silver)} Bạc, +
                    {formatNum(item.repeatReward.merit)} C.Công
                  </div>
                  <button
                    type="button"
                    onClick={() => onChallengeArena(generateArenaStage(item.rank))}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                      isNextTarget
                        ? 'bg-gradient-to-r from-amber-500 to-red-600 text-white shadow-md shadow-red-950/50 hover:from-amber-400 hover:to-red-500'
                        : 'border border-amber-600/60 bg-red-900/60 text-amber-100 hover:bg-red-800/80'
                    }`}
                  >
                    <Swords className="h-3.5 w-3.5" />
                    Khiêu Chiến
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderSealsTab = () => {
    const maxTotalLevels = ARMY_SEALS.reduce((s, item) => s + item.maxLevel, 0);

    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-2 rounded-xl border border-amber-700/40 bg-gradient-to-r from-stone-900 via-amber-950/25 to-stone-900 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-base font-bold text-amber-200">
              <Shield className="h-5 w-5 text-amber-400" />
              Quân Ấn Toàn Đội
            </h3>
            <p className="mt-0.5 text-xs text-stone-400">
              Mọi chỉ số Quân Ấn cộng trực tiếp cho toàn bộ 5 võ tướng xuất trận trong mọi chế độ.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-lg border border-amber-600/40 bg-stone-950/70 px-3 py-1.5 text-xs sm:self-auto">
            <span className="text-stone-400">Tổng cấp Ấn:</span>
            <strong className="text-sm text-amber-300">
              {totalSealLevels} / {maxTotalLevels}
            </strong>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ARMY_SEALS.map((seal) => {
            const level = save.armySeals?.[seal.id] ?? 0;
            const isMax = level >= seal.maxLevel;
            const currentBonus = getArmySealBonus(seal.id, level);
            const nextBonus = getArmySealBonus(seal.id, level + 1);
            const cost = getArmySealCost(level);
            const hasMerit = save.resources.merit >= cost.merit;
            const hasPrestige = save.resources.prestige >= cost.prestige;
            const canUpgrade = !isMax && hasMerit && hasPrestige;
            const unit = seal.isPercent ? '%' : '';
            const pct = Math.min(100, Math.round((level / seal.maxLevel) * 100));

            return (
              <div
                key={seal.id}
                className={`flex flex-col justify-between rounded-xl border bg-gradient-to-b p-4 shadow-md ${SEAL_ACCENTS[seal.id]}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="text-sm font-bold text-amber-100">{seal.name}</h4>
                      <span className="text-[11px] font-medium text-amber-400/90">
                        Toàn đội • {seal.statLabel}
                      </span>
                    </div>
                    <span className="rounded-md border border-amber-500/40 bg-stone-950/80 px-2 py-0.5 text-xs font-bold text-amber-300">
                      Lv.{level}/{seal.maxLevel}
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-stone-400">
                    {seal.description}
                  </p>

                  {/* Progress bar */}
                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-stone-950">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-amber-500 to-red-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {/* Bonus box */}
                  <div className="mt-3 rounded-lg border border-stone-800 bg-stone-950/75 p-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-400">Hiệu lực hiện tại</span>
                      <span className="font-bold text-emerald-300">
                        +{formatNum(currentBonus)}
                        {unit} {seal.statLabel}
                      </span>
                    </div>
                    {!isMax && (
                      <div className="mt-1 flex items-center justify-between text-xs">
                        <span className="text-stone-500">Cấp kế (Lv.{level + 1})</span>
                        <span className="font-semibold text-amber-300">
                          +{formatNum(nextBonus)}
                          {unit} {seal.statLabel}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Cost & Upgrade */}
                <div className="mt-3 border-t border-stone-800/80 pt-3">
                  {!isMax ? (
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          hasMerit ? 'text-stone-200' : 'text-red-400'
                        }`}
                      >
                        <Swords className="h-3.5 w-3.5 text-red-400" />
                        {formatNum(cost.merit)} Chiến Công
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          hasPrestige ? 'text-stone-200' : 'text-red-400'
                        }`}
                      >
                        <Award className="h-3.5 w-3.5 text-purple-400" />
                        {formatNum(cost.prestige)} Uy Danh
                      </span>
                    </div>
                  ) : (
                    <div className="mb-2.5 text-center text-xs font-semibold text-amber-300">
                      Đã đạt cảnh giới tối đa!
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!canUpgrade}
                    onClick={() => onUpgradeSeal(seal.id)}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                      isMax
                        ? 'cursor-not-allowed border border-amber-600/40 bg-amber-950/30 text-amber-400/70'
                        : canUpgrade
                          ? 'bg-gradient-to-r from-amber-600 to-red-700 text-white shadow hover:from-amber-500 hover:to-red-600 active:scale-[0.98]'
                          : 'cursor-not-allowed border border-stone-700 bg-stone-800/80 text-stone-500'
                    }`}
                  >
                    <ArrowUpCircle className="h-4 w-4" />
                    {isMax ? 'Đã Tối Đa' : 'Nâng Cấp'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderCultivateTab = () => {
    if (!activeGeneral) {
      return (
        <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-8 text-center text-sm text-stone-400">
          Chưa có võ tướng nào trong doanh trại để tu luyện.
        </div>
      );
    }

    const def = generalDefMap.get(activeGeneral.generalId);
    const generalName = def?.name ?? activeGeneral.generalId;
    const troopType: TroopType = activeGeneral.troopType ?? def?.defaultTroop ?? 'infantry';

    // 1. Troop Tier
    const troopTier = Math.max(1, Math.min(MAX_TROOP_TIER, activeGeneral.troopTier ?? 1));
    const troopNames = TROOP_TIER_NAMES[troopType];
    const currentTroopName = troopNames[troopTier - 1] ?? troopNames[0];
    const nextTroopName = troopTier < MAX_TROOP_TIER ? troopNames[troopTier] : null;
    const currentMult = getTroopTierMultiplier(troopTier);
    const nextMult = troopTier < MAX_TROOP_TIER ? getTroopTierMultiplier(troopTier + 1) : currentMult;
    const tierCost = getTroopTierUpgradeCost(troopTier);
    const isTierMax = troopTier >= MAX_TROOP_TIER;
    const hasMainHall = mainHallLevel >= tierCost.reqMainHall;
    const hasTierSilver = save.resources.silver >= tierCost.silver;
    const hasTierMerit = save.resources.merit >= tierCost.merit;
    const canUpgradeTier = !isTierMax && hasMainHall && hasTierSilver && hasTierMerit;

    // 2. Rebirth
    const rebirth = Math.max(0, Math.min(MAX_REBIRTH_LEVEL, activeGeneral.rebirthLevel ?? 0));
    const isRebirthMax = rebirth >= MAX_REBIRTH_LEVEL;
    const curRebirthBonus = getRebirthBonus(rebirth);
    const nextRebirthBonus = getRebirthBonus(rebirth + 1);
    const rebirthCost = getRebirthCost(rebirth);
    const hasMinLevel = activeGeneral.level >= rebirthCost.minLevel;
    const hasRebirthSilver = save.resources.silver >= rebirthCost.silver;
    const hasRebirthMerit = save.resources.merit >= rebirthCost.merit;
    const canRebirth = !isRebirthMax && hasMinLevel && hasRebirthSilver && hasRebirthMerit;

    // 3. Feast
    const feast = Math.max(0, Math.min(MAX_FEAST_LEVEL, activeGeneral.feastLevel ?? 0));
    const isFeastMax = feast >= MAX_FEAST_LEVEL;
    const curFeastBonus = getFeastBonus(feast);
    const nextFeastBonus = getFeastBonus(feast + 1);
    const feastCost = getFeastCost(feast);
    const hasFeastFood = save.resources.food >= feastCost.food;
    const hasFeastSilver = save.resources.silver >= feastCost.silver;
    const canFeast = !isFeastMax && hasFeastFood && hasFeastSilver;

    return (
      <div className="space-y-4">
        {/* General Selector */}
        <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-300/90">
              Chọn Võ Tướng Tu Luyện ({save.generals.length})
            </span>
            <span className="text-[11px] text-stone-400">
              Phủ Thành Chủ: <strong className="text-amber-300">Lv.{mainHallLevel}</strong>
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1.5">
            {save.generals.map((g) => {
              const gDef = generalDefMap.get(g.generalId);
              const isSelected = g.generalId === activeGeneral.generalId;
              const gRebirth = g.rebirthLevel ?? 0;
              const gTier = g.troopTier ?? 1;

              return (
                <button
                  key={g.generalId}
                  type="button"
                  onClick={() => setSelectedGeneralId(g.generalId)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl border px-2.5 py-2 text-left transition-all ${
                    isSelected
                      ? 'border-amber-400 bg-gradient-to-r from-amber-950/60 to-red-950/50 shadow-[0_0_12px_rgba(245,158,11,0.25)]'
                      : 'border-stone-800 bg-stone-950/70 hover:border-stone-600'
                  }`}
                >
                  <GeneralAvatar
                    generalId={g.generalId}
                    name={gDef?.name ?? g.generalId}
                    avatarChar={gDef?.avatarChar ?? '將'}
                    accentColor={gDef?.accentColor ?? '#d97706'}
                  />
                  <div className="min-w-[82px]">
                    <div
                      className={`truncate text-xs font-bold ${
                        isSelected ? 'text-amber-200' : 'text-stone-200'
                      }`}
                    >
                      {gDef?.name ?? g.generalId}
                    </div>
                    <div className="mt-0.5 flex items-center gap-1 text-[10px] text-stone-400">
                      <span>Lv.{g.level}</span>
                      <span>• B{gTier}</span>
                      {gRebirth > 0 && (
                        <span className="font-semibold text-amber-400">• CS.{gRebirth}</span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected General Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-700/40 bg-gradient-to-r from-red-950/40 via-stone-900 to-amber-950/30 p-3.5">
          <div className="flex items-center gap-3">
            <GeneralAvatar
              generalId={activeGeneral.generalId}
              name={generalName}
              avatarChar={def?.avatarChar ?? '將'}
              accentColor={def?.accentColor ?? '#d97706'}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-bold text-amber-100">{generalName}</h3>
                <span className="rounded bg-stone-800 px-2 py-0.5 text-xs font-semibold text-amber-300">
                  Lv.{activeGeneral.level}
                </span>
                <span className="rounded border border-amber-600/40 bg-amber-950/50 px-2 py-0.5 text-xs font-semibold text-amber-200">
                  {currentTroopName} (Bậc {troopTier})
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-stone-400">
                <span>
                  Hệ số binh chủng: <strong className="text-amber-300">×{currentMult.toFixed(2)}</strong>
                </span>
                <span>
                  Chuyển sinh: <strong className="text-red-300">{rebirth}/{MAX_REBIRTH_LEVEL}</strong>
                </span>
                <span>
                  Khao thưởng: <strong className="text-emerald-300">{feast}/{MAX_FEAST_LEVEL}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Cultivation Columns */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* Column 1: Troop Tier */}
          <div className="flex flex-col justify-between rounded-xl border border-amber-700/50 bg-gradient-to-b from-amber-950/30 to-stone-900 p-4">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-amber-200">
                  <Shield className="h-4 w-4 text-amber-400" />
                  Thăng Bậc Binh Chủng
                </h4>
                <span className="rounded bg-stone-950 px-2 py-0.5 text-xs font-bold text-amber-300">
                  Bậc {troopTier}/{MAX_TROOP_TIER}
                </span>
              </div>

              <div className="mt-3 rounded-lg border border-stone-800 bg-stone-950/75 p-3">
                <div className="text-xs text-stone-400">Binh chủng hiện tại</div>
                <div className="mt-0.5 text-sm font-bold text-amber-200">
                  {currentTroopName}
                </div>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <span className="text-stone-400">Hệ số thuộc tính</span>
                  <span className="font-bold text-emerald-300">
                    ×{currentMult.toFixed(2)}
                    {!isTierMax && (
                      <span className="text-amber-300"> → ×{nextMult.toFixed(2)}</span>
                    )}
                  </span>
                </div>
                {nextTroopName && (
                  <div className="mt-1.5 border-t border-stone-800 pt-1.5 text-xs text-stone-300">
                    Bậc kế: <strong className="text-amber-300">{nextTroopName}</strong>
                  </div>
                )}
              </div>

              {/* 5 Tier Ladder */}
              <div className="mt-3 space-y-1">
                {troopNames.map((tName, idx) => {
                  const step = idx + 1;
                  const unlocked = step <= troopTier;
                  const isCurrent = step === troopTier;
                  return (
                    <div
                      key={tName}
                      className={`flex items-center justify-between rounded px-2 py-1 text-[11px] ${
                        isCurrent
                          ? 'border border-amber-500/50 bg-amber-500/15 font-bold text-amber-200'
                          : unlocked
                            ? 'bg-stone-950/40 text-stone-300'
                            : 'text-stone-500'
                      }`}
                    >
                      <span>
                        Bậc {step}: {tName}
                      </span>
                      <span>×{getTroopTierMultiplier(step).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 border-t border-stone-800 pt-3">
              {!isTierMax ? (
                <div className="mb-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Phủ Thành Chủ</span>
                    <span className={hasMainHall ? 'font-semibold text-emerald-300' : 'font-semibold text-red-400'}>
                      Lv.{mainHallLevel} / Lv.{tierCost.reqMainHall}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Bạc</span>
                    <span className={hasTierSilver ? 'font-semibold text-stone-200' : 'font-semibold text-red-400'}>
                      {formatNum(tierCost.silver)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Chiến Công</span>
                    <span className={hasTierMerit ? 'font-semibold text-stone-200' : 'font-semibold text-red-400'}>
                      {formatNum(tierCost.merit)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mb-3 text-center text-xs font-semibold text-amber-300">
                  Đã đạt Tinh Binh Tối Thượng!
                </div>
              )}

              <button
                type="button"
                disabled={!canUpgradeTier}
                onClick={() => onUpgradeTroopTier(activeGeneral.generalId)}
                className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                  isTierMax
                    ? 'cursor-not-allowed border border-amber-600/40 bg-amber-950/30 text-amber-400/70'
                    : canUpgradeTier
                      ? 'bg-gradient-to-r from-amber-500 to-amber-700 text-stone-950 shadow hover:from-amber-400 hover:to-amber-600 active:scale-[0.98]'
                      : 'cursor-not-allowed border border-stone-700 bg-stone-800/80 text-stone-500'
                }`}
              >
                {!isTierMax && !hasMainHall ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : (
                  <ArrowUpCircle className="h-4 w-4" />
                )}
                {isTierMax ? 'Bậc Tối Đa' : 'Thăng Bậc'}
              </button>
            </div>
          </div>

          {/* Column 2: Rebirth */}
          <div className="flex flex-col justify-between rounded-xl border border-red-700/50 bg-gradient-to-b from-red-950/35 to-stone-900 p-4">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-red-200">
                  <Flame className="h-4 w-4 text-red-400" />
                  Chuyển Sinh Tướng
                </h4>
                <span className="rounded bg-stone-950 px-2 py-0.5 text-xs font-bold text-red-300">
                  CS.{rebirth}/{MAX_REBIRTH_LEVEL}
                </span>
              </div>

              {/* Stars row */}
              <div className="mt-2.5 flex flex-wrap items-center gap-1">
                {Array.from({ length: MAX_REBIRTH_LEVEL }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${
                      idx < rebirth
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-stone-700'
                    }`}
                  />
                ))}
              </div>

              <div className="mt-3 rounded-lg border border-stone-800 bg-stone-950/75 p-3">
                <div className="text-xs text-stone-400">Thuộc tính cộng vĩnh viễn</div>
                <div className="mt-2 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-300">Thống / Dũng / Trí</span>
                    <span className="font-bold text-emerald-300">
                      +{curRebirthBonus.statBonus}
                      {!isRebirthMax && (
                        <span className="text-amber-300">
                          {' '}→ +{nextRebirthBonus.statBonus}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-300">Binh Lực (HP)</span>
                    <span className="font-bold text-emerald-300">
                      +{curRebirthBonus.hpPct}%
                      {!isRebirthMax && (
                        <span className="text-amber-300">
                          {' '}→ +{nextRebirthBonus.hpPct}%
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-stone-400">
                Đột phá giới hạn võ tướng, gia tăng vĩnh viễn cả 3 chỉ số gốc Thống/Dũng/Trí và phần trăm Binh Lực tối đa.
              </p>
            </div>

            <div className="mt-4 border-t border-stone-800 pt-3">
              {!isRebirthMax ? (
                <div className="mb-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Yêu cầu cấp tướng</span>
                    <span className={hasMinLevel ? 'font-semibold text-emerald-300' : 'font-semibold text-red-400'}>
                      Lv.{activeGeneral.level} / Lv.{rebirthCost.minLevel}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Bạc</span>
                    <span className={hasRebirthSilver ? 'font-semibold text-stone-200' : 'font-semibold text-red-400'}>
                      {formatNum(rebirthCost.silver)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Chiến Công</span>
                    <span className={hasRebirthMerit ? 'font-semibold text-stone-200' : 'font-semibold text-red-400'}>
                      {formatNum(rebirthCost.merit)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mb-3 text-center text-xs font-semibold text-amber-300">
                  Đã đạt Thập Chuyển Thần Tướng!
                </div>
              )}

              <button
                type="button"
                disabled={!canRebirth}
                onClick={() => onRebirthGeneral(activeGeneral.generalId)}
                className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                  isRebirthMax
                    ? 'cursor-not-allowed border border-red-700/40 bg-red-950/30 text-red-300/70'
                    : canRebirth
                      ? 'bg-gradient-to-r from-red-600 to-rose-700 text-white shadow hover:from-red-500 hover:to-rose-600 active:scale-[0.98]'
                      : 'cursor-not-allowed border border-stone-700 bg-stone-800/80 text-stone-500'
                }`}
              >
                {!isRebirthMax && !hasMinLevel ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : (
                  <Flame className="h-4 w-4" />
                )}
                {isRebirthMax ? 'Đã Tối Đa' : 'Chuyển Sinh'}
              </button>
            </div>
          </div>

          {/* Column 3: Feast */}
          <div className="flex flex-col justify-between rounded-xl border border-emerald-700/50 bg-gradient-to-b from-emerald-950/30 to-stone-900 p-4">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="flex items-center gap-1.5 text-sm font-bold text-emerald-200">
                  <Wheat className="h-4 w-4 text-emerald-400" />
                  Khao Thưởng Lương Thảo
                </h4>
                <span className="rounded bg-stone-950 px-2 py-0.5 text-xs font-bold text-emerald-300">
                  Lv.{feast}/{MAX_FEAST_LEVEL}
                </span>
              </div>

              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-950">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-amber-400 transition-all"
                  style={{ width: `${Math.round((feast / MAX_FEAST_LEVEL) * 100)}%` }}
                />
              </div>

              <div className="mt-3 rounded-lg border border-stone-800 bg-stone-950/75 p-3">
                <div className="text-xs text-stone-400">Hiệu quả Yến Tiệc</div>
                <div className="mt-2 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-300">Binh Lực cộng thêm</span>
                    <span className="font-bold text-emerald-300">
                      +{formatNum(curFeastBonus.hpFlat)}
                      {!isFeastMax && (
                        <span className="text-amber-300">
                          {' '}→ +{formatNum(nextFeastBonus.hpFlat)}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-300">Toàn Công</span>
                    <span className="font-bold text-emerald-300">
                      +{formatNum(curFeastBonus.allAtkFlat)}
                      {!isFeastMax && (
                        <span className="text-amber-300">
                          {' '}→ +{formatNum(nextFeastBonus.allAtkFlat)}
                        </span>
                      )}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-300">Sĩ Khí khởi đầu</span>
                    <span className="font-bold text-amber-300">
                      +{curFeastBonus.startMorale}
                      {!isFeastMax && nextFeastBonus.startMorale > curFeastBonus.startMorale && (
                        <span className="text-yellow-200">
                          {' '}→ +{nextFeastBonus.startMorale}
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-stone-400">
                Mở yến tiệc khao quân bằng Lương Thảo và Bạc. Mỗi 5 bậc Khao Thưởng tặng thêm <strong className="text-amber-300">+3 Sĩ Khí</strong> ngay khi vào trận!
              </p>
            </div>

            <div className="mt-4 border-t border-stone-800 pt-3">
              {!isFeastMax ? (
                <div className="mb-3 space-y-1.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Lương Thảo</span>
                    <span className={hasFeastFood ? 'font-semibold text-stone-200' : 'font-semibold text-red-400'}>
                      {formatNum(feastCost.food)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-stone-400">Bạc</span>
                    <span className={hasFeastSilver ? 'font-semibold text-stone-200' : 'font-semibold text-red-400'}>
                      {formatNum(feastCost.silver)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mb-3 text-center text-xs font-semibold text-emerald-300">
                  Sĩ khí ba quân đã đạt đỉnh cao!
                </div>
              )}

              <button
                type="button"
                disabled={!canFeast}
                onClick={() => onFeastGeneral(activeGeneral.generalId)}
                className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                  isFeastMax
                    ? 'cursor-not-allowed border border-emerald-700/40 bg-emerald-950/30 text-emerald-300/70'
                    : canFeast
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow hover:from-emerald-500 hover:to-teal-600 active:scale-[0.98]'
                      : 'cursor-not-allowed border border-stone-700 bg-stone-800/80 text-stone-500'
                }`}
              >
                <Wheat className="h-4 w-4" />
                {isFeastMax ? 'Đã Tối Đa' : 'Khao Thưởng'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderConfidantsTab = () => {
    const maxTotal = CONFIDANTS.reduce((sum, c) => sum + c.maxLevel, 0);

    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-2 rounded-xl border border-rose-700/40 bg-gradient-to-r from-rose-950/35 via-stone-900 to-amber-950/25 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-base font-bold text-rose-200">
              <Heart className="h-5 w-5 fill-rose-500/40 text-rose-400" />
              Tri Kỷ Tam Quốc
            </h3>
            <p className="mt-0.5 text-xs text-stone-400">
              Tặng quà nâng cao độ thân mật với 6 vị Tri Kỷ để kích hoạt hào quang buff phần trăm toàn quân.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 self-start rounded-lg border border-rose-600/40 bg-stone-950/70 px-3 py-1.5 text-xs sm:self-auto">
            <span className="text-stone-400">Tổng Thân Mật:</span>
            <strong className="text-sm text-rose-300">
              {totalConfidantLevels} / {maxTotal}
            </strong>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CONFIDANTS.map((c) => {
            const level = save.confidants?.[c.id] ?? 0;
            const isMax = level >= c.maxLevel;
            const curPct = Number((level * c.perLevelPct).toFixed(1));
            const nextPct = Number(((level + 1) * c.perLevelPct).toFixed(1));
            const cost = getConfidantCost(level);
            const hasSilver = save.resources.silver >= cost.silver;
            const hasFood = save.resources.food >= cost.food;
            const canGift = !isMax && hasSilver && hasFood;
            const progress = Math.min(100, Math.round((level / c.maxLevel) * 100));

            return (
              <div
                key={c.id}
                className="flex flex-col justify-between rounded-xl border border-rose-900/50 bg-gradient-to-b from-stone-900 via-stone-900 to-rose-950/25 p-4 shadow-md"
              >
                <div>
                  <div className="flex items-start gap-3">
                    <div className="shrink-0">
                      <GeneralAvatar
                        generalId={c.generalAvatarId}
                        name={c.name}
                        avatarChar={generalDefMap.get(c.generalAvatarId)?.avatarChar ?? '美'}
                        accentColor={generalDefMap.get(c.generalAvatarId)?.accentColor ?? '#e11d48'}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <h4 className="truncate text-sm font-bold text-amber-100">
                          {c.name}
                        </h4>
                        <span className="shrink-0 rounded-md border border-rose-500/40 bg-rose-950/70 px-1.5 py-0.5 text-[11px] font-bold text-rose-200">
                          Lv.{level}/{c.maxLevel}
                        </span>
                      </div>
                      <div className="text-[11px] font-medium text-rose-300/90">
                        {c.title}
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-stone-950">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-stone-400">
                    {c.bio}
                  </p>

                  <div className="mt-3 rounded-lg border border-stone-800 bg-stone-950/75 p-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-stone-400">Buff toàn đội</span>
                      <span className="font-bold text-amber-300">
                        +{curPct}% {c.buffLabel}
                      </span>
                    </div>
                    {!isMax && (
                      <div className="mt-1 flex items-center justify-between text-xs">
                        <span className="text-stone-500">Cấp kế (Lv.{level + 1})</span>
                        <span className="font-semibold text-rose-300">
                          +{nextPct}% {c.buffLabel}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-3 border-t border-stone-800/80 pt-3">
                  {!isMax ? (
                    <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          hasSilver ? 'text-stone-200' : 'text-red-400'
                        }`}
                      >
                        <Coins className="h-3.5 w-3.5 text-amber-400" />
                        {formatNum(cost.silver)} Bạc
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          hasFood ? 'text-stone-200' : 'text-red-400'
                        }`}
                      >
                        <Wheat className="h-3.5 w-3.5 text-emerald-400" />
                        {formatNum(cost.food)} Lương
                      </span>
                    </div>
                  ) : (
                    <div className="mb-2.5 text-center text-xs font-semibold text-rose-300">
                      Tình nghĩa tri kỷ viên mãn!
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!canGift}
                    onClick={() => onGiftConfidant(c.id)}
                    className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all ${
                      isMax
                        ? 'cursor-not-allowed border border-rose-700/40 bg-rose-950/30 text-rose-300/70'
                        : canGift
                          ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow hover:from-rose-500 hover:to-amber-500 active:scale-[0.98]'
                          : 'cursor-not-allowed border border-stone-700 bg-stone-800/80 text-stone-500'
                    }`}
                  >
                    <Heart className="h-3.5 w-3.5" />
                    {isMax ? 'Đã Tối Đa' : 'Tặng Quà'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderReforgeTab = () => {
    return (
      <div className="space-y-4">
        <div className="rounded-xl border border-amber-700/40 bg-gradient-to-r from-stone-900 via-red-950/25 to-stone-900 p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="flex items-center gap-2 text-base font-bold text-amber-200">
                <Hammer className="h-5 w-5 text-amber-400" />
                Lò Đúc & Tẩy Dòng Trang Bị
              </h3>
              <p className="mt-0.5 text-xs text-stone-400">
                Tẩy luyện dòng phụ ngẫu nhiên phẩm chất D → S. Trang bị Vàng/Đỏ mở khóa cùng lúc 2 dòng phụ!
              </p>
            </div>

            <div className="inline-flex self-start rounded-lg border border-stone-700 bg-stone-950/80 p-0.5 text-xs sm:self-auto">
              {(
                [
                  { id: 'all', label: `Tất cả (${save.inventory.length})` },
                  { id: 'equipped', label: 'Đang mặc' },
                  { id: 'high', label: 'Vàng / Đỏ' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReforgeFilter(f.id)}
                  className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                    reforgeFilter === f.id
                      ? 'bg-amber-600/85 text-stone-950'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grade Legend */}
          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-stone-800 pt-2.5 text-[11px]">
            <span className="text-stone-400">Phẩm cấp dòng phụ:</span>
            {(['D', 'C', 'B', 'A', 'S'] as const).map((grade) => (
              <span
                key={grade}
                className={`rounded border px-1.5 py-0.5 font-bold ${GRADE_STYLE[grade].badge}`}
              >
                Hạng {grade}
              </span>
            ))}
          </div>
        </div>

        {filteredInventory.length === 0 ? (
          <div className="rounded-xl border border-stone-800 bg-stone-900/90 p-8 text-center text-sm text-stone-400">
            Không có trang bị phù hợp bộ lọc trong kho đồ.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {filteredInventory.map((item) => {
              const tpl = EQUIPMENTS[item.defId] ?? equipTemplateMap.get(item.defId);
              const quality: Quality = tpl?.quality ?? 'white';
              const qMeta = QUALITY_META[quality];
              const cost = getReforgeCost(quality);
              const hasSilver = save.resources.silver >= cost.silver;
              const hasGold = save.resources.gold >= cost.gold;
              const canReforge = hasSilver && hasGold;
              const ownerId = equippedOwnerMap.get(item.uid);
              const ownerName = ownerId ? generalDefMap.get(ownerId)?.name ?? ownerId : null;
              const substats = item.substats ?? [];

              return (
                <div
                  key={item.uid}
                  className={`flex flex-col justify-between rounded-xl border bg-stone-900/95 p-3.5 shadow-sm ${qMeta.borderClass}`}
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <div className="shrink-0">
                        <ItemIcon
                          defId={item.defId}
                          name={tpl?.name ?? item.defId}
                          borderClass={qMeta.borderClass}
                          sizeClass="w-12 h-12"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h4 className={`truncate text-sm font-bold ${qMeta.textClass}`}>
                            {tpl?.name ?? item.defId}
                          </h4>
                          <span className="rounded bg-stone-800 px-1.5 py-0.5 text-[11px] font-bold text-amber-300">
                            +{item.level}
                          </span>
                          <span
                            className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${qMeta.badgeClass}`}
                          >
                            {qMeta.label}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-stone-400">
                          {ownerName ? (
                            <span className="inline-flex items-center gap-1 text-emerald-300">
                              <ScrollText className="h-3 w-3" />
                              Đang trang bị: <strong>{ownerName}</strong>
                            </span>
                          ) : (
                            <span>Trong kho trang bị</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Substats */}
                    <div className="mt-3 rounded-lg border border-stone-800 bg-stone-950/75 p-2.5">
                      <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-stone-500">
                        Dòng phụ tẩy luyện ({quality === 'gold' || quality === 'red' ? '2 dòng' : '1 dòng'})
                      </div>
                      {substats.length === 0 ? (
                        <div className="py-1 text-xs italic text-stone-500">
                          Chưa tẩy luyện — Nhấn Tẩy Dòng để khai mở thuộc tính phụ.
                        </div>
                      ) : (
                        <div className="space-y-1.5">
                          {substats.map((sub, idx) => {
                            const style = GRADE_STYLE[sub.grade];
                            const suffix = sub.stat === 'startMorale' ? '' : '%';
                            return (
                              <div
                                key={`${sub.stat}-${idx}`}
                                className="flex items-center justify-between gap-2 text-xs"
                              >
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`inline-flex h-5 w-5 items-center justify-center rounded border text-[11px] font-black ${style.badge}`}
                                  >
                                    {sub.grade}
                                  </span>
                                  <span className="text-stone-200">{sub.label}</span>
                                </div>
                                <span className={style.value}>
                                  +{sub.value}
                                  {suffix}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Cost & Action */}
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-800/80 pt-2.5">
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          hasSilver ? 'text-stone-200' : 'text-red-400'
                        }`}
                      >
                        <Coins className="h-3.5 w-3.5 text-amber-400" />
                        {formatNum(cost.silver)} Bạc
                      </span>
                      {cost.gold > 0 && (
                        <span
                          className={`inline-flex items-center gap-1 font-medium ${
                            hasGold ? 'text-amber-300' : 'text-red-400'
                          }`}
                        >
                          <Gem className="h-3.5 w-3.5 text-amber-300" />
                          {formatNum(cost.gold)} Vàng
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!canReforge}
                      onClick={() => onReforgeEquip(item.uid)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all ${
                        canReforge
                          ? 'bg-gradient-to-r from-amber-600 to-red-700 text-white shadow hover:from-amber-500 hover:to-red-600 active:scale-95'
                          : 'cursor-not-allowed border border-stone-700 bg-stone-800/80 text-stone-500'
                      }`}
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      Tẩy Dòng
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="mx-auto w-full max-w-6xl space-y-4 pb-6 text-stone-100">
      {/* Endgame Header & Resource Summary */}
      <div className="rounded-2xl border border-amber-600/40 bg-gradient-to-r from-stone-950 via-red-950/40 to-stone-950 p-4 shadow-xl">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Crown className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-extrabold tracking-wide text-amber-200">
                Bá Nghiệp Thiên Hạ
              </h2>
            </div>
            <p className="mt-0.5 text-xs text-stone-400">
              Tranh bá Lôi Đài, rèn đúc Quân Ấn, đột phá Binh Chủng & Chuyển Sinh, kết giao Tri Kỷ và tẩy luyện thần binh.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="inline-flex items-center gap-1 rounded-lg border border-stone-700/80 bg-stone-900/90 px-2.5 py-1 text-stone-200">
              <Coins className="h-3.5 w-3.5 text-amber-400" />
              {formatNum(save.resources.silver)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-stone-700/80 bg-stone-900/90 px-2.5 py-1 text-amber-300">
              <Gem className="h-3.5 w-3.5 text-amber-300" />
              {formatNum(save.resources.gold)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-stone-700/80 bg-stone-900/90 px-2.5 py-1 text-emerald-300">
              <Wheat className="h-3.5 w-3.5 text-emerald-400" />
              {formatNum(save.resources.food)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-stone-700/80 bg-stone-900/90 px-2.5 py-1 text-red-300">
              <Swords className="h-3.5 w-3.5 text-red-400" />
              {formatNum(save.resources.merit)}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg border border-stone-700/80 bg-stone-900/90 px-2.5 py-1 text-purple-300">
              <Award className="h-3.5 w-3.5 text-purple-400" />
              {formatNum(save.resources.prestige)}
            </span>
          </div>
        </div>

        {/* 5 Sub-Tabs Navigation */}
        <div className="mt-4 grid grid-cols-5 gap-1.5 rounded-xl border border-stone-800 bg-stone-950/90 p-1">
          {SUB_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-bold transition-all sm:flex-row sm:gap-1.5 sm:px-3 sm:text-xs ${
                  isActive
                    ? 'border border-amber-400/60 bg-gradient-to-r from-amber-600/85 to-red-700/90 text-white shadow-md shadow-red-950/50'
                    : 'border border-transparent text-stone-400 hover:bg-stone-900 hover:text-stone-200'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate sm:hidden">{tab.shortLabel}</span>
                <span className="hidden truncate sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Sub-Tab Content */}
      {activeTab === 'arena' && renderArenaTab()}
      {activeTab === 'seals' && renderSealsTab()}
      {activeTab === 'cultivate' && renderCultivateTab()}
      {activeTab === 'confidants' && renderConfidantsTab()}
      {activeTab === 'reforge' && renderReforgeTab()}
    </div>
  );
};

export default EndgameView;
