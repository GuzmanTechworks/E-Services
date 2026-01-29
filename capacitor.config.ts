import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'PGC E-Services',
  webDir: 'www',
  plugins: {
    StatusBar: {
      overlaysWebView: false,
      style: 'DARK'
    },
    SplashScreen: {
    launchShowDuration: 2000,
    backgroundColor: "#ffffff",
    androidScaleType: "CENTER_CROP",
    showSpinner: true
  }
  }
};

export default config;
