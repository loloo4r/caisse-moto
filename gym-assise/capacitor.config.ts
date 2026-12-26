import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'fr.magymassise.app',
  appName: 'Ma Gym Assise',
  webDir: 'dist',
  backgroundColor: '#FAF8F5',
  plugins: {
    // Heure et batterie en foncé, lisibles sur le fond crème.
    SystemBars: { style: 'LIGHT', insetsHandling: 'css' },
  },
};

export default config;
