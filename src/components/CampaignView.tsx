import React, { useMemo, useState } from 'react';
import {
  Castle,
  ChevronRight,
  Compass,
  Crown,
  Flame,
  Gift,
  List,
  Lock,
  Map as MapIcon,
  Shield,
  Star,
  Swords,
  Trophy,
} from 'lucide-react';
import { ALL_STAGES, CAMPAIGNS, generateTowerStage } from '../data/campaigns';
import { EQUIPMENTS } from '../data/equipment';
import { FORMATIONS } from '../data/formations';
import { GENERALS } from '../data/generals';
import { TROOPS } from '../data/troops';
import { computeTeamPower } from '../engine/gameLogic';
import { SaveData, StageDef } from '../types/game';
import { GeneralAvatar } from './GeneralAvatar';

interface CampaignViewProps {
  save: SaveData;
  onStartBattle: (stage: StageDef) => void;
}

interface MapCoord {
  x: number;
  y: number;
}

const ENEMY_GRID_PREVIEW = [0, 1, 2, 3, 4, 5, 6, 7, 8];

const ROUTE_PRESETS_4: MapCoord[][] = [
  [
    { x: 13, y: 66 },
    { x: 37, y: 34 },
    { x: 63, y: 64 },
    { x: 86, y: 36 },
  ],
  [
    { x: 13, y: 36 },
    { x: 37, y: 66 },
    { x: 63, y: 34 },
    { x: 86, y: 58 },
  ],
  [
    { x: 14, y: 58 },
    { x: 38, y: 30 },
    { x: 64, y: 56 },
    { x: 86, y: 32 },
  ],
  [
    { x: 13, y: 68 },
    { x: 38, y: 46 },
    { x: 62, y: 30 },
    { x: 86, y: 54 },
  ],
];

const ROUTE_PRESETS_5: MapCoord[][] = [
  [
    { x: 11, y: 66 },
    { x: 30, y: 34 },
    { x: 50, y: 64 },
    { x: 70, y: 34 },
    { x: 88, y: 54 },
  ],
  [
    { x: 11, y: 36 },
    { x: 30, y: 68 },
    { x: 50, y: 36 },
    { x: 70, y: 66 },
    { x: 88, y: 34 },
  ],
  [
    { x: 11, y: 58 },
    { x: 30, y: 32 },
    { x: 50, y: 52 },
    { x: 70, y: 68 },
    { x: 88, y: 36 },
  ],
  [
    { x: 11, y: 68 },
    { x: 30, y: 44 },
    { x: 50, y: 30 },
    { x: 70, y: 58 },
    { x: 88, y: 36 },
  ],
];

function getChapterNodeCoords(count: number, chapterIdx: number): MapCoord[] {
  if (count === 4) {
    return ROUTE_PRESETS_4[chapterIdx % ROUTE_PRESETS_4.length];
  }
  if (count === 5) {
    return ROUTE_PRESETS_5[chapterIdx % ROUTE_PRESETS_5.length];
  }
  if (count <= 1) {
    return [{ x: 50, y: 50 }];
  }
  return Array.from({ length: count }, (_, idx) => {
    const progress = idx / (count - 1);
    const x = Math.round(12 + progress * 76);
    const wave = Math.sin(progress * Math.PI * 2 + chapterIdx * 1.3);
    const y = Math.round(50 + wave * 18);
    return { x, y };
  });
}

function buildCurvePath(from: MapCoord, to: MapCoord, segmentIdx: number): string {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  const bend = segmentIdx % 2 === 0 ? -9 : 9;
  const ctrlY = Math.max(16, Math.min(84, midY + bend));
  return `M ${from.x} ${from.y} Q ${midX} ${ctrlY} ${to.x} ${to.y}`;
}

