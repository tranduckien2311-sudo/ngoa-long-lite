import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FastForward,
  Pause,
  Play,
  RotateCcw,
  Shield,
  SkipForward,
  Sparkles,
  Star,
  Swords,
  Trophy,
  X,
} from 'lucide-react';
import { QUALITY_META } from '../data/equipment';
import { TROOPS } from '../data/troops';
import { BattleRewardSummary } from '../engine/gameLogic';
import { BattleEvent, BattleResult, BattleUnit, StageDef } from '../types/game';
import { BattleCanvas } from './BattleCanvas';
import { scaleMs, sideGlow } from './battleCutin';
import { GeneralAvatar } from './GeneralAvatar';

interface BattleViewProps {
  stage: StageDef;
  result: BattleResult;
  rewardSummary: BattleRewardSummary | null;
  onClose: () => void;
  onRematch: () => void;
  onNextStage?: () => void;
  hasNextStage?: boolean;
}

interface LiveUnitState {
  hp: number;
  maxHp: number;
  morale: number;
  alive: boolean;
}

interface FloatingPopup {
  id: number;
  text: string;
  colorClass: string;
}

// PC Layout (Horizontal): Player LEFT (front right), Enemy RIGHT (front left)
const PC_PLAYER_SLOTS = [2, 1, 0, 5, 4, 3, 8, 7, 6];
const PC_ENEMY_SLOTS = [0, 1, 2, 3, 4, 5, 6, 7, 8];

// Mobile Layout (Vertical): Enemy TOP (front bottom), Player BOTTOM (front top)
const MOBILE_ENEMY_SLOTS = [2, 5, 8, 1, 4, 7, 0, 3, 6];
const MOBILE_PLAYER_SLOTS = [0, 3, 6, 1, 4, 7, 2, 5, 8];

