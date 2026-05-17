import type { QuickLoginAccount } from './environment.types';

export const environment = {
  production: false,
  githubUsername: 'Matienli',
  githubApiBaseUrl: 'https://api.github.com',
  supabaseUrl: 'https://ymsiewqwaftuwdibfwop.supabase.co',
  supabaseAnonKey:
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inltc2lld3F3YWZ0dXdkaWJmd29wIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2OTQyMzQsImV4cCI6MjA5NDI3MDIzNH0.RhlGt-lRnFHUwyjRpNSDYXV7H-7lI7axl450_L9kJHI',
  quickLoginUsers: [
    { label: 'Tester 1', email: 'tester1@ejemplo.com', password: 'prueba123' },
    { label: 'Tester 2', email: 'tester2@ejemplo.com', password: 'prueba123' },
    { label: 'Tester 3', email: 'tester3@ejemplo.com', password: 'prueba123' },
  ] satisfies QuickLoginAccount[],
};