export const CampaignView: React.FC<CampaignViewProps> = ({ save, onStartBattle }) => {
  const [mode, setMode] = useState<'campaign' | 'tower'>('campaign');
  const [campaignLayout, setCampaignLayout] = useState<'map' | 'list'>('map');
  const [chapterIdx, setChapterIdx] = useState<number>(0);
  const [selectedStageId, setSelectedStageId] = useState<string>(CAMPAIGNS[0].stages[0].id);
  const [towerViewFloor, setTowerViewFloor] = useState<number>(save.towerFloor + 1);

  const teamPower = computeTeamPower(save);
  const chapter = CAMPAIGNS[chapterIdx];

  const isStageUnlocked = (stageId: string): boolean => {
    if (save.sandboxMode) return true;
    const idx = ALL_STAGES.findIndex((s) => s.id === stageId);
    if (idx <= 0) return true;
    return Boolean(save.clearedStages[ALL_STAGES[idx - 1].id]);
  };

  const handleSelectChapter = (idx: number): void => {
    const nextChapter = CAMPAIGNS[idx];
    setChapterIdx(idx);
    const nextPlayable =
      nextChapter.stages.find((st) => isStageUnlocked(st.id) && !save.clearedStages[st.id]) ??
      nextChapter.stages[0];
    setSelectedStageId(nextPlayable.id);
  };

  const selectedStage: StageDef = useMemo(() => {
    if (mode === 'tower') {
      return generateTowerStage(Math.max(1, towerViewFloor));
    }
    return chapter.stages.find((s) => s.id === selectedStageId) ?? chapter.stages[0];
  }, [mode, towerViewFloor, chapter, selectedStageId]);

  const deployedCount = Object.values(save.formation.slots).filter(Boolean).length;

  return (
    <div className="space-y-4">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMode('campaign')}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 border transition-colors ${
              mode === 'campaign'
                ? 'bg-red-700/35 border-red-500 text-red-100'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <MapIcon className="w-4 h-4" /> Phó Bản Tam Quốc
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('tower');
              setTowerViewFloor(save.towerFloor + 1);
            }}
            className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 border transition-colors ${
              mode === 'tower'
                ? 'bg-purple-700/35 border-purple-500 text-purple-100'
                : 'bg-stone-900 border-stone-800 text-stone-400 hover:text-stone-200'
            }`}
          >
            <Trophy className="w-4 h-4" /> Tháp Thí Luyện (Tầng {save.towerFloor + 1})
          </button>
        </div>

        <div className="flex items-center gap-2">
          {mode === 'campaign' && (
            <div className="inline-flex rounded-lg bg-stone-900 border border-stone-800 p-0.5">
              <button
                type="button"
                onClick={() => setCampaignLayout('map')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition-colors ${
                  campaignLayout === 'map'
                    ? 'bg-amber-600/30 text-amber-200 border border-amber-500/40'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" /> Bản Đồ
              </button>
              <button
                type="button"
                onClick={() => setCampaignLayout('list')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1 transition-colors ${
                  campaignLayout === 'list'
                    ? 'bg-amber-600/30 text-amber-200 border border-amber-500/40'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
              >
                <List className="w-3.5 h-3.5" /> Danh Sách
              </button>
            </div>
          )}

          <div className="text-xs text-stone-300 px-3 py-1.5 rounded-lg bg-stone-900 border border-amber-500/35">
            Lực Chiến: <strong className="text-amber-300">{teamPower.toLocaleString('vi-VN')}</strong>
          </div>
        </div>
      </div>

      {mode === 'campaign' ? (
        <div className="space-y-4">
          {/* Chapter Selector */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {CAMPAIGNS.map((ch, idx) => {
              const clearedInCh = ch.stages.filter((s) => Boolean(save.clearedStages[s.id])).length;
              const active = idx === chapterIdx;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChapter(idx)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    active
                      ? 'bg-amber-950/45 border-amber-400 ring-1 ring-amber-400/40'
                      : 'bg-stone-900/80 border-stone-800 hover:border-stone-600'
                  }`}
                >
                  <div className="text-[10px] text-amber-400 font-semibold">{ch.era}</div>
                  <div className="font-serif font-bold text-xs sm:text-sm text-stone-100 mt-0.5 line-clamp-1">
                    {ch.name}
                  </div>
                  <div className="text-[11px] text-stone-400 mt-1">
                    Tiến độ:{' '}
                    <strong className="text-emerald-300">
                      {clearedInCh}/{ch.stages.length}
                    </strong>{' '}
                    ải
                  </div>
                </button>
              );
            })}
          </div>

          {campaignLayout === 'map' ? (
            <div className="space-y-4">
              {/* Interactive Campaign Marching Map */}
              <CampaignMarchMap
                chapterIdx={chapterIdx}
                chapterEra={chapter.era}
                chapterName={chapter.name}
                chapterDescription={chapter.description}
                stages={chapter.stages}
                clearedStages={save.clearedStages}
                selectedStageId={selectedStage.id}
                isStageUnlocked={isStageUnlocked}
                onSelectStage={setSelectedStageId}
              />

              {/* Stage Detail Card right below the map */}
              <StageDetailCard
                stage={selectedStage}
                teamPower={teamPower}
                deployedCount={deployedCount}
                unlocked={isStageUnlocked(selectedStage.id)}
                onStart={() => onStartBattle(selectedStage)}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              {/* Stage List Mode */}
              <div className="lg:col-span-5 space-y-2">
                <div className="panel-ancient rounded-xl p-3">
                  <div className="font-serif font-bold text-amber-200 text-sm">{chapter.name}</div>
                  <p className="text-xs text-stone-400 mt-1">{chapter.description}</p>
                </div>
                {chapter.stages.map((st, idx) => {
                  const stars = save.clearedStages[st.id] ?? 0;
                  const unlocked = isStageUnlocked(st.id);
                  const selected = selectedStage.id === st.id;
                  const isBoss = idx === chapter.stages.length - 1;

                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSelectedStageId(st.id)}
                      className={`w-full p-3 rounded-xl border text-left transition-all flex items-center justify-between gap-2 ${
                        selected
                          ? 'bg-red-950/40 border-amber-400 ring-1 ring-amber-400/40'
                          : unlocked
                          ? 'bg-stone-900/80 border-stone-800 hover:border-stone-600'
                          : 'bg-stone-950/50 border-stone-900 opacity-60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          {!unlocked && <Lock className="w-3.5 h-3.5 text-stone-500 shrink-0" />}
                          {isBoss && <Crown className="w-3.5 h-3.5 text-amber-400 shrink-0" />}
                          <span className="font-bold text-sm text-stone-100 truncate">{st.name}</span>
                        </div>
                        <div className="text-[11px] text-stone-400 mt-0.5 flex items-center gap-2">
                          <span>Đề xuất LC: {st.recommendedPower.toLocaleString('vi-VN')}</span>
                          <span>•</span>
                          <span className="truncate">Thủ lĩnh: {st.bossName}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {[1, 2, 3].map((n) => (
                          <Star
                            key={n}
                            className={`w-3.5 h-3.5 ${
                              n <= stars ? 'text-amber-400 fill-amber-400' : 'text-stone-700'
                            }`}
                          />
                        ))}
                        <ChevronRight className="w-4 h-4 text-stone-500 ml-1" />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lg:col-span-7">
                <StageDetailCard
                  stage={selectedStage}
                  teamPower={teamPower}
                  deployedCount={deployedCount}
                  unlocked={isStageUnlocked(selectedStage.id)}
                  onStart={() => onStartBattle(selectedStage)}
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ================= TRIAL TOWER ================= */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-5 panel-ancient rounded-xl overflow-hidden flex flex-col">
            {/* Trial Tower Banner */}
            <div className="relative h-32 sm:h-36 w-full overflow-hidden border-b border-purple-500/30">
              <img
                src="./assets/bg_trial_tower.webp"
                alt="Tháp Thí Luyện"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/60 to-purple-950/35" />
              <div className="absolute inset-0 p-3.5 flex flex-col justify-end">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-purple-300 shrink-0" />
                  <h3 className="font-serif font-bold text-base sm:text-lg text-purple-100 drop-shadow">
                    Tháp Thí Luyện Vô Tận
                  </h3>
                </div>
                <p className="text-xs text-stone-300 mt-0.5">
                  Kỷ lục hiện tại: <strong className="text-amber-300">Tầng {save.towerFloor}</strong> • Mỗi 5 tầng gặp Thủ Lĩnh
                </p>
              </div>
            </div>

            <div className="p-3.5 space-y-3 flex-1 flex flex-col">
              <p className="text-xs text-stone-300 leading-relaxed">
                Mỗi tầng Tháp sinh đội hình địch cố định để Chúa Công nghiên cứu trận pháp khắc chế và chinh phục rương thưởng lớn.
              </p>

              <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                {Array.from({ length: Math.max(8, save.towerFloor + 4) }, (_, i) => i + 1).map((fl) => {
                  const cleared = fl <= save.towerFloor;
                  const unlocked = save.sandboxMode || fl <= save.towerFloor + 1;
                  const isBoss = fl % 5 === 0;
                  const selected = towerViewFloor === fl;

                  return (
                    <button
                      key={fl}
                      type="button"
                      onClick={() => setTowerViewFloor(fl)}
                      className={`w-full px-3 py-2 rounded-lg border text-left flex items-center justify-between text-xs transition-all ${
                        selected
                          ? 'bg-purple-950/50 border-amber-400 text-amber-100'
                          : unlocked
                          ? 'bg-stone-900/80 border-stone-800 text-stone-200 hover:border-stone-600'
                          : 'bg-stone-950/50 border-stone-900 text-stone-500'
                      }`}
                    >
                      <span className="flex items-center gap-2 font-semibold">
                        {!unlocked && <Lock className="w-3.5 h-3.5" />}
                        {isBoss && <Crown className="w-3.5 h-3.5 text-amber-400" />}
                        Tầng {fl} {isBoss ? '— Thủ Lĩnh' : ''}
                      </span>
                      <span
                        className={
                          cleared
                            ? 'text-emerald-400 font-semibold'
                            : unlocked
                            ? 'text-amber-300'
                            : 'text-stone-600'
                        }
                      >
                        {cleared ? 'Đã vượt' : unlocked ? 'Có thể đánh' : 'Khóa'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <StageDetailCard
              stage={selectedStage}
              teamPower={teamPower}
              deployedCount={deployedCount}
              unlocked={save.sandboxMode || towerViewFloor <= save.towerFloor + 1}
              onStart={() => onStartBattle(selectedStage)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

interface CampaignMarchMapProps {
  chapterIdx: number;
  chapterEra: string;
  chapterName: string;
  chapterDescription: string;
  stages: StageDef[];
  clearedStages: Record<string, number>;
  selectedStageId: string;
  isStageUnlocked: (stageId: string) => boolean;
  onSelectStage: (stageId: string) => void;
}

const CampaignMarchMap: React.FC<CampaignMarchMapProps> = ({
  chapterIdx,
  chapterEra,
  chapterName,
  chapterDescription,
  stages,
  clearedStages,
  selectedStageId,
  isStageUnlocked,
  onSelectStage,
}) => {
  const coords = useMemo(
    () => getChapterNodeCoords(stages.length, chapterIdx),
    [stages.length, chapterIdx],
  );

  const nextPlayableStageId = useMemo(() => {
    const candidate = stages.find((st) => isStageUnlocked(st.id) && !clearedStages[st.id]);
    return candidate?.id ?? null;
  }, [stages, clearedStages, isStageUnlocked]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-amber-500/40 shadow-2xl h-[310px] sm:h-[350px] select-none bg-stone-950">
      {/* Ancient Tactical Map Background */}
      <img
        src="./assets/bg_campaign_map.webp"
        alt={`Bản đồ chiến dịch ${chapterName}`}
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      {/* Warm Vignette Overlay for High Contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/75 via-stone-950/45 to-stone-950/80" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(12,10,9,0.68)_100%)]" />

      {/* Top Scroll Header Overlay */}
      <div className="relative z-20 px-3.5 pt-3 flex items-start justify-between gap-2 pointer-events-none">
        <div className="min-w-0 bg-stone-950/70 backdrop-blur-sm border border-amber-500/30 rounded-lg px-2.5 py-1.5 max-w-[75%]">
          <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-semibold uppercase tracking-wide">
            <Compass className="w-3 h-3 shrink-0" />
            <span className="truncate">{chapterEra}</span>
          </div>
          <div className="font-serif font-bold text-xs sm:text-sm text-amber-100 truncate">
            {chapterName}
          </div>
          <p className="text-[10px] text-stone-300/90 truncate hidden sm:block">
            {chapterDescription}
          </p>
        </div>

        {/* Compact Map Legend */}
        <div className="hidden sm:flex items-center gap-2.5 bg-stone-950/70 backdrop-blur-sm border border-stone-700/70 rounded-lg px-2.5 py-1.5 text-[10px] text-stone-300">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400" /> Đã vượt
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" /> Kế tiếp
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-red-500" /> Thủ Lĩnh
          </span>
        </div>
      </div>

      {/* SVG Marching Route Paths */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full z-10 pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <filter id="goldRoadGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {stages.slice(0, -1).map((stage, idx) => {
          const from = coords[idx];
          const to = coords[idx + 1];
          const nextStage = stages[idx + 1];
          const pathD = buildCurvePath(from, to, idx);
          const fromCleared = Boolean(clearedStages[stage.id]);
          const toCleared = Boolean(clearedStages[nextStage.id]);
          const conqueredRoad = fromCleared && toCleared;
          const advancingRoad = fromCleared && !toCleared;

          return (
            <g key={`${stage.id}-${nextStage.id}`}>
              {/* Dark road bed shadow */}
              <path
                d={pathD}
                fill="none"
                stroke="rgba(12, 10, 9, 0.72)"
                strokeWidth={conqueredRoad ? '1.8' : '1.4'}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
              {/* Main tactical route stroke */}
              <path
                d={pathD}
                fill="none"
                stroke={
                  conqueredRoad
                    ? '#f59e0b'
                    : advancingRoad
                    ? '#fbbf24'
                    : 'rgba(168, 162, 158, 0.48)'
                }
                strokeWidth={conqueredRoad ? '3' : advancingRoad ? '2.5' : '2'}
                strokeDasharray={conqueredRoad ? undefined : advancingRoad ? '6 4' : '5 6'}
                strokeLinecap="round"
                filter={conqueredRoad || advancingRoad ? 'url(#goldRoadGlow)' : undefined}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          );
        })}
      </svg>

      {/* Interactive Stage Nodes */}
      <div className="absolute inset-0 z-20">
        {stages.map((st, idx) => {
          const coord = coords[idx];
          const stars = clearedStages[st.id] ?? 0;
          const cleared = stars > 0;
          const unlocked = isStageUnlocked(st.id);
          const isBoss = idx === stages.length - 1;
          const isNextTarget = st.id === nextPlayableStageId;
          const isSelected = st.id === selectedStageId;

          const emblemSize = isBoss
            ? 'w-12 h-12 sm:w-14 sm:h-14'
            : 'w-10 h-10 sm:w-12 sm:h-12';

          const emblemStyle = !unlocked
            ? 'bg-stone-900/90 border-stone-600/80 text-stone-500'
            : isBoss
            ? cleared
              ? 'bg-gradient-to-b from-red-900/95 to-stone-950 border-emerald-400 text-amber-200 shadow-[0_0_16px_rgba(239,68,68,0.45)]'
              : 'bg-gradient-to-b from-red-800/95 to-red-950 border-red-400 text-amber-200 shadow-[0_0_18px_rgba(239,68,68,0.55)]'
            : cleared
            ? 'bg-gradient-to-b from-emerald-900/90 to-stone-950 border-emerald-400 text-emerald-200 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
            : isNextTarget
            ? 'bg-gradient-to-b from-amber-700/95 to-amber-950 border-amber-300 text-amber-100 shadow-[0_0_18px_rgba(251,191,36,0.55)]'
            : 'bg-gradient-to-b from-stone-800/95 to-stone-950 border-amber-500/70 text-amber-200';

          return (
            <button
              key={st.id}
              type="button"
              title={`${st.name} — Thủ lĩnh: ${st.bossName}`}
              onClick={() => onSelectStage(st.id)}
              style={{ left: `${coord.x}%`, top: `${coord.y}%` }}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none transition-transform duration-200 ${
                isSelected ? 'z-30 scale-110' : 'z-20 hover:scale-105'
              }`}
            >
              {/* Stars above cleared nodes OR Boss badge */}
              <div className="h-4 mb-0.5 flex items-center justify-center gap-0.5">
                {cleared ? (
                  [1, 2, 3].map((n) => (
                    <Star
                      key={n}
                      className={`w-3 h-3 drop-shadow ${
                        n <= stars
                          ? 'text-amber-300 fill-amber-300'
                          : 'text-stone-700 fill-stone-900/70'
                      }`}
                    />
                  ))
                ) : isBoss ? (
                  <span className="px-1.5 py-0.5 rounded bg-red-900/90 border border-red-400/70 text-[9px] font-bold text-amber-200 leading-none uppercase tracking-wider shadow">
                    Boss
                  </span>
                ) : isNextTarget ? (
                  <span className="px-1.5 py-0.5 rounded bg-amber-500/90 text-[9px] font-bold text-stone-950 leading-none uppercase shadow">
                    Tiến Quân
                  </span>
                ) : null}
              </div>

              {/* Emblem Circle */}
              <div className="relative flex items-center justify-center">
                {/* Pulsing Beacon Ring for Next Playable Stage */}
                {isNextTarget && (
                  <span
                    className={`absolute -inset-1.5 rounded-full border-2 animate-ping opacity-60 pointer-events-none ${
                      isBoss ? 'border-red-400' : 'border-amber-300'
                    }`}
                  />
                )}

                {/* Selected Golden Halo */}
                {isSelected && (
                  <span className="absolute -inset-1.5 rounded-full ring-2 ring-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.75)] pointer-events-none" />
                )}

                <div
                  className={`relative rounded-full border-2 flex items-center justify-center transition-colors ${emblemSize} ${emblemStyle}`}
                >
                  {!unlocked ? (
                    <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                  ) : isBoss ? (
                    <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300 drop-shadow" />
                  ) : isNextTarget ? (
                    <Swords className="w-4 h-4 sm:w-5 sm:h-5 text-amber-100 drop-shadow" />
                  ) : (
                    <Castle className="w-4 h-4 sm:w-5 sm:h-5" />
                  )}

                  {/* Stage Index Corner Pill */}
                  <span
                    className={`absolute -bottom-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 rounded-full text-[9px] sm:text-[10px] font-bold flex items-center justify-center border ${
                      isSelected
                        ? 'bg-amber-400 text-stone-950 border-amber-100'
                        : isBoss
                        ? 'bg-red-700 text-amber-100 border-red-300'
                        : cleared
                        ? 'bg-emerald-700 text-emerald-100 border-emerald-300'
                        : 'bg-stone-900 text-stone-200 border-stone-500'
                    }`}
                  >
                    {idx + 1}
                  </span>
                </div>
              </div>

              {/* Compact Stage Name Plate */}
              <div
                className={`mt-1.5 px-1.5 sm:px-2 py-0.5 rounded-md border backdrop-blur-sm max-w-[76px] sm:max-w-[128px] transition-colors ${
                  isSelected
                    ? 'bg-amber-950/95 border-amber-400 text-amber-100 shadow-lg'
                    : unlocked
                    ? 'bg-stone-950/85 border-stone-700/80 text-stone-100 group-hover:border-amber-400/70'
                    : 'bg-stone-950/75 border-stone-800 text-stone-400'
                }`}
              >
                <div className="text-[10px] sm:text-[11px] font-semibold leading-tight truncate text-center">
                  {st.name}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Subtle Bottom Instruction Bar */}
      <div className="absolute bottom-2 right-3 z-20 pointer-events-none">
        <span className="text-[10px] text-stone-300/85 bg-stone-950/70 px-2 py-0.5 rounded border border-stone-700/60">
          Chạm điểm mốc để xem địch &amp; xuất chiến
        </span>
      </div>
    </div>
  );
};

interface StageDetailCardProps {
  stage: StageDef;
  teamPower: number;
  deployedCount: number;
  unlocked: boolean;
  onStart: () => void;
}

const StageDetailCard: React.FC<StageDetailCardProps> = ({
  stage,
  teamPower,
  deployedCount,
  unlocked,
  onStart,
}) => {
  const enemyBySlot = new Map(stage.enemies.map((e) => [e.slot, e]));
  const powerRatio = teamPower / Math.max(1, stage.recommendedPower);

  return (
    <div className="panel-ancient rounded-xl p-3.5 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="text-base sm:text-lg font-serif font-bold text-amber-200 truncate">
            {stage.name}
          </h3>
          <p className="text-xs text-stone-400 mt-0.5 line-clamp-1">{stage.description}</p>
        </div>
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="text-right">
            <div className="text-[10px] uppercase text-stone-400">LC Đề Xuất</div>
            <div
              className={`text-sm font-bold ${
                powerRatio >= 1
                  ? 'text-emerald-400'
                  : powerRatio >= 0.78
                  ? 'text-amber-300'
                  : 'text-red-400'
              }`}
            >
              {stage.recommendedPower.toLocaleString('vi-VN')}
            </div>
          </div>
          {deployedCount > 0 && (
            <button
              type="button"
              disabled={!unlocked}
              onClick={onStart}
              className="btn-crimson px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-1.5 shadow-lg active:scale-95 transition-transform disabled:opacity-50"
            >
              <Swords className="w-4 h-4" /> Xuất Chiến
            </button>
          )}
        </div>
      </div>

      {/* Enemy 9-slot Preview */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-red-300 font-semibold flex items-center gap-1.5">
            <Shield className="w-4 h-4" /> Trận Hình Địch: {FORMATIONS[stage.formationId].name}
          </span>
          <span className="text-[11px] text-stone-400">← Cột trái là Tiền quân địch</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {ENEMY_GRID_PREVIEW.map((slot) => {
            const enemy = enemyBySlot.get(slot);
            if (!enemy) {
              return (
                <div
                  key={slot}
                  className="h-16 rounded-lg bg-stone-950/40 border border-stone-900 flex items-center justify-center text-stone-700 text-xs"
                >
                  —
                </div>
              );
            }
            const def = GENERALS[enemy.generalId];
            const troop = TROOPS[enemy.troopType ?? def.defaultTroop];
            const activeSkill = enemy.awakened ? def.awakenedSkill : def.baseSkill;
            return (
              <div
                key={slot}
                title={`${activeSkill.name}: ${activeSkill.description}`}
                className="min-h-[76px] rounded-lg bg-red-950/40 border border-red-700/50 p-1.5 flex items-center gap-2 hover:border-amber-400/60 transition-colors"
              >
                <GeneralAvatar
                  generalId={def.id}
                  name={enemy.name ?? def.name}
                  avatarChar={def.avatarChar}
                  accentColor={def.accentColor}
                  borderClass="border-red-500/60"
                  sizeClass="w-10 h-10"
                  textClass="text-sm"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold text-red-100 truncate">
                    {enemy.name ?? def.name}
                  </div>
                  <div className="text-[10px] text-stone-400 flex items-center gap-1">
                    <span>{troop.shortName}</span>
                    <span>•</span>
                    <span>Lv.{enemy.level}</span>
                    {enemy.awakened && <Flame className="w-3 h-3 text-amber-400" />}
                  </div>
                  <div className="text-[10px] text-amber-300/95 truncate mt-0.5 font-medium">
                    ⚡ {activeSkill.name}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rewards */}
      <div className="p-3 rounded-lg bg-stone-950/75 border border-stone-800 space-y-1.5">
        <div className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
          <Gift className="w-4 h-4" /> Chiến Lợi Phẩm (Thắng lần đầu +25%)
        </div>
        <div className="flex flex-wrap gap-3 text-xs text-stone-200">
          <span>
            Bạc:{' '}
            <strong className="text-amber-300">
              +{stage.reward.silver.toLocaleString('vi-VN')}
            </strong>
          </span>
          <span>
            Chiến Công:{' '}
            <strong className="text-sky-300">
              +{stage.reward.merit.toLocaleString('vi-VN')}
            </strong>
          </span>
          <span>
            Uy Danh:{' '}
            <strong className="text-purple-300">
              +{stage.reward.prestige.toLocaleString('vi-VN')}
            </strong>
          </span>
          {stage.reward.gold ? (
            <span>
              Vàng: <strong className="text-yellow-300">+{stage.reward.gold}</strong>
            </span>
          ) : null}
        </div>
        {stage.reward.dropEquipmentIds && stage.reward.dropEquipmentIds.length > 0 && (
          <div className="text-[11px] text-stone-400">
            Có cơ hội rơi ({Math.round((stage.reward.dropChance ?? 0.5) * 100)}%):{' '}
            <span className="text-emerald-300">
              {stage.reward.dropEquipmentIds
                .map((id) => EQUIPMENTS[id]?.name)
                .filter(Boolean)
                .join(', ')}
            </span>
          </div>
        )}
      </div>

      {/* Launch Button */}
      <div className="pt-1">
        {deployedCount === 0 ? (
          <div className="text-xs text-red-400 text-center py-2">
            Bạn chưa xếp võ tướng nào vào Trận Hình 9 Ô!
          </div>
        ) : (
          <button
            type="button"
            disabled={!unlocked}
            onClick={onStart}
            className="btn-crimson w-full py-3 rounded-xl font-bold text-base flex items-center justify-center gap-2 transition-transform active:scale-[0.99] disabled:opacity-50"
          >
            <Swords className="w-5 h-5" />{' '}
            {unlocked ? 'XUẤT CHIẾN NGAY!' : 'Chưa Mở Khóa Ải Này'}
          </button>
        )}
      </div>
    </div>
  );
};
