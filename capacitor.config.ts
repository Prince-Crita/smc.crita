import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'in.crita.smc',
  appName: 'SMC',
  webDir: 'out',

  // Production company server — the same /login address the installed app
  // already uses. (The bare ".../smc-task-management" address redirect-loops
  // in the server's nginx, so the app must start at /login.)
  server: {
    url: 'https://server.crita.in/client-trial/smc-task-management/login',
    cleartext: false
  }
};

export default config;