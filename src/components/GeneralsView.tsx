import React, { useMemo, useState } from 'react';
import {
  ArrowUp,
  Check,
  Flame,
  Hammer,
  Lock,
  Package,
  Shield,
  Sparkles,
  Swords,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  EQUIPMENT_LIST,
  EQUIPMENT_SLOT_LABELS,
  EQUIPMENTS,
  getEquipmentValue,
  QUALITY_META,
} from '../data/equipment';
import { FACTION_META, GENERAL_LIST, GENERALS } from '../data/generals';
import { TROOPS } from '../data/troops';
import {
  computeGeneralStats,
  getAwakenCost,
  getEnhanceCost,
  getEquipmentOwner,
  getEquipmentShopPrice,
  getLevelUpCost,
  isGeneralUnlocked,
} from '../engine/gameLogic';
import { EquipmentSlot, Faction, SaveData, TroopType } from '../types/game';
import { GeneralAvatar } from './GeneralAvatar';
import { ItemIcon } from './ItemIcon';

interface GeneralsViewProps {
  save: SaveData;
  onRecruit: (generalId: string) => void;
  onLevelUp: (generalId: string, times: number) => void;
  onChangeTroop: (generalId: string, troop: TroopType) => void;
  onAwaken: (generalId: string) => void;
  onEquip: (generalId: string, equipUid: string) => void;
  onUnequip: (generalId: string, slot: EquipmentSlot) => void;
  onEnhance: (equipUid: string, times: number) => void;
  onBuyEquip: (defId: string) => void;
}

const SLOTS_ORDER: EquipmentSlot[] = ['weapon', 'armor', 'cloak', 'shield', 'horse', 'book', 'tally'];

type GeneralItem = (typeof GENERAL_LIST)[number];

interface UnlockSourceBadge {
  label: string;
  className: string;
}

function getUnlockSourceBadge(def: GeneralItem, reason?: string): UnlockSourceBadge {
  const raw = def as unknown as Record<string, unknown>;
  const condObj =
    raw.unlockCondition && typeof raw.unlockCondition === 'object'
      ? (raw.unlockCondition as Record<string, unknown>)
      : null;
  const sourceVal =
    typeof raw.unlockSource === 'string'
      ? raw.unlockSource
      : typeof raw.unlockType === 'string'
      ? raw.unlockType
      : typeof raw.source === 'string'
      ? raw.source
      : typeof condObj?.type === 'string'
      ? condObj.type
      : '';
  const src = sourceVal.toLowerCase();

  if (
    src === 'campaign' ||
    src === 'capture' ||
    src === 'stage' ||
    Boolean(raw.captureStageId) ||
    Boolean(raw.unlockStageId) ||
    Boolean(raw.requiredStageId)
  ) {
    return {
      label: '⚔️ Bắt Phó Bản',
      className: 'bg-red-950/70 border-red-600/50 text-red-200',
    };
  }

  if (
    src === 'tower' ||
    Boolean(raw.unlockTowerFloor) ||
    Boolean(raw.requiredTowerFloor) ||
    Boolean(raw.towerFloor)
  ) {
    return {
      label: '🗼 Tháp Thí Luyện',
      className: 'bg-sky-950/70 border-sky-500/50 text-sky-200',
    };
  }

  if (src === 'starter' || src === 'free' || src === 'initial') {
    return {
      label: '⭐ Khởi Đầu',
      className: 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200',
    };
  }

  if (src === 'prestige' || src === 'tavern') {
    return {
      label: '👑 Uy Danh',
      className: 'bg-purple-950/70 border-purple-500/50 text-purple-200',
    };
  }

  const hintText = `${def.unlockHint ?? ''} ${reason ?? ''}`.toLowerCase();
  if (
    hintText.includes('phó bản') ||
    hintText.includes('bắt') ||
    hintText.includes('đánh bại') ||
    hintText.includes('chiến dịch') ||
    hintText.includes('hàng phục')
  ) {
    return {
      label: '⚔️ Bắt Phó Bản',
      className: 'bg-red-950/70 border-red-600/50 text-red-200',
    };
  }

  if (hintText.includes('tháp') || hintText.includes('tầng') || hintText.includes('thí luyện')) {
    return {
      label: '🗼 Tháp Thí Luyện',
      className: 'bg-sky-950/70 border-sky-500/50 text-sky-200',
    };
  }

  if (
    hintText.includes('khởi đầu') ||
    hintText.includes('tân thủ') ||
    hintText.includes('miễn phí') ||
    ((def.recruitCost.prestige ?? 0) === 0 && (def.recruitCost.silver ?? 0) === 0)
  ) {
    return {
      label: '⭐ Khởi Đầu',
      className: 'bg-emerald-950/70 border-emerald-500/50 text-emerald-200',
    };
  }

  return {
    label: '👑 Uy Danh',
    className: 'bg-purple-950/70 border-purple-500/50 text-purple-200',
  };
}

