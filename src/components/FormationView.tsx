import React, { useState } from 'react';
import { Grid3X3, Lock, Shield, Sparkles, Swords, Trash2 } from 'lucide-react';
import { QUALITY_META } from '../data/equipment';
import { FORMATION_LIST, FORMATIONS } from '../data/formations';
import { GENERALS } from '../data/generals';
import { TROOPS } from '../data/troops';
import { computeGeneralStats, computeTeamPower } from '../engine/gameLogic';
import { FormationId, SaveData } from '../types/game';
import { GeneralAvatar } from './GeneralAvatar';

interface FormationViewProps {
  save: SaveData;
  onSelectFormation: (formationId: FormationId) => void;
  onAssignSlot: (slot: number, generalId: string | null) => void;
}

/**
 * Display order for Player's 3x3 grid facing RIGHT toward Enemy:
 * Row 0: [2 (Hậu), 1 (Trung), 0 (Tiền)]
 * Row 1: [5 (Hậu), 4 (Trung), 3 (Tiền)]
 * Row 2: [8 (Hậu), 7 (Trung), 6 (Tiền)]
 */
const PLAYER_GRID_ORDER = [2, 1, 0, 5, 4, 3, 8, 7, 6];

export const FormationView: React.FC<FormationViewProps> = ({
  save,
  onSelectFormation,
  onAssignSlot,
}) => {
  const activeForm = FORMATIONS[save.formation.formationId];
  const formLevel = (save.techs.formation_mastery ?? 0) + 1;
  const teamPower = computeTeamPower(save);

  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedGeneralId, setSelectedGeneralId] = useState<string | null>(null);

  const deployedCount = activeForm.slots.filter((s) => Boolean(save.formation.slots[s])).length;

  const handleSlotClick = (slot: number) => {
    if (!activeForm.slots.includes(slot)) return;

    // Clicking the already-selected slot deselects it
    if (selectedSlot === slot && !selectedGeneralId) {
      setSelectedSlot(null);
      return;
    }

    // If user picked a general from the roster, place/swap immediately and release selection
    if (selectedGeneralId) {
      onAssignSlot(slot, selectedGeneralId);
      setSelectedGeneralId(null);
      setSelectedSlot(null);
      return;
    }

    // If user selected another slot that has a general, move/swap them and release selection
    if (selectedSlot !== null && selectedSlot !== slot) {
      const movingGen = save.formation.slots[selectedSlot];
      if (movingGen) {
        onAssignSlot(slot, movingGen);
        setSelectedSlot(null);
        return;
      }
    }

    setSelectedSlot(slot);
  };

  const handleGeneralClick = (generalId: string) => {
    if (selectedSlot !== null && activeForm.slots.includes(selectedSlot)) {
      onAssignSlot(selectedSlot, generalId);
      setSelectedSlot(null);
      setSelectedGeneralId(null);
      return;
    }
    setSelectedGeneralId(selectedGeneralId === generalId ? null : generalId);
  };

  return (
    <div className="space-y-4">
      {/* Header Summary */}
      <div className="panel-ancient rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-serif font-bold text-amber-200 flex items-center gap-2">
            <Grid3X3 className="w-5 h-5 text-amber-400" /> Bố Trận 9 Ô — {activeForm.name}
          </h2>
          <p className="text-xs text-stone-400 mt-0.5">
            {activeForm.description} — Hiệu ứng bậc {formLevel}:{' '}
            <strong className="text-emerald-300">
              +{(activeForm.bonusPerLevel * formLevel).toFixed(1)}% {activeForm.bonusLabel}
            </strong>
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="px-3 py-1.5 rounded-lg bg-stone-950/80 border border-amber-500/40 text-right">
            <div className="text-[10px] text-stone-400 uppercase">Lực Chiến Đội Hình</div>
            <div className="text-base font-bold text-amber-300 flex items-center gap-1">
              <Swords className="w-4 h-4" /> {teamPower.toLocaleString('vi-VN')}
            </div>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-stone-950/80 border border-stone-700 text-right">
            <div className="text-[10px] text-stone-400 uppercase">Xuất Trận</div>
            <div className="text-base font-bold text-emerald-300">{deployedCount} / 5</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: 6 Classic Formations Picker */}
        <div className="lg:col-span-5 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-stone-400 px-1">
            6 Trận Pháp Kinh Điển
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-2.5">
            {FORMATION_LIST.map((f) => {
              const isSelected = f.id === save.formation.formationId;
              const locked = save.buildings.academy < f.unlockLevel;
              return (
                <button
                  key={f.id}
                  type="button"
                  disabled={locked}
                  onClick={() => {
                    onSelectFormation(f.id);
                    setSelectedSlot(f.slots[0]);
                  }}
                  className={`p-3 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                    isSelected
                      ? 'bg-amber-950/50 border-amber-400 ring-1 ring-amber-400/50'
                      : locked
                      ? 'bg-stone-950/50 border-stone-800 opacity-50 cursor-not-allowed'
                      : 'bg-stone-900/80 border-stone-800 hover:border-stone-600'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-xs sm:text-sm text-amber-100">{f.name}</div>
                      <div className="text-[11px] text-emerald-300 font-semibold mt-0.5">
                        +{(f.bonusPerLevel * formLevel).toFixed(1)}% {f.bonusLabel}
                      </div>
                    </div>
                    {/* Mini 3x3 preview */}
                    <div className="grid grid-cols-3 gap-0.5 shrink-0 p-1 rounded bg-stone-950 border border-stone-800">
                      {PLAYER_GRID_ORDER.map((idx) => (
                        <span
                          key={idx}
                          className={`w-2 h-2 rounded-[2px] ${
                            f.slots.includes(idx) ? 'bg-amber-400' : 'bg-stone-800'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  {locked && (
                    <div className="text-[10px] text-red-400 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Mở tại Học Viện Lv.{f.unlockLevel}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Interactive 3x3 Board */}
        <div className="lg:col-span-7 panel-ancient rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-stone-300">
              Bấm chọn <strong>1 ô trận</strong> rồi bấm <strong>tướng bên dưới</strong> để xếp, hoặc bấm 2 ô để hoán đổi.
            </span>
            {selectedSlot !== null && save.formation.slots[selectedSlot] && (
              <button
                type="button"
                onClick={() => onAssignSlot(selectedSlot, null)}
                className="text-xs px-2.5 py-1 rounded bg-red-950/80 border border-red-600/50 text-red-200 hover:bg-red-900 flex items-center gap-1 shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" /> Rút tướng
              </button>
            )}
          </div>

          {/* Column Labels */}
          <div className="grid grid-cols-3 gap-2.5 text-center text-[11px] font-semibold uppercase tracking-wider">
            <div className="text-sky-400">Hậu Quân (Cột 3)</div>
            <div className="text-amber-300">Trung Quân (Cột 2)</div>
            <div className="text-red-400 flex items-center justify-center gap-1">
              Tiền Quân (Đứng đầu) →
            </div>
          </div>

          {/* 3x3 Grid */}
          <div className="grid grid-cols-3 gap-2.5">
            {PLAYER_GRID_ORDER.map((slot) => {
              const isValid = activeForm.slots.includes(slot);
              const genId = save.formation.slots[slot];
              const owned = genId ? save.generals.find((g) => g.generalId === genId) : undefined;
              const def = owned ? GENERALS[owned.generalId] : undefined;
              const qm = owned ? QUALITY_META[owned.quality] : undefined;
              const isSelected = selectedSlot === slot;

              if (!isValid) {
                return (
                  <div
                    key={slot}
                    className="min-h-[110px] sm:min-h-[124px] rounded-xl bg-stone-950/40 border border-stone-900 flex items-center justify-center text-stone-700 text-xs select-none"
                  >
                    —
                  </div>
                );
              }

              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => handleSlotClick(slot)}
                  className={`min-h-[110px] sm:min-h-[124px] min-w-0 rounded-xl border-2 py-2 px-1.5 transition-all flex flex-col items-center justify-between relative ${
                    isSelected
                      ? 'border-amber-400 bg-amber-950/45 ring-2 ring-amber-400/40'
                      : owned && qm
                      ? `${qm.borderClass} ${qm.bgClass} hover:brightness-110`
                      : 'border-dashed border-amber-600/50 bg-stone-900/60 hover:border-amber-400'
                  }`}
                >
                  <span className="absolute top-1 left-1.5 text-[10px] text-stone-500 font-mono">
                    #{slot + 1}
                  </span>
                  {owned && def && qm ? (
                    <>
                      <GeneralAvatar
                        generalId={def.id}
                        name={def.name}
                        avatarChar={def.avatarChar}
                        accentColor={def.accentColor}
                        borderClass={qm.borderClass}
                        sizeClass="w-10 h-10 sm:w-11 sm:h-11"
                        textClass="text-lg"
                      />
                      <div className={`text-xs font-bold leading-tight mt-1 w-full text-center truncate ${qm.textClass}`}>
                        {def.name}
                      </div>
                      <div className="text-[10px] leading-tight text-stone-300 flex items-center justify-center gap-1">
                        <span>{TROOPS[owned.troopType].shortName}</span>
                        <span>•</span>
                        <span>Lv.{owned.level}</span>
                        {owned.awakened && <Sparkles className="w-3 h-3 text-amber-400 shrink-0" />}
                      </div>
                      <div className="text-[9px] leading-tight text-amber-300/90 w-full text-center truncate mt-0.5">
                        ⚡ {(owned.awakened ? def.awakenedSkill : def.baseSkill).name}
                      </div>
                    </>
                  ) : (
                    <div className="text-center my-auto">
                      <Shield className="w-5 h-5 text-amber-500/50 mx-auto" />
                      <div className="text-[11px] text-amber-300/70 mt-1">Ô Trống</div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* General Roster Selector */}
      <div className="panel-ancient rounded-xl p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-amber-200">
            Kho Võ Tướng Khả Dụng ({save.generals.length})
          </h3>
          {selectedSlot !== null && (
            <span className="text-xs text-amber-300">
              Đang chọn ô #{selectedSlot + 1} — Bấm vào tướng để đưa vào ô này
            </span>
          )}
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-2">
          {save.generals.map((g) => {
            const def = GENERALS[g.generalId];
            const qm = QUALITY_META[g.quality];
            const stats = computeGeneralStats(save, g);
            const deployedEntry = Object.entries(save.formation.slots).find(
              ([, id]) => id === g.generalId
            );
            const isPicked = selectedGeneralId === g.generalId;

            return (
              <button
                key={g.generalId}
                type="button"
                onClick={() => handleGeneralClick(g.generalId)}
                className={`p-2 rounded-lg border text-left transition-all ${
                  isPicked
                    ? 'border-amber-400 bg-amber-950/50 ring-1 ring-amber-400'
                    : deployedEntry
                    ? 'border-emerald-600/50 bg-emerald-950/25 hover:border-emerald-400'
                    : 'border-stone-800 bg-stone-900/75 hover:border-amber-500/60'
                }`}
              >
                <div className="flex items-center gap-2">
                  <GeneralAvatar
                    generalId={def.id}
                    name={def.name}
                    avatarChar={def.avatarChar}
                    accentColor={def.accentColor}
                    borderClass={qm.borderClass}
                    sizeClass="w-9 h-9"
                    textClass="text-sm"
                  />
                  <div className="min-w-0 flex-1">
                    <div className={`text-xs font-bold truncate ${qm.textClass}`}>{def.name}</div>
                    <div className="text-[10px] text-stone-400">
                      {TROOPS[g.troopType].shortName} • Lv.{g.level}
                    </div>
                    <div className="text-[10px] text-amber-300/90 truncate">
                      ⚡ {(g.awakened ? def.awakenedSkill : def.baseSkill).name}
                    </div>
                  </div>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px]">
                  <span className="text-amber-300 font-semibold">LC {stats.power.toLocaleString('vi-VN')}</span>
                  {deployedEntry ? (
                    <span className="text-emerald-300 font-bold">Ô #{Number(deployedEntry[0]) + 1}</span>
                  ) : (
                    <span className="text-stone-500">Dự bị</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
