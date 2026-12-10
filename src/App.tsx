import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Coins,
  Crown,
  FlaskConical,
  Grid3X3,
  Settings,
  Shield,
  Sparkles,
  Swords,
  Users,
  Wheat,
} from 'lucide-react';
import { BattleView } from './components/BattleView';
import { CampaignView } from './components/CampaignView';
import { CityView } from './components/CityView';
import { EndgameView } from './components/EndgameView';
import { FactionSelect } from './components/FactionSelect';
import { FormationView } from './components/FormationView';
import { GeneralsView } from './components/GeneralsView';
import { SettingsView } from './components/SettingsView';
import { ALL_STAGES, generateTowerStage } from './data/campaigns';
import { FACTION_META } from './data/generals';
import { simulateBattle } from './engine/combat';
import {
  ActionResponse,
  applyBattleOutcome,
  assignGeneralToSlot,
  awakenGeneral,
  BattleRewardSummary,
  buildEnemyBattleUnits,
  buildPlayerBattleUnits,
  buyShopEquipment,
  changeGeneralTroop,
  collectTax,
  computeTeamPower,
  createInitialSave,
  enhanceEquipment,
  equipItem,
  feastGeneral,
  giftConfidant,
  harvestFood,
  importSaveJson,
  levelUpGeneral,
  loadSave,
  persistSave,
  rebirthGeneral,
  recruitGeneral,
  reforgeEquipment,
  sandboxGrantResources,
  selectFaction,
  setFormation,
  syncCollectionCharges,
  unequipItem,
  upgradeArmySeal,
  upgradeBuilding,
  upgradeTech,
  upgradeTroopTier,
} from './engine/gameLogic';
import {
  ArmySealId,
  BattleResult,
  BuildingId,
  EquipmentSlot,
  FormationId,
  PlayerFaction,
  SaveData,
  StageDef,
  TechId,
  TroopType,
} from './types/game';

type NavTab = 'city' | 'generals' | 'formation' | 'campaign' | 'endgame' | 'settings';

interface ActiveBattleSession {
  key: number;
  stage: StageDef;
  result: BattleResult;
  rewardSummary: BattleRewardSummary | null;
}

const NAV_ITEMS: Array<{ id: NavTab; label: string; icon: React.ReactNode }> = [
  { id: 'city', label: 'Thành Chính', icon: <Building2 className="w-5 h-5" /> },
  { id: 'generals', label: 'Võ Tướng', icon: <Users className="w-5 h-5" /> },
  { id: 'formation', label: 'Trận Hình', icon: <Grid3X3 className="w-5 h-5" /> },
  { id: 'campaign', label: 'Chinh Chiến', icon: <Swords className="w-5 h-5" /> },
  { id: 'endgame', label: 'Bá Nghiệp', icon: <Crown className="w-5 h-5" /> },
  { id: 'settings', label: 'Cài Đặt', icon: <Settings className="w-5 h-5" /> },
];