export const GeneralsView: React.FC<GeneralsViewProps> = ({
  save,
  onRecruit,
  onLevelUp,
  onChangeTroop,
  onAwaken,
  onEquip,
  onUnequip,
  onEnhance,
  onBuyEquip,
}) => {
  const [subTab, setSubTab] = useState<'owned' | 'tavern' | 'equipment'>('owned');
  const [modalGeneralId, setModalGeneralId] = useState<string | null>(null);
  const [pickingSlot, setPickingSlot] = useState<EquipmentSlot | null>(null);
  const [factionFilter, setFactionFilter] = useState<'all' | Faction>('all');
  const [equipMode, setEquipMode] = useState<'bag' | 'forge'>('bag');

  const modalGeneral = useMemo(() => {
    if (!modalGeneralId) return null;
    return save.generals.find((g) => g.generalId === modalGeneralId) ?? null;
  }, [save.generals, modalGeneralId]);

  const modalStats = useMemo(() => {
    if (!modalGeneral) return null;
    return computeGeneralStats(save, modalGeneral);
  }, [save, modalGeneral]);

  const deployedSet = useMemo(() => {
    const ids = Object.values(save.formation.slots).filter((id): id is string => typeof id === 'string');
    return new Set(ids);
  }, [save.formation.slots]);

  const ownedSet = useMemo(() => new Set(save.generals.map((g) => g.generalId)), [save.generals]);
  const unlockedSet = useMemo(
    () => new Set(save.unlockedGenerals ?? []),
    [save.unlockedGenerals]
  );

  const availableGenerals = useMemo(() => {
    if (!save.faction) return GENERAL_LIST;
    return GENERAL_LIST.filter((g) => g.faction === save.faction || g.faction === 'neutral');
  }, [save.faction]);

  const filteredTavern = useMemo(() => {
    return availableGenerals.filter((g) => factionFilter === 'all' || g.faction === factionFilter);
  }, [availableGenerals, factionFilter]);

  const factionTabs = useMemo(() => {
    if (!save.faction) return ['all', 'wei', 'shu', 'wu', 'neutral'] as const;
    return ['all', save.faction, 'neutral'] as const;
  }, [save.faction]);

  const maxGenLevel = save.buildings.main_hall * 2;
  const maxEquipLevel = save.buildings.smithy * 2;

  const closeModal = () => {
    setModalGeneralId(null);
    setPickingSlot(null);
  };

  return (
    <div className="space-y-4">
      {/* Top Sub-tabs — Always 1 compact row */}
      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => setSubTab('owned')}
          className={`px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold truncate justify-center flex items-center gap-1 border transition-colors min-w-0 ${
            subTab === 'owned'
              ? 'bg-amber-600/25 border-amber-500 text-amber-200'
              : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
          }`}
        >
          <Users className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Quân Doanh ({save.generals.length})</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setSubTab('tavern');
            closeModal();
          }}
          className={`px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold truncate justify-center flex items-center gap-1 border transition-colors min-w-0 ${
            subTab === 'tavern'
              ? 'bg-red-700/30 border-red-500 text-red-200'
              : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
          }`}
        >
          <UserPlus className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            Quán Rượu ({save.generals.length}/{availableGenerals.length})
          </span>
        </button>
        <button
          type="button"
          onClick={() => {
            setSubTab('equipment');
            closeModal();
          }}
          className={`px-2 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold truncate justify-center flex items-center gap-1 border transition-colors min-w-0 ${
            subTab === 'equipment'
              ? 'bg-orange-600/25 border-orange-500 text-orange-200'
              : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
          }`}
        >
          <Hammer className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">Kho & Lò Rèn ({save.inventory.length})</span>
        </button>
      </div>

      {/* ================= TAB 1: OWNED GENERALS (COMPACT GRID + MODAL) ================= */}
      {subTab === 'owned' && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-0.5">
            <div className="text-xs text-stone-400 font-semibold uppercase tracking-wider">
              Danh Sách Võ Tướng ({save.generals.length})
            </div>
            <div className="text-[11px] text-stone-500">Bấm vào tướng để xem & trang bị</div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {save.generals.map((g) => {
              const def = GENERALS[g.generalId];
              const qm = QUALITY_META[g.quality];
              const stats = computeGeneralStats(save, g);
              const isDeployed = deployedSet.has(g.generalId);

              return (
                <button
                  key={g.generalId}
                  type="button"
                  onClick={() => {
                    setModalGeneralId(g.generalId);
                    setPickingSlot(null);
                  }}
                  className="text-left p-2.5 rounded-xl border bg-stone-900/85 border-stone-800 hover:border-amber-500/60 hover:bg-stone-900 active:scale-[0.99] transition-all flex flex-col gap-2"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <GeneralAvatar
                      generalId={def.id}
                      name={def.name}
                      avatarChar={def.avatarChar}
                      accentColor={def.accentColor}
                      borderClass={qm.borderClass}
                      sizeClass="w-11 h-11 shrink-0"
                      textClass="text-xl"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1">
                        <span className={`font-bold text-xs sm:text-sm truncate ${qm.textClass}`}>
                          {def.name}
                        </span>
                        {g.awakened && (
                          <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                        <span className="text-[11px] text-stone-300 font-semibold">Lv.{g.level}</span>
                        {isDeployed && (
                          <span className="text-[10px] leading-tight px-1.5 py-0.5 rounded bg-emerald-900/70 text-emerald-200 border border-emerald-600/50 shrink-0">
                            Ra trận
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-1.5 pt-1.5 border-t border-stone-800/80 text-[11px]">
                    <span className="text-stone-400 truncate">{TROOPS[g.troopType].name}</span>
                    <span className="text-amber-300 font-semibold shrink-0">
                      LC {stats.power.toLocaleString('vi-VN')}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* General Detail Popup Modal / Bottom Sheet */}
          {modalGeneral && modalStats && (() => {
            const def = GENERALS[modalGeneral.generalId];
            const qm = QUALITY_META[modalGeneral.quality];
            const fm = FACTION_META[def.faction];
            const lvlCost = getLevelUpCost(modalGeneral.level);
            const awakenCost = getAwakenCost(modalGeneral);
            const activeSkill = modalGeneral.awakened ? def.awakenedSkill : def.baseSkill;

            return (
              <div
                onClick={closeModal}
                className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[90vh] overflow-y-auto w-full max-w-2xl rounded-t-2xl sm:rounded-2xl bg-stone-900 border border-amber-600/50 p-4 space-y-4"
                >
                  {/* Sticky Popup Header with Close Button */}
                  <div className="sticky top-0 z-20 -mx-4 -mt-4 px-4 py-2.5 bg-stone-900/95 backdrop-blur border-b border-stone-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className={`font-serif font-bold text-base truncate ${qm.textClass}`}>
                        {def.name}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-semibold shrink-0 ${qm.badgeClass}`}>
                        Phẩm {qm.label}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold shrink-0 ${fm.badgeClass}`}>
                        {fm.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={closeModal}
                      aria-label="Đóng"
                      className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white border border-stone-700 shrink-0 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Hero Header + Stats */}
                  <div className="panel-ancient rounded-xl p-3.5 sm:p-4 space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3.5">
                        <GeneralAvatar
                          generalId={def.id}
                          name={def.name}
                          avatarChar={def.avatarChar}
                          accentColor={def.accentColor}
                          borderClass={qm.borderClass}
                          sizeClass="w-16 h-16 shrink-0"
                          textClass="text-3xl"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <h3 className={`text-lg sm:text-xl font-serif font-bold ${qm.textClass}`}>
                              {def.name}
                            </h3>
                            <span className={`text-[11px] px-2 py-0.5 rounded border font-semibold ${fm.badgeClass}`}>
                              {fm.fullName}
                            </span>
                            <span className={`text-[11px] px-2 py-0.5 rounded font-semibold ${qm.badgeClass}`}>
                              Phẩm {qm.label}
                            </span>
                            {modalGeneral.awakened && (
                              <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/20 border border-amber-400 text-amber-200 font-bold flex items-center gap-1">
                                <Sparkles className="w-3 h-3" /> Đã Đốn Ngộ
                              </span>
                            )}
                          </div>
                          <p className="text-xs text-stone-400 mt-0.5">{def.title} — {def.bio}</p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs">
                            <span className="text-stone-300">
                              Cấp: <strong className="text-amber-300">{modalGeneral.level}/{maxGenLevel}</strong>
                            </span>
                            <span className="text-stone-300">
                              Thống <strong className="text-red-300">{def.leadership}</strong> • Dũng{' '}
                              <strong className="text-orange-300">{def.valor}</strong> • Trí{' '}
                              <strong className="text-sky-300">{def.intellect}</strong>
                            </span>
                            <span className="text-amber-300 font-bold">
                              Lực Chiến: {modalStats.power.toLocaleString('vi-VN')}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Level Up Buttons */}
                      <div className="grid grid-cols-2 sm:grid-cols-1 gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={modalGeneral.level >= maxGenLevel || save.resources.merit < lvlCost}
                          onClick={() => onLevelUp(modalGeneral.generalId, 1)}
                          className="btn-gold px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1"
                        >
                          <ArrowUp className="w-3.5 h-3.5" /> +1 Cấp ({lvlCost.toLocaleString('vi-VN')} CC)
                        </button>
                        <button
                          type="button"
                          disabled={modalGeneral.level >= maxGenLevel || save.resources.merit < lvlCost}
                          onClick={() => onLevelUp(modalGeneral.generalId, 5)}
                          className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-stone-800 hover:bg-stone-700 disabled:opacity-40 border border-amber-600/40 text-amber-200"
                        >
                          Luyện nhanh +5 Cấp
                        </button>
                      </div>
                    </div>

                    {/* 4 Computed Combat Stats Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      <div className="p-2 rounded-lg bg-stone-950/70 border border-stone-800">
                        <div className="text-stone-400">Binh Lực (HP)</div>
                        <div className="font-bold text-emerald-300 text-sm">
                          {modalStats.maxHp.toLocaleString('vi-VN')}
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-stone-950/70 border border-stone-800">
                        <div className="text-stone-400">Vật Công / Thủ</div>
                        <div className="font-bold text-stone-100 text-sm">
                          {modalStats.physAtk} / <span className="text-stone-400">{modalStats.physDef}</span>
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-stone-950/70 border border-stone-800">
                        <div className="text-stone-400">Chiến Công / Thủ</div>
                        <div className="font-bold text-orange-300 text-sm">
                          {modalStats.tacticsAtk} / <span className="text-stone-400">{modalStats.tacticsDef}</span>
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-stone-950/70 border border-stone-800">
                        <div className="text-stone-400">Mưu Công / Thủ</div>
                        <div className="font-bold text-sky-300 text-sm">
                          {modalStats.stratAtk} / <span className="text-stone-400">{modalStats.stratDef}</span>
                        </div>
                      </div>
                    </div>

                    {/* Skill & Đốn Ngộ */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-lg bg-stone-950/80 border border-amber-600/35">
                        <div className="text-[11px] text-amber-400 font-semibold uppercase">
                          Kỹ Năng Hiện Tại (100 Sĩ Khí)
                        </div>
                        <div className="font-bold text-amber-200 text-sm mt-0.5">{activeSkill.name}</div>
                        <p className="text-xs text-stone-300 mt-1 leading-relaxed">{activeSkill.description}</p>
                      </div>

                      <div className="p-3 rounded-lg bg-stone-950/80 border border-purple-500/35 flex flex-col justify-between gap-2">
                        <div>
                          <div className="text-[11px] text-purple-300 font-semibold uppercase flex items-center gap-1">
                            <Flame className="w-3.5 h-3.5" /> Đốn Ngộ Thăng Phẩm
                          </div>
                          <div className="font-bold text-purple-200 text-sm mt-0.5">
                            {def.awakenedSkill.name}
                          </div>
                          <p className="text-xs text-stone-400 mt-1">{def.awakenedSkill.description}</p>
                        </div>
                        {modalGeneral.awakened ? (
                          <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                            <Check className="w-4 h-4" /> Đã thức tỉnh sức mạnh Đốn Ngộ (+20% toàn chỉ số)
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={
                              modalGeneral.level < awakenCost.minLevel ||
                              save.resources.silver < awakenCost.silver ||
                              save.resources.merit < awakenCost.merit
                            }
                            onClick={() => onAwaken(modalGeneral.generalId)}
                            className="w-full py-1.5 px-3 rounded-lg text-xs font-bold bg-purple-700 hover:bg-purple-600 disabled:opacity-40 text-white"
                          >
                            Đốn Ngộ (Lv.{awakenCost.minLevel}+ | {awakenCost.silver.toLocaleString('vi-VN')} Bạc &{' '}
                            {awakenCost.merit.toLocaleString('vi-VN')} CC)
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Troop Switcher */}
                    <div>
                      <div className="text-xs font-semibold text-stone-300 mb-2 flex items-center gap-1.5">
                        <Shield className="w-4 h-4 text-amber-400" /> Binh Chủng (Chuyển binh chủng: 200 Bạc)
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        {def.availableTroops.map((tId) => {
                          const t = TROOPS[tId];
                          const isCur = modalGeneral.troopType === tId;
                          return (
                            <button
                              key={tId}
                              type="button"
                              onClick={() => onChangeTroop(modalGeneral.generalId, tId)}
                              className={`text-left p-2.5 rounded-lg border text-xs transition-all ${
                                isCur
                                  ? 'bg-amber-900/35 border-amber-400 text-amber-100'
                                  : 'bg-stone-900/70 border-stone-800 text-stone-300 hover:border-stone-600'
                              }`}
                            >
                              <div className="flex items-center justify-between font-bold">
                                <span>{t.name}</span>
                                {isCur && <span className="text-[10px] text-amber-300">Đang dùng</span>}
                              </div>
                              <p className="text-[11px] text-stone-400 mt-1 line-clamp-2">{t.description}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* 7 Equipment Slots */}
                  <div className="panel-ancient rounded-xl p-3.5 sm:p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-bold text-amber-200 text-sm flex items-center gap-1.5">
                        <Swords className="w-4 h-4 text-amber-400 shrink-0" /> 7 Ô Trang Bị
                      </h4>
                      <span className="text-[11px] text-stone-400">Giới hạn cường hóa: +{maxEquipLevel}</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {SLOTS_ORDER.map((slot) => {
                        const uid = modalGeneral.equipment[slot];
                        const item = uid ? save.inventory.find((i) => i.uid === uid) : undefined;
                        const eqDef = item ? EQUIPMENTS[item.defId] : undefined;
                        const eqQual = eqDef ? QUALITY_META[eqDef.quality] : undefined;
                        const isOpen = pickingSlot === slot;

                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setPickingSlot(isOpen ? null : slot)}
                            className={`p-2 rounded-lg border text-left transition-all flex flex-col justify-between min-h-[82px] ${
                              isOpen
                                ? 'ring-2 ring-amber-400 border-amber-400 bg-amber-950/40'
                                : eqQual
                                ? `${eqQual.borderClass} ${eqQual.bgClass}`
                                : 'border-dashed border-stone-700 bg-stone-950/50 hover:border-stone-500'
                            }`}
                          >
                            <div className="text-[10px] uppercase tracking-wide text-stone-400 font-semibold">
                              {EQUIPMENT_SLOT_LABELS[slot]}
                            </div>
                            {item && eqDef && eqQual ? (
                              <div className="mt-1 flex flex-col items-start gap-1">
                                <div className="flex items-center gap-1.5 w-full">
                                  <ItemIcon
                                    defId={eqDef.id}
                                    name={eqDef.name}
                                    borderClass={eqQual.borderClass}
                                    sizeClass="w-8 h-8"
                                  />
                                  <div className={`text-[11px] font-bold leading-tight line-clamp-2 ${eqQual.textClass}`}>
                                    {eqDef.name}
                                  </div>
                                </div>
                                <div className="text-[10px] text-amber-300 font-semibold">
                                  +{item.level} • {getEquipmentValue(item.defId, item.level)}
                                </div>
                              </div>
                            ) : (
                              <div className="text-[11px] text-stone-500 mt-2">+ Gắn đồ</div>
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Inline Equipment Slot Picker */}
                    {pickingSlot && (
                      <div className="p-3 rounded-lg bg-stone-950/90 border border-amber-500/40 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-amber-200">
                            Chọn trang bị cho ô [{EQUIPMENT_SLOT_LABELS[pickingSlot]}]
                          </span>
                          <div className="flex items-center gap-2 shrink-0">
                            {modalGeneral.equipment[pickingSlot] && (
                              <button
                                type="button"
                                onClick={() => onUnequip(modalGeneral.generalId, pickingSlot)}
                                className="text-xs px-2 py-1 rounded bg-red-950/80 border border-red-600/50 text-red-200 hover:bg-red-900"
                              >
                                Tháo ra
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => setPickingSlot(null)}
                              className="p-1 text-stone-400 hover:text-stone-100"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {(() => {
                          const candidates = save.inventory.filter(
                            (i) => EQUIPMENTS[i.defId]?.slot === pickingSlot
                          );
                          if (candidates.length === 0) {
                            return (
                              <p className="text-xs text-stone-400">
                                Chưa có trang bị loại {EQUIPMENT_SLOT_LABELS[pickingSlot]} trong kho. Hãy đánh phó bản hoặc vào tab "Kho & Lò Rèn" để rèn!
                              </p>
                            );
                          }
                          return (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-56 overflow-y-auto">
                              {candidates.map((item) => {
                                const eqDef = EQUIPMENTS[item.defId];
                                const eqQual = QUALITY_META[eqDef.quality];
                                const ownerId = getEquipmentOwner(save, item.uid);
                                const isEquippedHere = ownerId === modalGeneral.generalId;
                                const enhCost = getEnhanceCost(item);

                                return (
                                  <div
                                    key={item.uid}
                                    className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 ${eqQual.borderClass} ${eqQual.bgClass}`}
                                  >
                                    <div className="min-w-0">
                                      <div className={`text-xs font-bold truncate ${eqQual.textClass}`}>
                                        {eqDef.name} <span className="text-amber-300">+{item.level}</span>
                                      </div>
                                      <div className="text-[11px] text-stone-300">
                                        +{getEquipmentValue(item.defId, item.level)} {eqDef.statLabel}
                                      </div>
                                      {ownerId && (
                                        <div className="text-[10px] text-stone-400">
                                          {isEquippedHere ? 'Đang đeo bởi tướng này' : `Đang đeo: ${GENERALS[ownerId]?.name}`}
                                        </div>
                                      )}
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      <button
                                        type="button"
                                        disabled={item.level >= maxEquipLevel || save.resources.silver < enhCost}
                                        onClick={() => onEnhance(item.uid, 1)}
                                        className="px-2 py-1 rounded text-[11px] font-semibold bg-amber-700 hover:bg-amber-600 disabled:opacity-40 text-white"
                                        title={`Cường hóa tốn ${enhCost} Bạc`}
                                      >
                                        +1 ({enhCost})
                                      </button>
                                      {!isEquippedHere && (
                                        <button
                                          type="button"
                                          onClick={() => onEquip(modalGeneral.generalId, item.uid)}
                                          className="px-2.5 py-1 rounded text-[11px] font-bold bg-emerald-700 hover:bg-emerald-600 text-white"
                                        >
                                          Gắn
                                        </button>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          );
                        })()}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* ================= TAB 2: TAVERN (RECRUIT) ================= */}
      {subTab === 'tavern' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {factionTabs.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFactionFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    factionFilter === f
                      ? 'bg-amber-600/30 border-amber-400 text-amber-200'
                      : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {f === 'all' ? `Tất Cả (${availableGenerals.length})` : FACTION_META[f].fullName}
                </button>
              ))}
            </div>
            <div className="text-xs text-stone-400">
              Uy Danh: <strong className="text-purple-300">{save.resources.prestige.toLocaleString('vi-VN')}</strong> • Bạc:{' '}
              <strong className="text-amber-300">{save.resources.silver.toLocaleString('vi-VN')}</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {filteredTavern.map((def) => {
              const qm = QUALITY_META[def.baseQuality];
              const fm = FACTION_META[def.faction];
              const isOwned = ownedSet.has(def.id);
              const unlockState = isGeneralUnlocked(save, def);
              const isLocked = !isOwned && !unlockState.unlocked;
              const isCaptured = unlockedSet.has(def.id);
              const sourceBadge = getUnlockSourceBadge(def, unlockState.reason);
              const needPrestige = def.recruitCost.prestige ?? 0;
              const needSilver = def.recruitCost.silver ?? 0;
              const canRecruit =
                !isOwned &&
                unlockState.unlocked &&
                save.resources.prestige >= needPrestige &&
                save.resources.silver >= needSilver;

              return (
                <div
                  key={def.id}
                  className={`panel-ancient rounded-xl p-3.5 flex flex-col justify-between gap-3 ${
                    isOwned ? 'opacity-80' : isLocked ? 'border-stone-700/80' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <GeneralAvatar
                        generalId={def.id}
                        name={def.name}
                        avatarChar={def.avatarChar}
                        accentColor={def.accentColor}
                        borderClass={qm.borderClass}
                        sizeClass="w-12 h-12"
                        textClass="text-2xl"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h3 className={`font-bold text-base ${qm.textClass}`}>{def.name}</h3>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${fm.badgeClass}`}>
                            {fm.name}
                          </span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded ${qm.badgeClass}`}>
                            {qm.label}
                          </span>
                        </div>
                        <div className="text-[11px] text-stone-400">
                          {TROOPS[def.defaultTroop].name} • Thống {def.leadership} / Dũng {def.valor} / Trí {def.intellect}
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 mt-1">
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded border font-semibold ${sourceBadge.className}`}
                          >
                            {sourceBadge.label}
                          </span>
                          {unlockState.unlocked && isCaptured && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded border font-semibold bg-emerald-900/70 border-emerald-500/60 text-emerald-200">
                              Đã Hàng Phục!
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 p-2 rounded-lg bg-stone-950/75 border border-stone-800 text-xs">
                      <div className="text-amber-300 font-semibold">{def.baseSkill.name}</div>
                      <div className="text-stone-400 text-[11px] mt-0.5">{def.baseSkill.description}</div>
                    </div>

                    {isLocked && (
                      <div className="mt-2 p-2 rounded-lg bg-red-950/45 border border-red-700/50 text-red-200 text-[11px] flex items-start gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5" />
                        <span className="leading-snug">
                          {unlockState.reason ?? def.unlockHint ?? 'Chưa đủ điều kiện mở khóa tướng này.'}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="pt-2 border-t border-stone-800/80 flex items-center justify-between gap-2">
                    {isOwned ? (
                      <span className="text-xs text-emerald-400 font-semibold flex items-center gap-1">
                        <Check className="w-4 h-4" /> Đã chiêu mộ
                      </span>
                    ) : (
                      <>
                        <div className="text-[11px] space-y-0.5">
                          <div className={save.resources.prestige >= needPrestige ? 'text-purple-300' : 'text-red-400'}>
                            Uy Danh: {needPrestige.toLocaleString('vi-VN')}
                          </div>
                          <div className={save.resources.silver >= needSilver ? 'text-amber-300' : 'text-red-400'}>
                            Bạc: {needSilver.toLocaleString('vi-VN')}
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={!canRecruit}
                          onClick={() => onRecruit(def.id)}
                          className={
                            isLocked
                              ? 'px-3 py-1.5 rounded-lg text-xs font-bold bg-stone-800 border border-stone-700 text-stone-400 cursor-not-allowed flex items-center gap-1 shrink-0'
                              : 'btn-gold px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0'
                          }
                        >
                          {isLocked ? (
                            <>
                              <Lock className="w-3.5 h-3.5" /> Chưa Mở Khóa
                            </>
                          ) : (
                            'Chiêu Mộ'
                          )}
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================= TAB 3: EQUIPMENT BAG & FORGE ================= */}
      {subTab === 'equipment' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setEquipMode('bag')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                  equipMode === 'bag'
                    ? 'bg-amber-600/30 border-amber-400 text-amber-200'
                    : 'bg-stone-900 border-stone-800 text-stone-400'
                }`}
              >
                <Package className="w-3.5 h-3.5" /> Kho Trang Bị ({save.inventory.length})
              </button>
              <button
                type="button"
                onClick={() => setEquipMode('forge')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border ${
                  equipMode === 'forge'
                    ? 'bg-orange-600/30 border-orange-400 text-orange-200'
                    : 'bg-stone-900 border-stone-800 text-stone-400'
                }`}
              >
                <Hammer className="w-3.5 h-3.5" /> Lò Rèn Chế Tạo ({EQUIPMENT_LIST.length})
              </button>
            </div>
            <span className="text-xs text-stone-400">
              Lò Rèn Lv.{save.buildings.smithy} — Tối đa cường hóa <strong className="text-amber-300">+{maxEquipLevel}</strong>
            </span>
          </div>

          {equipMode === 'bag' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {save.inventory.map((item) => {
                const def = EQUIPMENTS[item.defId];
                if (!def) return null;
                const qm = QUALITY_META[def.quality];
                const ownerId = getEquipmentOwner(save, item.uid);
                const cost = getEnhanceCost(item);

                return (
                  <div
                    key={item.uid}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 ${qm.borderClass} ${qm.bgClass}`}
                  >
                    <div className="flex items-start gap-3">
                      <ItemIcon
                        defId={def.id}
                        name={def.name}
                        borderClass={qm.borderClass}
                        sizeClass="w-12 h-12"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-bold text-sm truncate ${qm.textClass}`}>
                            {def.name} <span className="text-amber-300">+{item.level}</span>
                          </span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-semibold shrink-0 ${qm.badgeClass}`}>
                            {EQUIPMENT_SLOT_LABELS[def.slot]} • {qm.label}
                          </span>
                        </div>
                        <div className="text-xs text-emerald-300 font-semibold mt-1">
                          +{getEquipmentValue(item.defId, item.level)} {def.statLabel}
                        </div>
                        <div className="text-[11px] text-stone-400 mt-0.5">
                          {ownerId ? `Đang trang bị cho: ${GENERALS[ownerId]?.name}` : 'Chưa có tướng sử dụng'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-800/70">
                      <span className="text-[11px] text-amber-300">
                        {item.level >= maxEquipLevel
                          ? 'Đạt giới hạn Lò Rèn'
                          : `Cường hóa: ${cost.toLocaleString('vi-VN')} Bạc`}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          disabled={item.level >= maxEquipLevel || save.resources.silver < cost}
                          onClick={() => onEnhance(item.uid, 1)}
                          className="btn-gold px-2.5 py-1 rounded text-xs font-bold"
                        >
                          +1
                        </button>
                        <button
                          type="button"
                          disabled={item.level >= maxEquipLevel || save.resources.silver < cost}
                          onClick={() => onEnhance(item.uid, 5)}
                          className="px-2.5 py-1 rounded text-xs font-bold bg-stone-800 hover:bg-stone-700 disabled:opacity-40 text-amber-200 border border-amber-500/40"
                        >
                          +5
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
              {EQUIPMENT_LIST.map((def) => {
                const qm = QUALITY_META[def.quality];
                const price = getEquipmentShopPrice(def.id);
                const canAfford = save.resources.silver >= price;
                return (
                  <div
                    key={def.id}
                    className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 ${qm.borderClass} ${qm.bgClass}`}
                  >
                    <div className="flex items-start gap-3">
                      <ItemIcon
                        defId={def.id}
                        name={def.name}
                        borderClass={qm.borderClass}
                        sizeClass="w-12 h-12"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`font-bold text-sm truncate ${qm.textClass}`}>{def.name}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded font-semibold shrink-0 ${qm.badgeClass}`}>
                            {EQUIPMENT_SLOT_LABELS[def.slot]} • {qm.label}
                          </span>
                        </div>
                        <div className="text-xs text-emerald-300 font-semibold mt-1">
                          Khởi điểm: +{def.baseValue} {def.statLabel} (+{def.growthPerLevel}/cấp)
                        </div>
                        <p className="text-[11px] text-stone-400 mt-1">{def.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-stone-800/70">
                      <span className={`text-xs font-semibold ${canAfford ? 'text-amber-300' : 'text-red-400'}`}>
                        {price.toLocaleString('vi-VN')} Bạc
                      </span>
                      <button
                        type="button"
                        disabled={!canAfford}
                        onClick={() => onBuyEquip(def.id)}
                        className="btn-gold px-3 py-1 rounded-lg text-xs font-bold"
                      >
                        Rèn Ngay
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
