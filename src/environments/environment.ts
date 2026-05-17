import type { QuickLoginAccount } from './environment.types';

/**
 * Cambiá `githubUsername` por tu usuario de GitHub para la página "Quién soy".
 * En producción, configurá también Supabase (mismo proyecto que en desarrollo o uno de prod).
 */
export const environment = {
  production: true,
  githubUsername: 'Matienli',
  githubApiBaseUrl: 'https://api.github.com',
  supabaseUrl: '',
  supabaseAnonKey: '',
  quickLoginUsers: [] as QuickLoginAccount[],
};
