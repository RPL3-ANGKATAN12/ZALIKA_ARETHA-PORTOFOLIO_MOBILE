import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.anakimut.app',
  appName: 'portofolio',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
