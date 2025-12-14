import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.letterland.app',
  appName: 'LetterLand',
  webDir: 'dist',
  server: {
    // Useful during development for live-reload on device if needed
    androidScheme: 'https'
  }
};

export default config;
