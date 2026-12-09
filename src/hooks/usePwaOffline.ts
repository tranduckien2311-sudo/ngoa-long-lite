import { useCallback, useEffect, useRef, useState } from 'react';

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export interface OfflineManifest {
  version: string;
  assets: string[];
}

export interface UsePwaOfflineReturn {
  isOnline: boolean;
  isStandalone: boolean;
  canInstall: boolean;
  triggerInstall: () => Promise<boolean>;
  cachedCount: number;
  totalAssets: number;
  isCaching: boolean;
  progressPct: number;
  cacheError: string | null;
  downloadAllForOffline: () => Promise<void>;
}

const MANIFEST_URL = './offline-manifest.json';
const CACHE_PREFIX = 'ngoa-long-lite-';
const BATCH_SIZE = 8;

function getInitialOnlineStatus(): boolean {
  if (typeof navigator === 'undefined') {
    return true;
  }
  return navigator.onLine;
}

function getStandaloneStatus(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const mediaStandalone = window.matchMedia('(display-mode: standalone)').matches;
  const iosStandalone =
    (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
  return mediaStandalone || iosStandalone;
}

function calculateProgress(cached: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return Math.min(100, Math.round((cached / total) * 100));
}

function parseManifest(data: unknown): OfflineManifest {
  if (typeof data !== 'object' || data === null) {
    throw new Error('Dữ liệu offline-manifest.json không hợp lệ.');
  }

  const record = data as Record<string, unknown>;
  const version = typeof record.version === 'string' ? record.version.trim() : '';

  if (!Array.isArray(record.assets)) {
    throw new Error('Thiếu danh sách assets trong offline-manifest.json.');
  }

  const uniqueAssets = Array.from(
    new Set(
      record.assets.filter(
        (item): item is string => typeof item === 'string' && item.trim().length > 0
      )
    )
  );

  return {
    version,
    assets: uniqueAssets,
  };
}

async function fetchOfflineManifest(): Promise<OfflineManifest> {
  const manifestFullUrl = new URL(MANIFEST_URL, window.location.href).href;

  try {
    const response = await fetch(manifestFullUrl, { cache: 'no-cache' });
    if (response.ok) {
      const json: unknown = await response.json();
      return parseManifest(json);
    }
  } catch {
    // Fallback to Cache Storage when offline
  }

  if ('caches' in window) {
    const cachedResponse = await window.caches.match(manifestFullUrl);
    if (cachedResponse) {
      const json: unknown = await cachedResponse.json();
      return parseManifest(json);
    }
  }

  throw new Error('Không thể tải offline-manifest.json.');
}

async function resolveCacheName(version: string): Promise<string> {
  const keys = await window.caches.keys();
  const preferredName = version ? `${CACHE_PREFIX}${version}` : '';

  if (preferredName && keys.includes(preferredName)) {
    return preferredName;
  }

  if (preferredName) {
    return preferredName;
  }

  const existingAppCache = keys.find((key) => key.startsWith(CACHE_PREFIX));
  if (existingAppCache) {
    return existingAppCache;
  }

  return keys[0] ?? `${CACHE_PREFIX}offline`;
}

export function usePwaOffline(): UsePwaOfflineReturn {
  const [isOnline, setIsOnline] = useState<boolean>(getInitialOnlineStatus);
  const [isStandalone, setIsStandalone] = useState<boolean>(getStandaloneStatus);
  const [canInstall, setCanInstall] = useState<boolean>(false);

  const [cachedCount, setCachedCount] = useState<number>(0);
  const [totalAssets, setTotalAssets] = useState<number>(0);
  const [isCaching, setIsCaching] = useState<boolean>(false);
  const [progressPct, setProgressPct] = useState<number>(0);
  const [cacheError, setCacheError] = useState<string | null>(null);

  const deferredPromptRef = useRef<BeforeInstallPromptEvent | null>(null);
  const isCachingRef = useRef<boolean>(false);
  const isMountedRef = useRef<boolean>(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  // Track online / offline status
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleOnline = (): void => setIsOnline(true);
    const handleOffline = (): void => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Track standalone display-mode
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(display-mode: standalone)');
    const handleChange = (): void => {
      setIsStandalone(getStandaloneStatus());
    };

    handleChange();
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  // Listen for PWA install prompt & appinstalled
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleBeforeInstallPrompt = (event: Event): void => {
      event.preventDefault();
      deferredPromptRef.current = event as BeforeInstallPromptEvent;
      setCanInstall(true);
    };

    const handleAppInstalled = (): void => {
      deferredPromptRef.current = null;
      setCanInstall(false);
      setIsStandalone(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const triggerInstall = useCallback(async (): Promise<boolean> => {
    const promptEvent = deferredPromptRef.current;
    if (!promptEvent) {
      return false;
    }

    try {
      await promptEvent.prompt();
      const { outcome } = await promptEvent.userChoice;
      deferredPromptRef.current = null;
      if (isMountedRef.current) {
        setCanInstall(false);
      }
      return outcome === 'accepted';
    } catch {
      deferredPromptRef.current = null;
      if (isMountedRef.current) {
        setCanInstall(false);
      }
      return false;
    }
  }, []);

  // Check existing offline cache status on mount
  useEffect(() => {
    if (typeof window === 'undefined' || !('caches' in window)) {
      return;
    }

    let cancelled = false;

    const inspectExistingCache = async (): Promise<void> => {
      try {
        const manifest = await fetchOfflineManifest();
        if (cancelled || !isMountedRef.current) {
          return;
        }

        const total = manifest.assets.length;
        setTotalAssets(total);

        if (total === 0) {
          setCachedCount(0);
          setProgressPct(0);
          return;
        }

        let matchedCount = 0;

        for (let i = 0; i < total; i += BATCH_SIZE) {
          const batch = manifest.assets.slice(i, i + BATCH_SIZE);
          const checks = await Promise.all(
            batch.map(async (asset) => {
              const resolvedUrl = new URL(asset, window.location.href).href;
              const hit = await window.caches.match(resolvedUrl);
              return hit !== undefined;
            })
          );

          for (const isHit of checks) {
            if (isHit) {
              matchedCount += 1;
            }
          }
        }

        if (!cancelled && isMountedRef.current) {
          setCachedCount(matchedCount);
          setProgressPct(calculateProgress(matchedCount, total));
        }
      } catch {
        // Silent fail on mount check if manifest is unreachable
      }
    };

    void inspectExistingCache();

    return () => {
      cancelled = true;
    };
  }, []);

  const downloadAllForOffline = useCallback(async (): Promise<void> => {
    if (isCachingRef.current) {
      return;
    }

    if (typeof window === 'undefined' || !('caches' in window)) {
      setCacheError('Trình duyệt hiện tại không hỗ trợ Cache Storage.');
      return;
    }

    isCachingRef.current = true;
    setIsCaching(true);
    setCacheError(null);

    try {
      const manifest = await fetchOfflineManifest();
      const { version, assets } = manifest;
      const total = assets.length;

      if (isMountedRef.current) {
        setTotalAssets(total);
      }

      if (total === 0) {
        if (isMountedRef.current) {
          setCachedCount(0);
          setProgressPct(100);
        }
        return;
      }

      const cacheName = await resolveCacheName(version);
      const cache = await window.caches.open(cacheName);

      // Persist manifest itself into cache so future offline launches can inspect it
      try {
        const manifestUrl = new URL(MANIFEST_URL, window.location.href).href;
        const manifestRes = await fetch(manifestUrl, { cache: 'no-cache' });
        if (manifestRes.ok) {
          await cache.put(manifestUrl, manifestRes.clone());
        }
      } catch {
        // Ignore if manifest caching fails
      }

      let completedCount = 0;
      const missingUrls: string[] = [];

      // Partition already-cached vs uncached assets in batches of 8
      for (let i = 0; i < total; i += BATCH_SIZE) {
        const batch = assets.slice(i, i + BATCH_SIZE);
        await Promise.all(
          batch.map(async (asset) => {
            const resolvedUrl = new URL(asset, window.location.href).href;
            const inTargetCache = await cache.match(resolvedUrl);
            if (inTargetCache) {
              completedCount += 1;
              return;
            }

            const inAnyCache = await window.caches.match(resolvedUrl);
            if (inAnyCache) {
              await cache.put(resolvedUrl, inAnyCache.clone());
              completedCount += 1;
              return;
            }

            missingUrls.push(resolvedUrl);
          })
        );

        if (isMountedRef.current) {
          setCachedCount(completedCount);
          setProgressPct(calculateProgress(completedCount, total));
        }
      }

      const failedUrls: string[] = [];

      // Download remaining assets in batches of 8 with realtime progress updates
      for (let i = 0; i < missingUrls.length; i += BATCH_SIZE) {
        const batch = missingUrls.slice(i, i + BATCH_SIZE);
        await Promise.all(
          batch.map(async (url) => {
            try {
              const response = await fetch(url, { cache: 'no-cache' });
              if (!response.ok && response.type !== 'opaque') {
                failedUrls.push(url);
                return;
              }
              await cache.put(url, response.clone());
              completedCount += 1;

              if (isMountedRef.current) {
                setCachedCount(completedCount);
                setProgressPct(calculateProgress(completedCount, total));
              }
            } catch {
              failedUrls.push(url);
            }
          })
        );
      }

      if (isMountedRef.current) {
        setCachedCount(completedCount);
        setProgressPct(calculateProgress(completedCount, total));
        if (failedUrls.length > 0) {
          setCacheError(
            `Không thể tải ${failedUrls.length}/${total} tệp. Vui lòng kiểm tra kết nối mạng và thử lại.`
          );
        }
      }
    } catch (error: unknown) {
      if (isMountedRef.current) {
        const message =
          error instanceof Error
            ? error.message
            : 'Đã xảy ra lỗi không xác định khi tải bộ đệm Offline.';
        setCacheError(message);
      }
    } finally {
      isCachingRef.current = false;
      if (isMountedRef.current) {
        setIsCaching(false);
      }
    }
  }, []);

  return {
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
  };
}

export default usePwaOffline;