export default function App() {
  const [save, setSave] = useState<SaveData>(() => loadSave());
  const [activeTab, setActiveTab] = useState<NavTab>('city');
  const [phoneMode, setPhoneMode] = useState<boolean>(false);
  const [toast, setToast] = useState<{ text: string; isError?: boolean } | null>(null);
  const [battleSession, setBattleSession] = useState<ActiveBattleSession | null>(null);

  // Auto-save to localStorage
  useEffect(() => {
    persistSave(save);
  }, [save]);

  // Real-time regeneration for Tax & Harvest charges
  useEffect(() => {
    const timer = window.setInterval(() => {
      setSave((prev) => syncCollectionCharges(prev));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const showToast = useCallback((text: string, isError = false) => {
    setToast({ text, isError });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(t);
  }, [toast]);

  const applyAction = useCallback(
    (res: ActionResponse) => {
      if (res.error) {
        showToast(res.error, true);
        return;
      }
      setSave(res.save);
      if (res.message) showToast(res.message, false);
    },
    [showToast]
  );

  const teamPower = useMemo(() => computeTeamPower(save), [save]);

  const startStageBattle = useCallback(
    (stage: StageDef, currentSave: SaveData) => {
      const playerUnits = buildPlayerBattleUnits(currentSave);
      if (playerUnits.length === 0) {
        showToast('Hãy xếp ít nhất 1 võ tướng vào Trận Hình 9 Ô trước khi xuất chiến!', true);
        return;
      }
      const enemyUnits = buildEnemyBattleUnits(stage);
      const result = simulateBattle(playerUnits, enemyUnits);
      const { save: updatedSave, rewardSummary } = applyBattleOutcome(currentSave, stage, result);

      setSave(updatedSave);
      setBattleSession({
        key: Date.now(),
        stage,
        result,
        rewardSummary,
      });
    },
    [showToast]
  );

  const getNextStage = useCallback((stage: StageDef): StageDef | null => {
    if (stage.chapterId === 'trial_tower') {
      const floor = Number(stage.id.replace('tower_f', ''));
      return generateTowerStage(floor + 1);
    }
    const idx = ALL_STAGES.findIndex((s) => s.id === stage.id);
    if (idx >= 0 && idx + 1 < ALL_STAGES.length) {
      return ALL_STAGES[idx + 1];
    }
    return null;
  }, []);

  // First-time Faction selection screen
  if (!save.faction) {
    return (
      <FactionSelect
        onSelect={(faction: PlayerFaction, name: string) => {
          const initialized = selectFaction(save, faction, name);
          setSave(initialized);
          showToast(`Chào mừng ${initialized.playerName} gia nhập ${FACTION_META[faction].fullName}!`);
        }}
      />
    );
  }

  const factionMeta = FACTION_META[save.faction];
  const nextStageForBattle = battleSession ? getNextStage(battleSession.stage) : null;

  return (
    <div
      className={`min-h-screen bg-stone-950 text-stone-100 flex flex-col ${
        phoneMode
          ? 'max-w-[430px] mx-auto border-x border-amber-700/40 shadow-2xl relative'
          : 'md:flex-row'
      }`}
    >
      {/* ================= PC LEFT SIDEBAR (>= 768px) ================= */}
      <aside
        className={`${
          phoneMode ? 'hidden' : 'hidden md:flex'
        } md:flex-col md:w-48 lg:w-52 bg-stone-900/95 border-r border-amber-700/35 shrink-0 sticky top-0 h-screen`}
      >
        <div className="p-3 border-b border-stone-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-800 to-red-950 border border-amber-500/80 flex items-center justify-center font-serif font-black text-base text-amber-200 shadow">
              龍
            </div>
            <div className="min-w-0">
              <div className="font-serif font-bold text-sm text-amber-200 tracking-wide leading-tight">
                NGỌA LONG LITE
              </div>
              <div className="text-[11px] text-stone-400 truncate">
                {save.playerName} •{' '}
                <span style={{ color: factionMeta.color }} className="font-bold">
                  {factionMeta.fullName}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-2 px-2 py-1.5 rounded-lg bg-stone-950/80 border border-amber-600/30 flex items-center justify-between text-xs">
            <span className="text-stone-400 flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-amber-400" /> Lực Chiến
            </span>
            <span className="font-bold text-amber-300">{teamPower.toLocaleString('vi-VN')}</span>
          </div>
        </div>

        <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-2.5 transition-all ${
                  active
                    ? 'bg-gradient-to-r from-amber-600/30 to-red-900/30 border border-amber-500/60 text-amber-100 shadow'
                    : 'text-stone-400 hover:text-stone-100 hover:bg-stone-800/70 border border-transparent'
                }`}
              >
                <span className={active ? 'text-amber-400' : 'text-stone-500'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-stone-800 text-[11px] text-stone-500 space-y-1">
          <div>Phủ Thành Chủ: Lv.{save.buildings.main_hall}</div>
          <div>Tháp Thí Luyện: Tầng {save.towerFloor}</div>
        </div>
      </aside>

      {/* ================= MAIN AREA ================= */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Resource Bar */}
        <header className="sticky top-0 z-40 bg-stone-900/95 backdrop-blur border-b border-amber-700/35 px-2.5 sm:px-4 py-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Mobile compact title */}
            <div className={`flex ${phoneMode ? '' : 'md:hidden'} items-center gap-2`}>
              <div className="w-8 h-8 rounded-lg bg-red-900 border border-amber-500 flex items-center justify-center font-serif font-bold text-amber-200 text-base">
                龍
              </div>
              <div>
                <div className="text-xs font-bold text-amber-200 leading-tight">
                  {save.playerName}{' '}
                  <span style={{ color: factionMeta.color }}>({factionMeta.name})</span>
                </div>
                <div className="text-[10px] text-amber-300 font-semibold">
                  LC: {teamPower.toLocaleString('vi-VN')}
                </div>
              </div>
            </div>

            {/* Resource Pills */}
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5 text-[11px] sm:text-xs ml-auto md:ml-0">
              <div
                className="px-2.5 py-1 rounded-lg bg-stone-950/90 border border-amber-600/35 flex items-center gap-1.5"
                title="Bạc (Nâng cấp công trình, cường hóa trang bị, chiêu mộ)"
              >
                <Coins className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-stone-400 hidden sm:inline">Bạc:</span>
                <strong className="text-amber-200">{save.resources.silver.toLocaleString('vi-VN')}</strong>
              </div>
              <div
                className="px-2.5 py-1 rounded-lg bg-stone-950/90 border border-sky-600/35 flex items-center gap-1.5"
                title="Chiến Công (Luyện cấp tướng & Nghiên cứu Học Viện)"
              >
                <Swords className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-stone-400 hidden sm:inline">Chiến Công:</span>
                <strong className="text-sky-200">{save.resources.merit.toLocaleString('vi-VN')}</strong>
              </div>
              <div
                className="px-2.5 py-1 rounded-lg bg-stone-950/90 border border-purple-600/35 flex items-center gap-1.5"
                title="Uy Danh (Chiêu mộ danh tướng tại Quán Rượu)"
              >
                <Crown className="w-3.5 h-3.5 text-purple-400" />
                <span className="text-stone-400 hidden sm:inline">Uy Danh:</span>
                <strong className="text-purple-200">{save.resources.prestige.toLocaleString('vi-VN')}</strong>
              </div>
              <div
                className="px-2.5 py-1 rounded-lg bg-stone-950/90 border border-lime-600/30 flex items-center gap-1.5"
                title="Lương Thảo"
              >
                <Wheat className="w-3.5 h-3.5 text-lime-400" />
                <span className="text-stone-400 hidden sm:inline">Lương:</span>
                <strong className="text-lime-200">{save.resources.food.toLocaleString('vi-VN')}</strong>
              </div>
              <div
                className="px-2.5 py-1 rounded-lg bg-stone-950/90 border border-yellow-500/40 flex items-center gap-1.5"
                title="Vàng"
              >
                <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
                <strong className="text-yellow-200">{save.resources.gold.toLocaleString('vi-VN')}</strong>
              </div>

              {save.sandboxMode && (
                <button
                  type="button"
                  onClick={() => applyAction(sandboxGrantResources(save))}
                  className="px-2.5 py-1 rounded-lg bg-purple-700 hover:bg-purple-600 border border-purple-400 text-white font-bold flex items-center gap-1"
                  title="Cộng nhanh tài nguyên Sandbox"
                >
                  <FlaskConical className="w-3.5 h-3.5" /> +Sandbox
                </button>
              )}

              <button
                type="button"
                onClick={() => setPhoneMode((p) => !p)}
                className={`hidden md:flex px-2.5 py-1 rounded-lg border text-xs font-semibold items-center gap-1 transition-colors ${
                  phoneMode
                    ? 'bg-amber-600/30 border-amber-400 text-amber-200'
                    : 'bg-stone-800 hover:bg-stone-700 border-stone-600 text-stone-200'
                }`}
                title="Chuyển đổi khung nhìn Máy tính / Điện thoại dọc"
              >
                {phoneMode ? '🖥️ PC' : '📱 Điện thoại'}
              </button>
            </div>
          </div>
        </header>

        {/* Main View Content */}
        <main className={`flex-1 px-2.5 pt-2 sm:px-4 sm:pt-3 ${phoneMode ? 'pb-24' : 'pb-24 md:pb-8'} max-w-6xl w-full mx-auto`}>
          {activeTab === 'city' && (
            <CityView
              save={save}
              onUpgradeBuilding={(id: BuildingId) => applyAction(upgradeBuilding(save, id))}
              onCollectTax={() => applyAction(collectTax(save))}
              onHarvestFood={() => applyAction(harvestFood(save))}
              onUpgradeTech={(id: TechId) => applyAction(upgradeTech(save, id))}
            />
          )}

          {activeTab === 'generals' && (
            <GeneralsView
              save={save}
              onRecruit={(id: string) => applyAction(recruitGeneral(save, id))}
              onLevelUp={(id: string, times: number) => applyAction(levelUpGeneral(save, id, times))}
              onChangeTroop={(id: string, troop: TroopType) =>
                applyAction(changeGeneralTroop(save, id, troop))
              }
              onAwaken={(id: string) => applyAction(awakenGeneral(save, id))}
              onEquip={(genId: string, uid: string) => applyAction(equipItem(save, genId, uid))}
              onUnequip={(genId: string, slot: EquipmentSlot) =>
                applyAction(unequipItem(save, genId, slot))
              }
              onEnhance={(uid: string, times: number) => applyAction(enhanceEquipment(save, uid, times))}
              onBuyEquip={(defId: string) => applyAction(buyShopEquipment(save, defId))}
            />
          )}

          {activeTab === 'formation' && (
            <FormationView
              save={save}
              onSelectFormation={(fId: FormationId) => applyAction(setFormation(save, fId))}
              onAssignSlot={(slot: number, genId: string | null) =>
                applyAction(assignGeneralToSlot(save, slot, genId))
              }
            />
          )}

          {activeTab === 'campaign' && (
            <CampaignView
              save={save}
              onStartBattle={(stage: StageDef) => startStageBattle(stage, save)}
            />
          )}

          {activeTab === 'endgame' && (
            <EndgameView
              save={save}
              onUpgradeSeal={(sealId: ArmySealId) => applyAction(upgradeArmySeal(save, sealId))}
              onGiftConfidant={(cid: string) => applyAction(giftConfidant(save, cid))}
              onReforgeEquip={(uid: string) => applyAction(reforgeEquipment(save, uid))}
              onChallengeArena={(stage: StageDef) => startStageBattle(stage, save)}
              onUpgradeTroopTier={(gid: string) => applyAction(upgradeTroopTier(save, gid))}
              onRebirthGeneral={(gid: string) => applyAction(rebirthGeneral(save, gid))}
              onFeastGeneral={(gid: string) => applyAction(feastGeneral(save, gid))}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              save={save}
              onToggleSandbox={() => {
                const next = { ...save, sandboxMode: !save.sandboxMode };
                setSave(next);
                showToast(
                  next.sandboxMode
                    ? 'Đã BẬT Chế độ Sandbox! Bạn có thể cộng tài nguyên tự do.'
                    : 'Đã TẮT Chế độ Sandbox.'
                );
              }}
              onSandboxGrant={() => applyAction(sandboxGrantResources(save))}
              onImportSave={(jsonText: string) => {
                const res = importSaveJson(jsonText);
                if (res.error || !res.save) {
                  showToast(res.error ?? 'Nhập save thất bại.', true);
                } else {
                  setSave(res.save);
                  showToast('Khôi phục dữ liệu Save JSON thành công!');
                }
              }}
              onResetSave={() => {
                const fresh = createInitialSave();
                setSave(fresh);
                setActiveTab('city');
                showToast('Đã đặt lại dữ liệu về trạng thái ban đầu.');
              }}
            />
          )}
          <div className={phoneMode ? 'h-16' : 'h-16 md:hidden'} aria-hidden="true" />
        </main>
      </div>

      {/* ================= MOBILE BOTTOM NAVIGATION (< 768px or phoneMode) ================= */}
      <nav
        className={`${
          phoneMode ? 'fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px]' : 'md:hidden fixed bottom-0 inset-x-0'
        } z-40 bg-stone-900/95 backdrop-blur border-t border-amber-700/45 grid grid-cols-6 px-1 py-1`}
      >
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1 rounded-lg transition-colors ${
                active ? 'text-amber-300 bg-amber-950/45' : 'text-stone-400'
              }`}
            >
              {item.icon}
              <span className="text-[10px] font-semibold mt-0.5 leading-none">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* ================= TOAST FEEDBACK ================= */}
      {toast && (
        <div className="fixed top-14 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl shadow-2xl border text-xs sm:text-sm font-semibold max-w-[90vw] text-center pointer-events-none transition-all bg-stone-900/95 border-amber-500/60 text-amber-100">
          <span className={toast.isError ? 'text-red-300' : 'text-amber-200'}>{toast.text}</span>
        </div>
      )}

      {/* ================= FULLSCREEN BATTLE OVERLAY ================= */}
      {battleSession && (
        <div className={phoneMode ? 'fixed inset-0 z-50 bg-black/90 flex justify-center' : ''}>
          <div className={phoneMode ? 'w-full max-w-[430px] h-full relative overflow-hidden border-x border-amber-700/40' : ''}>
            <BattleView
              key={battleSession.key}
              stage={battleSession.stage}
              result={battleSession.result}
              rewardSummary={battleSession.rewardSummary}
              onClose={() => setBattleSession(null)}
              onRematch={() => startStageBattle(battleSession.stage, save)}
              hasNextStage={Boolean(nextStageForBattle)}
              onNextStage={
                nextStageForBattle
                  ? () => startStageBattle(nextStageForBattle, save)
                  : undefined
              }
            />
          </div>
        </div>
      )}
    </div>
  );
}
