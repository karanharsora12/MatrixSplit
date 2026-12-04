import { Controller, Get } from '@nestjs/common';
import { Public } from '../../common/auth.guard';

@Controller('app')
export class AppVersionController {
  @Public()
  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }

  @Public()
  @Get('version')
  getLatestVersion() {
    return {
      latestVersion: process.env.APP_LATEST_VERSION || '1.0.0',
      minSupportedVersion: process.env.APP_MIN_VERSION || '1.0.0',
      downloadUrl: process.env.APP_DOWNLOAD_URL || '',
      releaseNotes:
        process.env.APP_RELEASE_NOTES ||
        'Bug fixes, UI improvements, and performance enhancements.',
      forceUpdate: process.env.APP_FORCE_UPDATE === 'true',
    };
  }
}
