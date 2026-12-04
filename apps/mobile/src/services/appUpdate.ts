import { Linking } from 'react-native';
import Constants from 'expo-constants';
import * as Updates from 'expo-updates';
import { apiClient } from './api';
import { dialog } from '../lib/dialog';

export const CURRENT_APP_VERSION =
  Constants.expoConfig?.version || '1.0.0';

export interface AppVersionResponse {
  latestVersion: string;
  minSupportedVersion: string;
  downloadUrl: string;
  releaseNotes: string;
  forceUpdate: boolean;
}

function compareSemver(a: string, b: string): number {
  const pa = a.split('.').map((n) => parseInt(n, 10) || 0);
  const pb = b.split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);

  for (let i = 0; i < len; i++) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

export async function checkForAppUpdate(options?: {
  silent?: boolean;
}): Promise<void> {
  const silent = options?.silent ?? true;

  try {
    // 1. Check EAS / Expo OTA update when running in a built binary
    if (!__DEV__ && Updates.isEnabled) {
      try {
        const ota = await Updates.checkForUpdateAsync();
        if (ota.isAvailable) {
          dialog.update(
            'Update Ready',
            'A new app update is available. Download and restart MatrixSplit to apply it immediately.',
            async () => {
              await Updates.fetchUpdateAsync();
              await Updates.reloadAsync();
            },
            { updateLabel: 'Download & Restart' }
          );
          return;
        }
      } catch (otaErr) {
        console.warn('[AppUpdate] OTA check skipped:', otaErr);
      }
    }

    // 2. Check backend for newer native APK build release
    const res = await apiClient.get<AppVersionResponse>('/app/version', {
      timeout: 8000,
    });
    const info = res.data;

    const hasNewerApk =
      Boolean(info?.latestVersion) &&
      compareSemver(info.latestVersion, CURRENT_APP_VERSION) > 0 &&
      Boolean(info?.downloadUrl);

    if (hasNewerApk) {
      const belowMin =
        Boolean(info.minSupportedVersion) &&
        compareSemver(CURRENT_APP_VERSION, info.minSupportedVersion) < 0;
      const force = Boolean(info.forceUpdate || belowMin);

      dialog.update(
        `New Build Available (v${info.latestVersion})`,
        info.releaseNotes ||
          'A newer version of MatrixSplit is ready to download and install.',
        async () => {
          await Linking.openURL(info.downloadUrl);
        },
        { force, updateLabel: 'Update Now' }
      );
      return;
    }

    if (!silent) {
      dialog.info(
        'Up to Date',
        `You are running MatrixSplit v${CURRENT_APP_VERSION}, the latest available version.`
      );
    }
  } catch (err) {
    console.warn('[AppUpdate] Version check error:', err);
    if (!silent) {
      dialog.error(
        'Update Check Failed',
        'Could not reach the update server. Check your connection and try again.'
      );
    }
  }
}