export const BattleView: React.FC<BattleViewProps> = ({
  stage,
  result,
  rewardSummary,
  onClose,
  onRematch,
  onNextStage,
  hasNextStage,
}) => {
  const [speed, setSpeed] = useState<1 | 2 | 4>(2);
  const [viewMode, setViewMode] = useState<'canvas' | 'cards'>('cards');
  const [latestEvent, setLatestEvent] = useState<BattleEvent | null>(null);
  const [paused, setPaused] = useState(false);
  const [eventIdx, setEventIdx] = useState(0);
  const [finished, setFinished] = useState(false);

  const [unitStates, setUnitStates] = useState<Record<string, LiveUnitState>>(() => {
    const map: Record<string, LiveUnitState> = {};
    [...result.initialPlayerUnits, ...result.initialEnemyUnits].forEach((u) => {
      map[u.uid] = { hp: u.maxHp, maxHp: u.maxHp, morale: u.morale, alive: true };
    });
    return map;
  });

  const [activeActorUid, setActiveActorUid] = useState<string | null>(null);
  const [hitUids, setHitUids] = useState<Record<string, boolean>>({});
  const [popups, setPopups] = useState<Record<string, FloatingPopup[]>>({});
  const [skillBanner, setSkillBanner] = useState<{
    id: number;
    actorGeneralId: string;
    actorAvatarChar: string;
    actorAccentColor: string;
    actorName: string;
    skillName: string;
    side: 'player' | 'enemy';
  } | null>(null);
  const [currentRound, setCurrentRound] = useState(1);
  const [logs, setLogs] = useState<BattleEvent[]>([]);

  const popupIdRef = useRef(1);
  const logContainerRef = useRef<HTMLDivElement | null>(null);

  const playerUnitBySlot = useMemo(() => {
    const m = new Map<number, BattleUnit>();
    result.initialPlayerUnits.forEach((u) => m.set(u.slot, u));
    return m;
  }, [result.initialPlayerUnits]);

  const enemyUnitBySlot = useMemo(() => {
    const m = new Map<number, BattleUnit>();
    result.initialEnemyUnits.forEach((u) => m.set(u.slot, u));
    return m;
  }, [result.initialEnemyUnits]);

  // Auto-scroll battle log
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs.length]);

  // Playback loop
  useEffect(() => {
    if (paused || finished) return;
    if (eventIdx >= result.events.length) {
      setFinished(true);
      setActiveActorUid(null);
      setSkillBanner(null);
      return;
    }

    const ev = result.events[eventIdx];
    const baseDelay =
      ev.type === 'round_start'
        ? 380
        : ev.isSkill
        ? 1100
        : ev.type === 'battle_end'
        ? 500
        : 780;
    const delay = Math.max(120, Math.round(baseDelay / speed));

    const timer = window.setTimeout(() => {
      applyEvent(ev);
      setEventIdx((prev) => prev + 1);
    }, delay);

    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventIdx, paused, finished, speed, result]);

  const applyEvent = (ev: BattleEvent) => {
    setLatestEvent(ev);
    setCurrentRound(ev.round);
    setLogs((prev) => [...prev, ev]);

    if (ev.type === 'battle_end') {
      setActiveActorUid(null);
      setSkillBanner(null);
      setFinished(true);
      return;
    }

    if (ev.type === 'round_start') {
      setActiveActorUid(null);
      setSkillBanner(null);
      return;
    }

    setActiveActorUid(ev.actorUid ?? null);

    if (ev.isSkill && ev.actorName && ev.actionName && ev.actorSide) {
      const actorObj = [...result.initialPlayerUnits, ...result.initialEnemyUnits].find(
        (u) => u.uid === ev.actorUid
      );
      setSkillBanner({
        id: ev.id,
        actorGeneralId: actorObj?.generalId ?? '',
        actorAvatarChar: actorObj?.avatarChar ?? '將',
        actorAccentColor: actorObj?.accentColor ?? '#f59e0b',
        actorName: ev.actorName,
        skillName: ev.actionName,
        side: ev.actorSide,
      });
    } else {
      setSkillBanner(null);
    }

    const nextHits: Record<string, boolean> = {};
    const nextPopups: Record<string, FloatingPopup[]> = {};

    setUnitStates((prev) => {
      const next = { ...prev };
      if (ev.actorUid && typeof ev.actorNewMorale === 'number' && next[ev.actorUid]) {
        next[ev.actorUid] = { ...next[ev.actorUid], morale: ev.actorNewMorale };
      }

      for (const eff of ev.effects) {
        next[eff.targetUid] = {
          hp: eff.newHp,
          maxHp: eff.maxHp,
          morale: eff.newMorale,
          alive: eff.newHp > 0,
        };

        const list: FloatingPopup[] = [];
        if (eff.damage && eff.damage > 0) {
          nextHits[eff.targetUid] = true;
          list.push({
            id: popupIdRef.current++,
            text: `${eff.isCrit ? 'BẠO! ' : ''}-${eff.damage.toLocaleString('vi-VN')}`,
            colorClass: eff.isCrit ? 'text-yellow-300 text-sm font-black' : 'text-red-400 text-xs font-extrabold',
          });
        }
        if (eff.heal && eff.heal > 0) {
          list.push({
            id: popupIdRef.current++,
            text: `+${eff.heal.toLocaleString('vi-VN')}`,
            colorClass: 'text-emerald-300 text-xs font-extrabold',
          });
        }
        if (eff.moraleDelta && eff.moraleDelta !== 0 && !eff.damage) {
          list.push({
            id: popupIdRef.current++,
            text: `${eff.moraleDelta > 0 ? '+' : ''}${eff.moraleDelta} SK`,
            colorClass: eff.moraleDelta > 0 ? 'text-amber-300 text-[11px] font-bold' : 'text-purple-300 text-[11px] font-bold',
          });
        }
        if (eff.statusApplied) {
          list.push({
            id: popupIdRef.current++,
            text: eff.statusApplied,
            colorClass: 'text-sky-300 text-[10px] font-bold',
          });
        }
        if (list.length > 0) {
          nextPopups[eff.targetUid] = list;
        }
      }
      return next;
    });

    setHitUids(nextHits);
    setPopups(nextPopups);
  };

  const handleSkip = () => {
    const finalMap: Record<string, LiveUnitState> = {};
    [...result.finalPlayerUnits, ...result.finalEnemyUnits].forEach((u) => {
      finalMap[u.uid] = { hp: u.hp, maxHp: u.maxHp, morale: u.morale, alive: u.alive };
    });
    setUnitStates(finalMap);
    setCurrentRound(result.rounds);
    setLogs(result.events);
    setActiveActorUid(null);
    setSkillBanner(null);
    setHitUids({});
    setPopups({});
    setEventIdx(result.events.length);
    setFinished(true);
  };

  const handleReplay = () => {
    const initMap: Record<string, LiveUnitState> = {};
    [...result.initialPlayerUnits, ...result.initialEnemyUnits].forEach((u) => {
      initMap[u.uid] = { hp: u.maxHp, maxHp: u.maxHp, morale: u.morale, alive: true };
    });
    setUnitStates(initMap);
    setEventIdx(0);
    setCurrentRound(1);
    setLogs([]);
    setActiveActorUid(null);
    setSkillBanner(null);
    setHitUids({});
    setPopups({});
    setPaused(false);
    setFinished(false);
  };

  const cycleSpeed = () => {
    setSpeed((s) => (s === 1 ? 2 : s === 2 ? 4 : 1));
  };

  const renderUnitTile = (unit: BattleUnit | undefined, compact: boolean) => {
    if (!unit) {
      return (
        <div
          className={`${
            compact ? 'min-h-[96px]' : 'min-h-[122px]'
          } rounded-xl bg-stone-950/35 border border-stone-900/80 flex items-center justify-center text-stone-800 text-xs select-none`}
        >
          ·
        </div>
      );
    }

    const live = unitStates[unit.uid] ?? {
      hp: unit.hp,
      maxHp: unit.maxHp,
      morale: unit.morale,
      alive: unit.alive,
    };
    const hpPct = Math.max(0, Math.min(100, (live.hp / Math.max(1, live.maxHp)) * 100));
    const moralePct = Math.max(0, Math.min(100, (live.morale / 100) * 100));
    const overMorale = live.morale > 100;
    const isActing = activeActorUid === unit.uid;
    const isHit = Boolean(hitUids[unit.uid]);
    const unitPopups = popups[unit.uid] ?? [];
    const qm = QUALITY_META[unit.quality];

    return (
      <div
        className={`relative ${
          compact ? 'min-h-[96px] p-1.5' : 'min-h-[122px] p-2'
        } rounded-xl border-2 transition-all duration-200 flex flex-col justify-between gap-1 overflow-visible ${
          !live.alive
            ? 'bg-stone-950/80 border-stone-800 opacity-35 grayscale'
            : unit.side === 'player'
            ? 'bg-gradient-to-b from-stone-900/95 to-emerald-950/30 border-emerald-700/60'
            : 'bg-gradient-to-b from-stone-900/95 to-red-950/30 border-red-700/60'
        } ${isActing ? 'ring-2 ring-amber-400 border-amber-400 animate-attack-pulse z-10' : ''} ${
          isHit ? 'animate-hit-shake border-red-400' : ''
        }`}
      >
        {/* Floating popups */}
        {unitPopups.length > 0 && (
          <div className="pointer-events-none absolute -top-2 left-1/2 z-30 flex flex-col items-center">
            {unitPopups.map((p) => (
              <span
                key={p.id}
                className={`animate-float-up whitespace-nowrap drop-shadow-[0_2px_3px_rgba(0,0,0,0.95)] ${p.colorClass}`}
              >
                {p.text}
              </span>
            ))}
          </div>
        )}

        {/* Top Row: Avatar + Name + Troop */}
        <div className="flex items-center gap-1.5 min-w-0">
          <GeneralAvatar
            generalId={unit.generalId}
            name={unit.name}
            avatarChar={unit.avatarChar}
            accentColor={unit.accentColor}
            borderClass={qm.borderClass}
            sizeClass={compact ? 'w-8 h-8' : 'w-10 h-10'}
            textClass={compact ? 'text-sm' : 'text-base'}
          />
          <div className="min-w-0 flex-1">
            <div className={`font-bold truncate ${compact ? 'text-[11px]' : 'text-xs'} ${qm.textClass}`}>
              {unit.name}
            </div>
            <div className="text-[9px] text-stone-400 flex items-center gap-1">
              <span>{TROOPS[unit.troopType].shortName}</span>
              <span>Lv.{unit.level}</span>
              {unit.awakened && <Sparkles className="w-2.5 h-2.5 text-amber-400" />}
            </div>
          </div>
        </div>

        {/* Bottom 3-line Status: HP, SK, Skill Name */}
        <div className="space-y-1">
          {/* Line 1: HP Bar */}
          <div>
            <div className="flex items-center justify-between text-[9px] leading-none mb-0.5">
              <span className="text-stone-400">HP</span>
              <span className="text-stone-200 font-mono">
                {live.hp.toLocaleString('vi-VN')}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-stone-950 overflow-hidden border border-stone-800">
              <div
                className={`h-full transition-all duration-300 ${
                  hpPct > 50 ? 'bg-emerald-500' : hpPct > 25 ? 'bg-amber-500' : 'bg-red-500'
                }`}
                style={{ width: `${hpPct}%` }}
              />
            </div>
          </div>

          {/* Line 2: SK (Morale) Bar */}
          <div>
            <div className="flex items-center justify-between text-[9px] leading-none mb-0.5">
              <span className={live.morale >= 100 ? 'text-amber-300 font-bold' : 'text-stone-400'}>
                SK
              </span>
              <span
                className={`font-mono ${
                  overMorale
                    ? 'text-red-300 font-bold'
                    : live.morale >= 100
                    ? 'text-amber-300 font-bold'
                    : 'text-stone-300'
                }`}
              >
                {live.morale}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-stone-950 overflow-hidden border border-stone-800">
              <div
                className={`h-full transition-all duration-300 ${
                  overMorale
                    ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-red-500'
                    : live.morale >= 100
                    ? 'bg-amber-400'
                    : 'bg-sky-500'
                }`}
                style={{ width: `${moralePct}%` }}
              />
            </div>
          </div>

          {/* Line 3: Skill Name */}
          <div
            className="text-[9px] leading-tight text-amber-300/95 font-medium truncate"
            title={unit.skill?.name}
          >
            {unit.skill?.name ?? 'Tuyệt kỹ'}
          </div>
        </div>

        {!live.alive && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="px-2 py-0.5 rounded bg-black/75 border border-red-800 text-[10px] font-bold text-red-400">
              BẠI TRẬN
            </span>
          </div>
        )}
      </div>
    );
  };

  const bgImage =
    stage.chapterId === 'tower' || stage.id.startsWith('tower')
      ? './assets/bg_trial_tower.webp'
      : stage.chapterId === 'chibi' || stage.id.includes('chibi') || stage.id.endsWith('_5')
      ? './assets/bg_battle_chibi.webp'
      : './assets/bg_battlefield_plains.webp';

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-sm flex flex-col overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(12, 10, 9, 0.78), rgba(12, 10, 9, 0.88)), url('${bgImage}')`,
      }}
    >
      {/* Top Battle HUD Bar */}
      <div className="px-3 sm:px-5 py-2.5 bg-stone-900/95 border-b border-amber-700/40 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <Swords className="w-5 h-5 text-amber-400 shrink-0" />
          <div className="min-w-0">
            <h2 className="font-serif font-bold text-sm sm:text-base text-amber-200 truncate">
              {stage.name}
            </h2>
            <div className="text-[11px] text-stone-400">
              Hiệp <strong className="text-amber-300">{currentRound}</strong> / 30
            </div>
          </div>
        </div>

        {/* Speed & Playback Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setViewMode((m) => (m === 'canvas' ? 'cards' : 'canvas'))}
            className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-600 text-stone-200 text-xs font-semibold"
            title="Chuyển đổi giữa chế độ Thẻ và Chiến Trường 2D"
          >
            {viewMode === 'cards' ? '🃏 Thẻ ↔ 2D' : '⚔️ 2D ↔ Thẻ'}
          </button>
          <button
            type="button"
            onClick={cycleSpeed}
            className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-amber-500/40 text-amber-300 text-xs font-bold flex items-center gap-1"
          >
            <FastForward className="w-3.5 h-3.5" /> x{speed}
          </button>
          <button
            type="button"
            disabled={finished}
            onClick={() => setPaused((p) => !p)}
            className="px-2.5 py-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-40 border border-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1"
          >
            {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{paused ? 'Tiếp' : 'Dừng'}</span>
          </button>
          <button
            type="button"
            disabled={finished}
            onClick={handleSkip}
            className="btn-gold px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
          >
            <SkipForward className="w-3.5 h-3.5" /> Skip
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300"
            title="Thoát trận đấu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Battlefield Scroll Area */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 flex flex-col gap-3 max-w-6xl w-full mx-auto">
        {/* Skill Cut-in / Status Banner */}
        <div className="min-h-[52px] flex items-center justify-center shrink-0">
          {skillBanner ? (
            <div
              key={skillBanner.id}
              className={`cutin-banner ${skillBanner.side === 'player' ? 'cutin-left' : 'cutin-right'}`}
              style={
                {
                  '--cutin-accent': skillBanner.actorAccentColor,
                  '--cutin-glow': sideGlow(skillBanner.side),
                  '--cutin-in': `${scaleMs(180, speed)}ms`,
                  '--cutin-hold': `${scaleMs(1060, speed)}ms`,
                  '--cutin-out': `${scaleMs(260, speed)}ms`,
                } as React.CSSProperties
              }
            >
              <div className="cutin-sweep" aria-hidden="true" />
              <div className="shrink-0">
                <GeneralAvatar
                  generalId={skillBanner.actorGeneralId}
                  name={skillBanner.actorName}
                  avatarChar={skillBanner.actorAvatarChar}
                  accentColor={skillBanner.actorAccentColor}
                  borderClass={skillBanner.side === 'player' ? 'border-amber-300' : 'border-red-400'}
                  sizeClass="w-11 h-11 sm:w-12 sm:h-12"
                  textClass="text-lg"
                />
              </div>
              <div className="flex flex-col min-w-0 leading-tight">
                <span className="cutin-general truncate">{skillBanner.actorName}</span>
                <span className="cutin-skill truncate uppercase">[{skillBanner.skillName}]</span>
              </div>
            </div>
          ) : (
            <div className="text-xs text-stone-400 flex items-center gap-2">
              <Shield className="w-3.5 h-3.5 text-emerald-400" /> Đủ 100 Sĩ khí tự động tung tuyệt kỹ — Sĩ khí vượt 100 càng tăng sát thương!
            </div>
          )}
        </div>

        {viewMode === 'canvas' ? (
          <BattleCanvas
            playerUnits={result.initialPlayerUnits}
            enemyUnits={result.initialEnemyUnits}
            unitStates={unitStates}
            latestEvent={latestEvent}
            speed={speed}
            bgImage={bgImage}
          />
        ) : (
          <>

        {/* === PC / LANDSCAPE BATTLEFIELD (>= 768px): Player LEFT vs Enemy RIGHT === */}
        <div className="hidden md:grid grid-cols-11 gap-3 items-center">
          {/* Player Side (Left) */}
          <div className="col-span-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs px-1">
              <span className="font-bold text-emerald-300">PHE TA (Tiền quân bên phải →)</span>
              <span className="text-stone-400">Hậu | Trung | Tiền</span>
            </div>
            <div className="grid grid-cols-3 gap-2 p-2.5 rounded-2xl bg-emerald-950/15 border border-emerald-800/40">
              {PC_PLAYER_SLOTS.map((slot) => (
                <div key={`pc_p_${slot}`}>{renderUnitTile(playerUnitBySlot.get(slot), false)}</div>
              ))}
            </div>
          </div>

          {/* Center VS Divider */}
          <div className="col-span-1 flex flex-col items-center justify-center gap-2">
            <div className="w-11 h-11 rounded-full bg-amber-900/40 border-2 border-amber-500/70 flex items-center justify-center font-serif font-black text-amber-300 text-sm shadow-lg">
              VS
            </div>
            <div className="text-[11px] font-bold text-stone-400">H.{currentRound}</div>
          </div>

          {/* Enemy Side (Right) */}
          <div className="col-span-5 space-y-1.5">
            <div className="flex items-center justify-between text-xs px-1">
              <span className="text-stone-400">Tiền | Trung | Hậu</span>
              <span className="font-bold text-red-300">(← Tiền quân bên trái) PHE ĐỊCH</span>
            </div>
            <div className="grid grid-cols-3 gap-2 p-2.5 rounded-2xl bg-red-950/15 border border-red-800/40">
              {PC_ENEMY_SLOTS.map((slot) => (
                <div key={`pc_e_${slot}`}>{renderUnitTile(enemyUnitBySlot.get(slot), false)}</div>
              ))}
            </div>
          </div>
        </div>

        {/* === MOBILE PORTRAIT BATTLEFIELD (< 768px): Enemy TOP vs Player BOTTOM === */}
        <div className="md:hidden space-y-2">
          {/* Enemy Top */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] px-1">
              <span className="font-bold text-red-300">PHE ĐỊCH (Tiền quân ở hàng dưới ↓)</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-red-950/15 border border-red-800/40">
              {MOBILE_ENEMY_SLOTS.map((slot) => (
                <div key={`mob_e_${slot}`}>{renderUnitTile(enemyUnitBySlot.get(slot), true)}</div>
              ))}
            </div>
          </div>

          {/* Clash Divider */}
          <div className="flex items-center justify-center gap-2 py-0.5">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-600/50 to-transparent" />
            <span className="text-[11px] font-serif font-bold text-amber-300 px-2.5 py-0.5 rounded-full bg-stone-900 border border-amber-600/50">
              HIỆP {currentRound} • GIAO CHIẾN
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-amber-600/50 to-transparent" />
          </div>

          {/* Player Bottom */}
          <div className="space-y-1">
            <div className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-emerald-950/15 border border-emerald-800/40">
              {MOBILE_PLAYER_SLOTS.map((slot) => (
                <div key={`mob_p_${slot}`}>{renderUnitTile(playerUnitBySlot.get(slot), true)}</div>
              ))}
            </div>
            <div className="flex items-center justify-between text-[11px] px-1">
              <span className="font-bold text-emerald-300">PHE TA (Tiền quân ở hàng trên ↑)</span>
            </div>
          </div>
        </div>
          </>
        )}

        {/* Battle Log Box */}
        <div className="panel-ancient rounded-xl p-3 flex flex-col min-h-[120px] max-h-[180px]">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300/90 mb-1.5">
            Chiến Báo Trận Đấu
          </div>
          <div ref={logContainerRef} className="flex-1 overflow-y-auto space-y-1 text-xs font-sans pr-1">
            {logs.length === 0 ? (
              <div className="text-stone-500">Đang dàn trận xuất kích...</div>
            ) : (
              logs.map((ev) => (
                <div
                  key={ev.id}
                  className={
                    ev.type === 'round_start'
                      ? 'text-amber-400/90 font-bold text-center pt-1'
                      : ev.type === 'battle_end'
                      ? 'text-amber-200 font-bold bg-amber-950/50 p-1.5 rounded'
                      : ev.isSkill
                      ? ev.actorSide === 'player'
                        ? 'text-emerald-300 font-semibold'
                        : 'text-red-300 font-semibold'
                      : 'text-stone-300'
                  }
                >
                  {ev.log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Victory / Defeat Overlay Modal */}
      {finished && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="w-full max-w-md panel-ancient rounded-2xl p-6 text-center space-y-4 border-2 border-amber-500/70 shadow-2xl">
            <div className="flex justify-center">
              {result.winner === 'player' ? (
                <div className="w-16 h-16 rounded-full bg-amber-500/20 border-2 border-amber-400 flex items-center justify-center">
                  <Trophy className="w-9 h-9 text-amber-300" />
                </div>
              ) : (
                <div className="w-16 h-16 rounded-full bg-red-900/40 border-2 border-red-500 flex items-center justify-center">
                  <Swords className="w-9 h-9 text-red-400" />
                </div>
              )}
            </div>

            <div>
              <h3
                className={`text-2xl font-serif font-black tracking-wide ${
                  result.winner === 'player' ? 'text-amber-300' : 'text-red-400'
                }`}
              >
                {result.winner === 'player' ? 'ĐẠI THẮNG!' : 'THẤT BẠI!'}
              </h3>
              <p className="text-xs text-stone-400 mt-1">
                Kết thúc sau {result.rounds} hiệp • Tướng sống sót: {result.playerSurviving}/{result.playerTotal}
              </p>
              {result.winner === 'player' && (
                <div className="flex items-center justify-center gap-1.5 mt-2">
                  {[1, 2, 3].map((n) => (
                    <Star
                      key={n}
                      className={`w-6 h-6 ${
                        n <= result.stars ? 'text-amber-400 fill-amber-400' : 'text-stone-700'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {rewardSummary ? (
              <div className="p-3.5 rounded-xl bg-stone-950/85 border border-amber-600/35 space-y-2 text-xs">
                <div className="font-bold text-amber-200 uppercase tracking-wider text-[11px]">
                  Chiến Lợi Phẩm Thu Được
                </div>
                <div className="grid grid-cols-2 gap-2 text-left">
                  <div className="p-2 rounded bg-stone-900">
                    Bạc: <strong className="text-amber-300">+{rewardSummary.silver.toLocaleString('vi-VN')}</strong>
                  </div>
                  <div className="p-2 rounded bg-stone-900">
                    Chiến Công: <strong className="text-sky-300">+{rewardSummary.merit.toLocaleString('vi-VN')}</strong>
                  </div>
                  <div className="p-2 rounded bg-stone-900">
                    Uy Danh: <strong className="text-purple-300">+{rewardSummary.prestige.toLocaleString('vi-VN')}</strong>
                  </div>
                  {rewardSummary.gold > 0 && (
                    <div className="p-2 rounded bg-stone-900">
                      Vàng: <strong className="text-yellow-300">+{rewardSummary.gold}</strong>
                    </div>
                  )}
                </div>
                {rewardSummary.droppedEquipmentName && (
                  <div className="p-2 rounded bg-emerald-950/60 border border-emerald-500/50 text-emerald-200 font-bold">
                    🎁 Rơi trang bị: [{rewardSummary.droppedEquipmentName}]!
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-stone-300 bg-stone-950/70 p-3 rounded-lg border border-stone-800">
                Mẹo chiến thuật: Thử xếp Trống Quân ở hậu tuyến để bơm sĩ khí, đổi trận pháp khắc chế hoặc nâng cấp vũ khí/binh phù ở Lò Rèn!
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleReplay}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-stone-800 hover:bg-stone-700 border border-stone-600 text-stone-200 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Xem Lại
              </button>
              <button
                type="button"
                onClick={onRematch}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-stone-800 hover:bg-stone-700 border border-amber-500/40 text-amber-200 flex items-center gap-1"
              >
                <Swords className="w-3.5 h-3.5" /> Đánh Lại
              </button>
              {result.winner === 'player' && hasNextStage && onNextStage && (
                <button
                  type="button"
                  onClick={onNextStage}
                  className="btn-gold px-4 py-2 rounded-lg text-xs font-bold"
                >
                  Ải Tiếp Theo →
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="btn-crimson px-4 py-2 rounded-lg text-xs font-bold"
              >
                Trở Về
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
