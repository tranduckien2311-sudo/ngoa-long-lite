import React, { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FlaskConical,
  Gift,
  Loader2,
  RotateCcw,
  Settings,
  Smartphone,
  Upload,
  Wifi,
  WifiOff,
} from 'lucide-react';
import { exportSaveJson } from '../engine/gameLogic';
import { usePwaOffline } from '../hooks/usePwaOffline';
import { SaveData } from '../types/game';

interface SettingsViewProps {
  save: SaveData;
  onToggleSandbox: () => void;
  onSandboxGrant: () => void;
  onImportSave: (jsonText: string) => void;
  onResetSave: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  save,
  onToggleSandbox,
  onSandboxGrant,
  onImportSave,
  onResetSave,
}) => {
  const [importText, setImportText] = useState('');
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const {
    isOnline,
    isStandalone,
    canInstall,
    triggerInstall,
    cachedCount,
    totalAssets,
    isCaching,
    progressPct,
    cacheError,
    downloadAllForOffline,
  } = usePwaOffline();

  const isOfflineReady = totalAssets > 0 && cachedCount >= totalAssets;

  const handleCopyExport = async () => {
    const json = exportSaveJson(save);
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setImportText(json);
    }
  };

  const handleDownloadJson = () => {
    const json = exportSaveJson(save);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ngoa-long-lite-save-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImportSave(reader.result);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-4 max-w-3xl">
      {/* PWA & 100% Offline Mode */}
      <div className="panel-ancient rounded-xl p-4 sm:p-5 border border-teal-500/40 bg-gradient-to-br from-teal-950/40 via-stone-950/80 to-amber-950/30 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-serif font-bold text-teal-200 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-teal-400 shrink-0" />
              Chế Độ Chơi Offline 100% & Cài Đặt App (PWA)
            </h2>
            <p className="text-xs text-stone-400 mt-1">
              Lưu sẵn toàn bộ tài nguyên trò chơi vào thiết bị để chơi mượt mà không cần mạng Internet.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {isOnline ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-950/80 border border-emerald-500/50 text-emerald-300">
                <Wifi className="w-3.5 h-3.5" />
                Trực tuyến
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-orange-950/80 border border-orange-500/50 text-orange-300">
                <WifiOff className="w-3.5 h-3.5" />
                Đang Offline — Chơi bình thường
              </span>
            )}

            {isStandalone && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-950/80 border border-teal-400/50 text-teal-200">
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                Đã cài App
              </span>
            )}
          </div>
        </div>

        {/* Offline Cache Progress */}
        <div className="rounded-lg bg-stone-950/70 border border-stone-800 p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-stone-300 font-medium">Bộ đệm dữ liệu Offline</span>
            <span className="font-mono font-semibold text-teal-200">
              {cachedCount} / {totalAssets} tệp đã lưu cục bộ
              {totalAssets > 0 ? ` (${progressPct}%)` : ''}
            </span>
          </div>

          {(isCaching || isOfflineReady || totalAssets > 0) && (
            <div className="w-full h-2.5 rounded-full bg-stone-900 border border-stone-800 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  isCaching || isOfflineReady
                    ? 'bg-gradient-to-r from-teal-500 to-emerald-400 shadow-[0_0_10px_rgba(20,184,166,0.5)]'
                    : 'bg-teal-700/70'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}

          {cacheError && (
            <p className="text-xs text-rose-400 flex items-center gap-1.5 pt-0.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0" />
              <span>{cacheError}</span>
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            disabled={isCaching || isOfflineReady}
            onClick={() => {
              void downloadAllForOffline();
            }}
            className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold border flex items-center gap-2 transition-all active:scale-95 disabled:active:scale-100 ${
              isOfflineReady && !isCaching
                ? 'bg-emerald-900/60 border-emerald-400/60 text-emerald-200 cursor-default'
                : 'bg-gradient-to-r from-teal-700 to-emerald-700 hover:from-teal-600 hover:to-emerald-600 border-teal-400/50 text-white disabled:opacity-70'
            }`}
          >
            {isCaching ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Đang tải dữ liệu Offline... {progressPct}%
              </>
            ) : isOfflineReady ? (
              <>
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                Đã sẵn sàng 100% Offline ✓
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Tải trước 100% dữ liệu Offline
              </>
            )}
          </button>

          {canInstall && (
            <button
              type="button"
              onClick={() => {
                void triggerInstall();
              }}
              className="btn-gold px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg shadow-amber-900/30 active:scale-95 transition-transform"
            >
              <Smartphone className="w-4 h-4" />
              Cài đặt App ra Màn hình chính
            </button>
          )}
        </div>

        {/* 2-line Install Guide */}
        <div className="rounded-lg bg-stone-950/60 border border-stone-800/90 px-3 py-2.5 text-xs text-stone-300 space-y-1">
          <p>
            <strong className="text-amber-200">Android Chrome:</strong>{' '}
            <em className="text-stone-400">Menu 3 chấm → Cài đặt ứng dụng</em>
          </p>
          <p>
            <strong className="text-amber-200">iPhone Safari:</strong>{' '}
            <em className="text-stone-400">Nút Chia sẻ → Thêm vào Màn hình chính</em>
          </p>
        </div>
      </div>

      <div className="panel-ancient rounded-xl p-4 sm:p-5">
        <h2 className="text-lg font-serif font-bold text-amber-200 flex items-center gap-2">
          <Settings className="w-5 h-5 text-amber-400" /> Cài Đặt & Quản Lý Dữ Liệu
        </h2>
        <p className="text-xs text-stone-400 mt-1">
          Tiến độ chơi được tự động lưu vào trình duyệt (localStorage) và hoạt động 100% offline.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
          <div className="p-2.5 rounded-lg bg-stone-950/70 border border-stone-800">
            <div className="text-[11px] text-stone-400">Tổng trận đánh</div>
            <div className="text-lg font-bold text-stone-100">{save.totalBattles}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-stone-950/70 border border-stone-800">
            <div className="text-[11px] text-stone-400">Trận thắng</div>
            <div className="text-lg font-bold text-emerald-400">{save.totalWins}</div>
          </div>
          <div className="p-2.5 rounded-lg bg-stone-950/70 border border-stone-800">
            <div className="text-[11px] text-stone-400">Ải đã vượt</div>
            <div className="text-lg font-bold text-amber-300">
              {Object.keys(save.clearedStages).length} / 16
            </div>
          </div>
          <div className="p-2.5 rounded-lg bg-stone-950/70 border border-stone-800">
            <div className="text-[11px] text-stone-400">Tháp Thí Luyện</div>
            <div className="text-lg font-bold text-purple-300">Tầng {save.towerFloor}</div>
          </div>
        </div>
      </div>

      {/* Sandbox Mode */}
      <div className="panel-ancient rounded-xl p-4 sm:p-5 border-purple-500/40">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h3 className="font-bold text-purple-200 flex items-center gap-2 text-sm sm:text-base">
              <FlaskConical className="w-5 h-5 text-purple-400" /> Chế Độ Sandbox (Thử Nghiệm Đội Hình)
            </h3>
            <p className="text-xs text-stone-400 mt-0.5">
              Bật để tự do cộng Bạc, Chiến Công, Uy Danh, Vàng — dễ dàng chiêu mộ 18 danh tướng, Đốn Ngộ và test mọi trận pháp 9 ô!
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleSandbox}
            className={`px-4 py-2 rounded-lg text-xs font-bold border transition-colors shrink-0 ${
              save.sandboxMode
                ? 'bg-purple-600 border-purple-400 text-white'
                : 'bg-stone-800 border-stone-700 text-stone-300 hover:bg-stone-700'
            }`}
          >
            {save.sandboxMode ? 'ĐANG BẬT' : 'ĐANG TẮT'}
          </button>
        </div>

        {save.sandboxMode && (
          <div className="mt-4 pt-3 border-t border-stone-800 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onSandboxGrant}
              className="px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-gradient-to-r from-purple-700 to-amber-700 hover:from-purple-600 hover:to-amber-600 border border-amber-400/50 text-white flex items-center gap-2 active:scale-95 transition-transform"
            >
              <Gift className="w-4 h-4" /> Cộng Tài Nguyên (+50k Bạc, +30k Chiến Công, +4k Uy Danh, +1k Vàng)
            </button>
          </div>
        )}
      </div>

      {/* Export / Import JSON */}
      <div className="panel-ancient rounded-xl p-4 sm:p-5 space-y-3">
        <h3 className="font-bold text-amber-200 text-sm sm:text-base">Sao Lưu & Khôi Phục (JSON)</h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopyExport}
            className="btn-gold px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Đã Sao Chép JSON!' : 'Sao Chép Save JSON'}
          </button>
          <button
            type="button"
            onClick={handleDownloadJson}
            className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-stone-800 hover:bg-stone-700 border border-stone-600 text-stone-200 flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" /> Tải File .JSON
          </button>
          <label className="px-3.5 py-2 rounded-lg text-xs font-semibold bg-stone-800 hover:bg-stone-700 border border-stone-600 text-stone-200 flex items-center gap-1.5 cursor-pointer">
            <Upload className="w-4 h-4" /> Nhập Từ File .JSON
            <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        <div className="space-y-2 pt-2">
          <label className="block text-xs text-stone-400">Hoặc dán trực tiếp chuỗi Save JSON vào đây:</label>
          <textarea
            rows={4}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder='{"version": 1, "playerName": ...}'
            className="w-full p-2.5 rounded-lg bg-stone-950 border border-stone-700 text-xs font-mono text-stone-200 focus:border-amber-500 focus:outline-none"
          />
          <button
            type="button"
            disabled={!importText.trim()}
            onClick={() => {
              onImportSave(importText);
              setImportText('');
            }}
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-sky-700 hover:bg-sky-600 disabled:opacity-40 text-white"
          >
            Khôi Phục Từ Chuỗi JSON
          </button>
        </div>
      </div>

      {/* PWA Tip + Reset */}
      <div className="panel-ancient rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-2.5 text-xs text-stone-300">
          <Smartphone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong className="text-amber-200">Cài đặt lên điện thoại (PWA Offline):</strong>
            <p className="text-stone-400 mt-0.5">
              Trên Android (Chrome) chọn "Cài đặt ứng dụng / Thêm vào màn hình chính"; trên iOS (Safari) chọn Chia sẻ → "Thêm vào MH chính" để chơi offline như app gốc!
            </p>
          </div>
        </div>
        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="btn-crimson px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Chơi Lại Từ Đầu
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setConfirmReset(false);
                  onResetSave();
                }}
                className="btn-crimson px-3 py-2 rounded-lg text-xs font-bold"
              >
                Xác Nhận Xóa Save
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-3 py-2 rounded-lg text-xs bg-stone-800 text-stone-300"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
